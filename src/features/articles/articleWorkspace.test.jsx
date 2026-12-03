import { journalistsSlice } from '../journalists/journalistsSlice.js'
import { configureStore } from '@reduxjs/toolkit'
import { Children } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { currentMockJournalistId } from '../journalists/mockJournalists.js'
import ArticleFilterToolbar from './ArticleFilterToolbar.jsx'
import ArticleStatusTabs from './ArticleStatusTabs.jsx'
import MyArticlesPage from './MyArticlesPage.jsx'
import PublishArticleDialog from './PublishArticleDialog.jsx'
import { selectArticlesByAuthor } from './articleSelectors.js'
import { articlesSlice, mockArticlePublished } from './articlesSlice.js'
import { articleViewReducer, getArticleCounts, getArticleEmptyMessage, getArticleResults, initialArticleView } from './articleWorkspace.js'
import { mockArticles } from './mockArticles.js'

const viewWith = (overrides) => ({ ...initialArticleView, ...overrides })

describe('My Articles', () => {
  it('scopes the page and metric counts to the current journalist', () => {
    const foreign = { ...mockArticles[0], id: 'foreign-article', authorId: 'other', title: 'Foreign article' }
    const records = [...mockArticles, foreign]
    const store = configureStore({ reducer: { articles: articlesSlice.reducer, journalists: journalistsSlice.reducer }, preloadedState: { articles: records } })
    const owned = selectArticlesByAuthor(store.getState(), currentMockJournalistId)
    const markup = renderToStaticMarkup(<MemoryRouter><Provider store={store}><MyArticlesPage /></Provider></MemoryRouter>)

    expect(owned).toEqual(mockArticles)
    expect(getArticleCounts(owned)).toEqual({ all: 9, draft: 3, published: 6 })
    expect(markup).toContain('Showing 1–6 of 9 articles')
    expect(markup).toContain('href="/ai-article-writer"')
    expect(markup).toContain('href="/ai-article-writer/mock-draft-grid-storage"')
    expect(markup).toContain('Export Article</button>')
    expect(markup).not.toContain('Foreign article')
  })

  it('synchronizes the tabs and dropdown in both directions and resets pagination', () => {
    let view = viewWith({ page: 2 })
    const counts = getArticleCounts(mockArticles)
    const updateFilter = (field, value) => {
      view = articleViewReducer(view, { type: 'filter', field, value })
    }
    const [all, draft] = Children.toArray(ArticleStatusTabs({ counts, status: view.status, onChange: (value) => updateFilter('status', value) }).props.children)
    expect(all.props['aria-pressed']).toBe(true)
    draft.props.onClick()
    expect(view).toMatchObject({ status: 'draft', page: 1 })

    const toolbar = ArticleFilterToolbar({ view, onChange: updateFilter })
    const statusControl = toolbar.props.children[1].props.children[0]
    const select = statusControl.type(statusControl.props).props.children[0]
    expect(select.props.value).toBe('draft')
    select.props.onChange({ target: { value: 'published' } })
    const tabs = renderToStaticMarkup(<ArticleStatusTabs counts={counts} status={view.status} />)
    expect(tabs).toMatch(/aria-pressed="true"[^>]*>Published/)
  })

  it.each([
    [{ search: '  OFFSHORE WIND  ' }, ['2025-10-24']],
    [{ search: 'DRESDEN AND ARIZONA' }, ['2025-10-12']],
    [{ search: 'INFRASTRUCTURE & TRANSIT', status: 'draft' }, ['mock-draft-rail-freight']],
    [{ search: 'Baltic', category: 'policy' }, []],
    [{ category: 'technology' }, ['2025-10-12']],
  ])('combines search, status and category filters (%j)', (filters, expected) => {
    expect(getArticleResults(mockArticles, viewWith(filters)).articles.map(({ id }) => id)).toEqual(expected)
  })

  it('sorts Last Updated by updatedAt descending, independently of creation dates and input order', () => {
    const [base] = mockArticles
    const records = [
      { ...base, id: 'older-created', createdAt: '2025-10-10', updatedAt: '2025-10-26T01:00:00+02:00' },
      { ...base, id: 'newer-created', createdAt: '2025-10-20', updatedAt: '2025-10-25T23:59:00Z' },
      { ...base, id: 'middle-created', createdAt: '2025-10-15', updatedAt: '2025-10-27T09:00:00Z' },
    ]
    const ids = (sort) => getArticleResults(records, viewWith({ sort })).articles.map(({ id }) => id)

    expect(ids('updated')).toEqual(['middle-created', 'newer-created', 'older-created'])
    expect(ids('newest')).toEqual(['newer-created', 'middle-created', 'older-created'])
    expect(ids('oldest')).toEqual(['older-created', 'middle-created', 'newer-created'])
    expect(records.map(({ id }) => id)).toEqual(['older-created', 'newer-created', 'middle-created'])
    expect(getArticleResults(mockArticles, initialArticleView).articles[0].id).toBe('mock-draft-grid-storage')
    expect(getArticleResults(mockArticles, viewWith({ sort: 'newest' })).articles[0].id).toBe('2025-10-24')
  })

  it('restores Last Updated sorting, the first page, and all filters on reset', () => {
    const view = viewWith({ page: 2, search: 'Baltic', status: 'published', category: 'energy', sort: 'oldest' })
    const reset = articleViewReducer(view, { type: 'reset' })

    expect(reset).toEqual({ page: 1, search: '', status: 'all', category: '', sort: 'updated' })
    expect(getArticleResults(mockArticles, reset).articles[0].id).toBe('mock-draft-grid-storage')
    const toolbar = renderToStaticMarkup(<ArticleFilterToolbar view={reset} />)
    expect(toolbar).toContain('<option value="updated" selected="">Sort: Last Updated</option>')
  })

  it('paginates six at a time and clamps the range when filtered results shrink', () => {
    const first = getArticleResults(mockArticles, initialArticleView)
    const second = getArticleResults(mockArticles, viewWith({ page: 2 }))
    const clamped = getArticleResults(mockArticles, viewWith({ page: 2, status: 'draft' }))
    expect(first).toMatchObject({ first: 1, last: 6, total: 9, pageCount: 2 })
    expect(first.articles).toHaveLength(6)
    expect(second).toMatchObject({ first: 7, last: 9, total: 9 })
    expect(second.articles).toHaveLength(3)
    expect(clamped).toMatchObject({ page: 1, first: 1, last: 3, total: 3 })
  })

  it('distinguishes an empty repository, empty status, and a search with no results', () => {
    expect(getArticleEmptyMessage(getArticleCounts([]), 'draft')).toBe('No articles yet')
    expect(getArticleEmptyMessage({ all: 6, published: 6, draft: 0 }, 'draft')).toBe('No drafts yet')
    expect(getArticleEmptyMessage(getArticleCounts(mockArticles), 'all')).toBe('No matching articles found')
    expect(getArticleResults(mockArticles, viewWith({ search: 'no matches here' }))).toMatchObject({
      articles: [], first: 0, last: 0, total: 0, page: 1,
    })
  })

  it('publishes only the selected draft on confirmation and updates counts', () => {
    const draft = mockArticles.find(({ status }) => status === 'draft')
    const action = mockArticlePublished(draft.id)
    const state = articlesSlice.reducer(mockArticles, action)

    expect(state.find(({ id }) => id === draft.id)).toEqual({
      ...draft, status: 'published', publishedAt: action.payload.publishedAt, updatedAt: action.payload.publishedAt,
    })
    for (const [index, article] of mockArticles.entries()) {
      if (article.id !== draft.id) expect(state[index]).toBe(article)
    }
    expect(getArticleCounts(state)).toEqual({ all: 9, draft: 2, published: 7 })
    expect(articlesSlice.reducer(state, mockArticlePublished(draft.id))).toBe(state)
  })

  it('leaves articles unchanged when the confirmation dialog is cancelled', () => {
    const draft = mockArticles.find(({ status }) => status === 'draft')
    const store = configureStore({ reducer: { articles: articlesSlice.reducer, journalists: journalistsSlice.reducer } })
    const onConfirm = vi.fn((id) => store.dispatch(mockArticlePublished(id)))
    const onClose = vi.fn()
    const dialog = PublishArticleDialog({ article: draft, onClose, onConfirm })
    const form = dialog.props.children.props.children[2]
    const [cancel, confirm] = form.props.children

    expect(renderToStaticMarkup(dialog)).toContain('Simulated publishing')
    expect(form.props.method).toBe('dialog')
    expect(cancel.props.type).toBe('submit')
    expect(cancel.props.onClick).toBeUndefined()
    dialog.props.onClose()
    expect(onClose).toHaveBeenCalledOnce()
    expect(onConfirm).not.toHaveBeenCalled()
    expect(store.getState().articles).toBe(mockArticles)
    confirm.props.onClick()
    expect(onConfirm).toHaveBeenCalledWith(draft.id)
    expect(store.getState().articles.find(({ id }) => id === draft.id).status).toBe('published')
  })

  it.each(['unknown', 'constructor', '2025-10-24'])('ignores a non-draft or invalid ID (%s)', (id) => {
    expect(articlesSlice.reducer(mockArticles, mockArticlePublished(id))).toBe(mockArticles)
  })
})
