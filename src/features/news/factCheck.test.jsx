import { journalistsSlice } from '../journalists/journalistsSlice.js'
import { configureStore } from '@reduxjs/toolkit'
import { renderToStaticMarkup } from 'react-dom/server'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { articlesSlice } from '../articles/articlesSlice.js'
import DashboardPage from '../dashboard/DashboardPage.jsx'
import { sourcesSlice } from '../sources/sourcesSlice.js'
import FactCheckModal from './FactCheckModal.jsx'
import { getDemoNews, requestDemoFactCheck } from './mockNewsService.js'
import TrendingNewsPage from './TrendingNewsPage.jsx'

const harness = vi.hoisted(() => ({ actions: new Map(), active: false, dialog: null }))

// Keep the real components and callbacks while preserving the feed's local
// dialog state between server renders, as the suite has no DOM runtime.
vi.mock('./useNewsDialogs.js', async (importOriginal) => {
  const { default: useNewsDialogs } = await importOriginal()
  return {
    default: function useTestNewsDialogs(articles) {
      harness.active = true
      try {
        return useNewsDialogs(articles)
      } finally {
        harness.active = false
      }
    },
  }
})
vi.mock('react', async (importOriginal) => {
  const react = await importOriginal()
  return {
    ...react,
    useState(initial) {
      return harness.active
        ? [harness.dialog, (next) => {
          harness.dialog = typeof next === 'function' ? next(harness.dialog) : next
        }]
        : react.useState(initial)
    },
    useRef(initial) {
      return harness.active ? harness.requests : react.useRef(initial)
    },
  }
})
vi.mock('./NewsCardParts.jsx', async (importOriginal) => {
  const parts = await importOriginal()
  return {
    ...parts,
    NewsActions(props) {
      const { article, onFactCheck } = props
      harness.actions.set(`Fact-Check (demo) for ${article.headline}`, () => onFactCheck(article.id))
      return <parts.NewsActions {...props} />
    },
  }
})
vi.mock('../../components/ui/Button.jsx', async (importOriginal) => {
  const { Button } = await importOriginal()
  return {
    Button(props) {
      if (props.onClick) harness.actions.set(props['aria-label'] ?? props.children, props.onClick)
      return <Button {...props} />
    },
  }
})
vi.mock('../../components/ui/Dialog.jsx', async (importOriginal) => {
  const { default: Dialog } = await importOriginal()
  return {
    default(props) {
      harness.actions.set('Dismiss dialog', props.onClose)
      return <Dialog {...props} />
    },
  }
})
vi.mock('./mockNewsService.js', { spy: true })

const [featured, regular] = getDemoNews()
const request = vi.mocked(requestDemoFactCheck)

function render(element, sourceRecords = []) {
  const store = configureStore({
    reducer: { articles: articlesSlice.reducer, journalists: journalistsSlice.reducer, sources: sourcesSlice.reducer },
    preloadedState: { sources: { records: sourceRecords } },
  })
  return renderToStaticMarkup(<MemoryRouter><Provider store={store}>{element}</Provider></MemoryRouter>)
}

function check(article) {
  return harness.actions.get(`Fact-Check (demo) for ${article.headline}`)()
}

function click(label) {
  return harness.actions.get(label)()
}

beforeEach(() => {
  harness.dialog = null
  harness.requests = { current: new Map() }
  harness.actions.clear()
  vi.useFakeTimers()
})

afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
})

it.each([
  ['Trending News featured card', <TrendingNewsPage />, featured],
  ['Trending News regular card', <TrendingNewsPage />, regular],
  ['Dashboard card', <DashboardPage />, regular],
])('opens the selected article from the %s and completes the simulation', async (_, page, article) => {
  expect(render(page)).not.toContain('Fact-Check Results')
  const completion = check(article)
  expect(request).toHaveBeenCalledExactlyOnceWith(article.id)
  expect(render(page)).toContain('Checking…')
  await vi.runAllTimersAsync()
  await completion

  const modal = render(page).split('aria-labelledby=').at(-1)
  expect(modal).toContain('Fact-Check Results')
  expect(modal).toContain(article.headline)
  expect(modal).toContain(article.publisher)
  expect(modal).toContain(article.publishedAt)
  expect(modal).toContain('Not Verified')
  expect(modal).toContain('N/A')
  expect(modal).toContain('No verification evidence is available')
  expect(modal).toContain('No actual AI verification has been performed.')
  expect(modal).not.toContain('View Source')
  expect(harness.dialog.result).toMatchObject({ articleId: article.id, status: 'completed', checkedAt: expect.any(String), simulated: true })
})

it('shows a request failure and starts fresh after closing and reopening', async () => {
  const page = <TrendingNewsPage />
  request.mockRejectedValueOnce(new Error('Simulation failed'))
  render(page)
  await check(featured)
  expect(render(page)).toContain('Request failed')
  click('Dismiss dialog')
  expect(render(page)).not.toContain('Fact-Check Results')

  const completion = check(featured)
  expect(render(page)).toContain('Checking…')
  await vi.runAllTimersAsync()
  await completion
  expect(render(page)).toContain('Not Verified')
})

it('deduplicates in-flight work and ignores a late result for another article', async () => {
  const page = <TrendingNewsPage />
  const slow = Promise.withResolvers()
  request.mockReturnValueOnce(slow.promise)
  render(page)
  const first = check(featured)
  const duplicate = check(featured)
  expect(request).toHaveBeenCalledExactlyOnceWith(featured.id)

  const second = check(regular)
  expect(render(page)).toContain('Checking…')
  expect(harness.dialog.article.id).toBe(regular.id)
  await vi.runAllTimersAsync()
  await second
  slow.resolve({ articleId: featured.id, status: 'completed', verdict: 'Outdated result' })
  await Promise.all([first, duplicate])
  expect(render(page)).not.toContain('Outdated result')
  expect(harness.dialog.result.articleId).toBe(regular.id)
})

it('opens the matching details preview and can check the same article from that preview', async () => {
  const page = <DashboardPage />
  render(page)
  const first = check(regular)
  render(page)
  click('View Full Article')
  const details = render(page)
  expect(details).toContain('Demo article')
  expect(details).toContain(regular.summary)
  expect(details).not.toContain('Fact-Check Results')
  const reopened = click('Fact-Check')
  expect(render(page)).toContain('Fact-Check Results')
  expect(request).toHaveBeenCalledExactlyOnceWith(regular.id)
  render(page)
  click('Dismiss dialog')
  await vi.runAllTimersAsync()
  await Promise.all([first, reopened])
  expect(render(page)).not.toContain('Fact-Check Results')
})

it('renders supplied evidence and links while excluding banned domains and invalid URLs', () => {
  const markup = render(<FactCheckModal article={featured} result={{
    articleId: featured.id,
    status: 'completed',
    verdict: 'Inconclusive',
    reliabilityScore: 0,
    simulated: false,
    evidenceSources: [
      { id: 'a', name: 'Linked evidence', url: 'https://evidence.example.org/report' },
      { id: 'b', name: 'Unlinked evidence', url: 'javascript:example()' },
      { id: 'c', name: 'Banned evidence', url: 'https://wire.blocked.example.org/report' },
    ],
  }} />, [
    { domain: 'blocked.example.org', policy: 'banned' },
    { domain: 'trusted.example.org', name: 'Directory membership alone', policy: 'trusted' },
  ])
  expect(markup).toContain('0%')
  expect(markup).toContain('Linked evidence')
  expect(markup).toContain('Unlinked evidence')
  expect(markup).toContain('href="https://evidence.example.org/report"')
  expect(markup.match(/View Source/g)).toHaveLength(1)
  expect(markup).not.toMatch(/Banned evidence|Directory membership alone|javascript:/)
})
