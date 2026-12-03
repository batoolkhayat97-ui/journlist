// @vitest-environment jsdom
import { configureStore } from '@reduxjs/toolkit'
import { act } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { articlesSlice, mockArticlePublished } from '../features/articles/articlesSlice.js'
import { deleteMockJournalist, journalistsSlice, saveMockJournalist } from '../features/journalists/journalistsSlice.js'
import { personalSaved, professionalSaved, profileSlice } from '../features/profile/profileSlice.js'
import { router as routes } from './router.jsx'

vi.mock('react-router-dom', async (importOriginal) => ({
  ...await importOriginal(),
  createBrowserRouter: (config) => config,
}))

let container
let root
let store
let router

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('matchMedia', () => ({ addEventListener() {}, removeEventListener() {} }))
  store = configureStore({
    reducer: {
      articles: articlesSlice.reducer,
      journalists: journalistsSlice.reducer,
      profile: profileSlice.reducer,
    },
  })
  container = document.body.appendChild(document.createElement('div'))
  root = createRoot(container)
})

afterEach(async () => {
  await act(() => root.unmount())
  router?.dispose()
  container.remove()
  vi.unstubAllGlobals()
})

async function open(path) {
  router = createMemoryRouter(routes, { initialEntries: ['/visitor/profile'] })
  await act(() => root.render(<Provider store={store}><RouterProvider router={router} /></Provider>))
  await act(() => router.navigate(path))
}

const link = (path, scope = container) => scope.querySelector(`a[href="${path}"]`)
const active = () => container.querySelector('nav [aria-current]')

async function clickLink(path, scope, destination = path) {
  await act(async () => {
    const finished = new Promise((resolve) => {
      const unsubscribe = router.subscribe(({ location, navigation }) => {
        if (location.pathname === destination && navigation.state === 'idle') {
          unsubscribe()
          resolve()
        }
      })
    })
    link(path, scope).click()
    await finished
  })
}

it('redirects the visitor homepage and renders the shared sidebar with visitor discovery links', async () => {
  await open('/visitor')
  expect(router.state.location.pathname).toBe('/visitor/explore')
  const sidebar = container.querySelector('aside')
  expect([...sidebar.querySelectorAll('a')].map((item) => [item.lastElementChild.lastElementChild.textContent, item.pathname])).toEqual([
    ['Dashboard', '/dashboard'],
    ['Explore Platform', '/visitor/explore'],
    ['Trending News', '/trending'],
    ['My Articles', '/my-articles'],
    ['AI Article Writer', '/ai-article-writer'],
    ['Trusted & Banned Sources', '/sources'],
    ['Journalist Profile', '/visitor/journalists/journalist-001'],
    ['Admin Dashboard', '/admin'],
    ['Profile Settings', '/visitor/profile'],
    ['Visitor Interface', '/visitor'],
  ])
  expect(sidebar.textContent).not.toContain('Saved Posts')
  expect(sidebar.querySelector('[aria-disabled="true"]').textContent).toContain('Log Out')
  expect(active().pathname).toBe('/visitor/explore')
  await clickLink('/visitor/profile')
  expect(active().pathname).toBe('/visitor/profile')
  expect(container.querySelector('h1').textContent).toBe('Profile Settings')
})

it('renders visitor profile updates in the header without changing journalist records', async () => {
  await open('/visitor/profile')
  const { profile, journalists } = store.getState()
  expect(container.querySelector('header').textContent).toContain(profile.personal.fullName)
  await act(() => {
    store.dispatch(personalSaved({ ...profile.personal, fullName: 'Nour Reader', photo: '/visitor-photo.png' }))
    store.dispatch(professionalSaved({ ...profile.professional, title: 'Researcher' }))
  })
  const header = container.querySelector('header')
  expect(header.textContent).toContain('Nour Reader')
  expect(header.textContent).toContain('Researcher')
  expect(header.querySelector('img').getAttribute('src')).toBe('/visitor-photo.png')
  expect(store.getState().journalists).toBe(journalists)
})

it('keeps article, author, and Back links in the visitor discovery routes', async () => {
  await open('/visitor/explore')
  const article = store.getState().articles.find(({ status }) => status === 'published')
  const articlePath = '/visitor/articles/' + article.id
  const authorPath = '/visitor/journalists/' + article.authorId
  await clickLink(articlePath)
  expect(container.querySelector('h1').textContent).toBe(article.title)
  expect(link('/visitor/explore', container.querySelector('nav')).classList.contains('bg-primary-light')).toBe(true)
  expect(link('/visitor/explore', container.querySelector('main'))).toBeTruthy()
  await clickLink(authorPath, container.querySelector('main'))
  expect(container.querySelector('h1').textContent).toBe('Journalist Profile')
  expect(active().pathname).toBe(authorPath)
  expect(container.querySelector('main').textContent).toContain(store.getState().journalists[0].fullName)
  await clickLink(articlePath)
  expect(link(authorPath, container.querySelector('main')).textContent).toContain('Back')
})

it('falls back to visitor Explore when a detail record or visitor origin is missing', async () => {
  await open('/visitor/articles/missing')
  const main = container.querySelector('main')
  expect(main.textContent).toContain('Article unavailable')
  expect(link('/visitor/explore', main)).toBeTruthy()
  await act(() => router.navigate('/visitor/articles/missing', { state: { articleOrigin: '/explore' } }))
  expect(link('/visitor/explore', main)).toBeTruthy()
  await act(() => router.navigate('/visitor/journalists/missing'))
  expect(main.textContent).toContain('Journalist not found')
  expect(link('/visitor/explore', main)).toBeTruthy()
})

it('reflects mock publishing and admin management through the shared store', async () => {
  await open('/visitor/explore')
  const draft = store.getState().articles.find(({ status }) => status === 'draft')
  const draftPath = '/visitor/articles/' + draft.id
  expect(link(draftPath)).toBeNull()
  await act(() => store.dispatch(mockArticlePublished(draft.id)))
  expect(link(draftPath)).toBeTruthy()

  const journalistsTab = [...container.querySelectorAll('button')].find((item) => item.textContent.includes('Journalists'))
  await act(() => journalistsTab.click())
  let journalistPath
  await act(() => {
    store.dispatch(saveMockJournalist(null, {
      fullName: 'Maya Karim', email: 'maya@example.org', title: 'Policy Editor',
      organization: 'City Desk', bio: 'Reports on urban policy.',
    }))
    journalistPath = '/visitor/journalists/' + store.getState().journalists.at(-1).id
  })
  expect(link(journalistPath).getAttribute('aria-label')).toBe('View profile: Maya Karim')
  await clickLink(journalistPath)
  expect(container.querySelector('main').textContent).toContain('Maya Karim')
  expect(container.querySelector('main').textContent).not.toContain('maya@example.org')
  await act(() => store.dispatch(deleteMockJournalist(journalistPath.split('/').at(-1))))
  expect(container.querySelector('main').textContent).toContain('Journalist not found')
})

it('opens Visitor, admin, and workspace pages from the shared sidebar without signing in', async () => {
  await open('/my-articles')
  expect(active().pathname).toBe('/my-articles')
  expect(link('/visitor').textContent).toContain('Visitor Interface')
  await clickLink('/visitor', container.querySelector('nav'), '/visitor/explore')
  expect(active().pathname).toBe('/visitor/explore')
  await clickLink('/admin')
  expect(container.querySelector('h1').textContent).toBe('Admin Dashboard')
  expect(active().pathname).toBe('/admin')
  expect(link('/explore')).toBeTruthy()
  await clickLink('/my-articles')
  expect(active().pathname).toBe('/my-articles')
})
