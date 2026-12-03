import { journalistsSlice } from '../journalists/journalistsSlice.js'
import { configureStore } from '@reduxjs/toolkit'
import { useState } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, it, vi } from 'vitest'
import AppLayout from '../../components/layout/AppLayout.jsx'
import Sidebar from '../../components/layout/Sidebar.jsx'
import { router as routes } from '../../routes/router.jsx'
import { articlesSlice, mockArticlePublished } from '../articles/articlesSlice.js'
import { mockArticles } from '../articles/mockArticles.js'
import { getDemoNews, requestDemoFactCheck } from '../news/mockNewsService.js'
import DashboardPage from './DashboardPage.jsx'

const { actionHandlers } = vi.hoisted(() => ({ actionHandlers: new Map() }))

vi.mock('react-router-dom', async (importOriginal) => ({
  ...await importOriginal(),
  createBrowserRouter: (routeConfig) => routeConfig,
}))
vi.mock('react', async (importOriginal) => {
  const react = await importOriginal()
  return { ...react, useState: vi.fn(react.useState) }
})
vi.mock('../news/mockNewsService.js', { spy: true })
vi.mock('../../components/ui/Button.jsx', async (importOriginal) => {
  const { Button } = await importOriginal()
  return {
    Button: (props) => {
      if (props.onClick && props['aria-label']) actionHandlers.set(props['aria-label'], props.onClick)
      return <Button {...props} />
    },
  }
})

afterEach(() => {
  vi.clearAllMocks()
  actionHandlers.clear()
})

function makeStore(articles = mockArticles) {
  return configureStore({ reducer: { articles: articlesSlice.reducer, journalists: journalistsSlice.reducer }, preloadedState: { articles } })
}

function renderDashboard(store = makeStore()) {
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={['/dashboard']}>
      <Provider store={store}><DashboardPage /></Provider>
    </MemoryRouter>,
  )
}

it('registers Dashboard under the workspace layout and marks its sidebar link active', async () => {
  const workspace = routes.find(({ Component }) => Component === AppLayout)
  expect((await workspace.children.find(({ path }) => path === '/dashboard').lazy()).Component).toBe(DashboardPage)
  const markup = renderToStaticMarkup(<MemoryRouter initialEntries={['/dashboard']}><Sidebar /></MemoryRouter>)
  expect(markup).toMatch(/aria-current="page"[^>]*href="\/dashboard"[^>]*>.*?Dashboard/)
  expect(markup).toContain('Journalist Profile')
  expect(markup).toContain('Profile Settings')
})

it('links the available actions to registered routes including both writer actions', () => {
  const markup = renderDashboard()
  const registered = routes.find(({ Component }) => Component === AppLayout).children.map(({ path }) => path)
  expect(registered).toEqual(expect.arrayContaining(['/trending', '/sources', '/my-articles']))
  expect(markup).toMatch(/href="\/trending"[^>]*>Browse Feeds/)
  expect(markup).toMatch(/href="\/trending"[^>]*>Open Fact-Check/)
  expect(markup).toMatch(/href="\/sources"[^>]*>Manage Directory/)
  expect(registered).toEqual(expect.arrayContaining(['/ai-article-writer', '/ai-article-writer/:articleId']))
  expect(markup).toMatch(/href="\/ai-article-writer"[^>]*>Launch Assistant/)
  expect(markup).toMatch(/href="\/ai-article-writer"[^>]*>.*?Create New Article/)
  expect(markup).toContain('href="/ai-article-writer/mock-draft-grid-storage"')
})

it('shows five owned articles in latest-updated order with counts from shared state', () => {
  const foreign = { ...mockArticles[0], id: 'foreign', title: 'Foreign article', authorId: 'other', updatedAt: '2027-01-01' }
  const store = makeStore([foreign, ...mockArticles])
  const markup = renderDashboard(store)
  const latest = [...mockArticles].sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt)).slice(0, 5)
  expect([...markup.matchAll(/<h3[^>]*>(.*?)<\/h3>/g)].slice(0, 5).map((match) => match[1]))
    .toEqual(latest.map(({ title }) => title))
  expect(markup).not.toContain('Foreign article')
  expect(markup).toMatch(/All Articles<span[^>]*>9</)
  expect(markup).toMatch(/Drafts<span[^>]*>3</)
  expect(markup).toMatch(/Published<span[^>]*>6</)
})

it('filters by status before limiting and reflects publishing through the shared store', () => {
  const store = makeStore()
  const drafts = mockArticles.filter(({ status }) => status === 'draft')
  const renderDrafts = () => {
    vi.mocked(useState).mockImplementationOnce(() => ['draft', vi.fn()])
    return renderDashboard(store)
  }

  const before = renderDrafts()
  expect(before).toMatch(/aria-pressed="true"[^>]*>Drafts/)
  for (const draft of drafts) expect(before).toContain(draft.title)
  expect(before).not.toContain(mockArticles.find(({ status }) => status === 'published').title)

  store.dispatch(mockArticlePublished(drafts[0].id))
  const after = renderDrafts()
  expect(after).not.toContain(drafts[0].title)
  expect(after).toMatch(/Drafts<span[^>]*>2</)
  expect(after).toMatch(/Published<span[^>]*>7</)
})

it('limits the trending feed to four and filters it by the active category', () => {
  const markup = renderDashboard()
  expect(markup.match(/aria-label="Fact-Check \(demo\) for/g)).toHaveLength(4)
  const hooks = vi.mocked(useState)
  hooks.mockImplementationOnce((initial) => [initial, vi.fn()])
    .mockImplementationOnce((initial) => [initial, vi.fn()])
    .mockImplementationOnce((initial) => [initial(), vi.fn()])
    .mockImplementationOnce(() => ['Sports', vi.fn()])
  const filtered = renderDashboard()
  expect(filtered).toMatch(/aria-pressed="true"[^>]*>\s*Sports/)
  expect(filtered).toContain(getDemoNews().find(({ category }) => category === 'Sports').headline)
  expect(filtered.match(/aria-label="Fact-Check \(demo\) for/g)).toHaveLength(1)
})

it('passes the selected news record ID to the existing simulation', async () => {
  const article = [...getDemoNews()].sort((a, b) => a.trendRank - b.trendRank)[1]
  renderDashboard()
  await actionHandlers.get(`Fact-Check (demo) for ${article.headline}`)()
  expect(requestDemoFactCheck).toHaveBeenCalledExactlyOnceWith(article.id)
})

it('shows real empty states for articles and news', () => {
  vi.mocked(getDemoNews).mockReturnValueOnce([])
  const markup = renderDashboard(makeStore([]))
  expect(markup).toContain('No articles yet')
  expect(markup).toContain('No trending news in this category.')
  expect(markup).not.toContain('Fact-Check (demo) for')
})
