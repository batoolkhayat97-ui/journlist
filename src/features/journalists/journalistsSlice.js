import { createSelector, createSlice, nanoid } from '@reduxjs/toolkit'
import { selectArticleAuthorIds } from '../articles/articleSelectors.js'
import { currentMockJournalistId, mockJournalists } from './mockJournalists.js'

export const journalistsSlice = createSlice({
  name: 'journalists',
  initialState: mockJournalists,
  reducers: {
    journalistSaved(journalists, { payload }) {
      const index = journalists.findIndex(({ id }) => id === payload.id)
      if (index === -1) journalists.push(payload)
      else Object.assign(journalists[index], payload)
    },
    journalistRemoved(journalists, { payload: id }) {
      return journalists.filter((journalist) => journalist.id !== id)
    },
  },
})

export const selectJournalists = (state) => state.journalists
export const selectPublicJournalists = createSelector([selectJournalists], (journalists) =>
  journalists.map(({ id, fullName, photo, title, organization, bio, username, website }) =>
    ({ id, fullName, photo, title, organization, bio, username, website })),
)
export const selectPublicJournalistById = (state, id) =>
  selectPublicJournalists(state).find((journalist) => journalist.id === id)

export function hasJournalistEmail(journalists, email, id) {
  return journalists.some((journalist) =>
    journalist.id !== id && journalist.email?.trim().toLowerCase() === email.trim().toLowerCase(),
  )
}

export function saveMockJournalist(id, { fullName, email, title, organization, bio }) {
  return (dispatch, getState) => {
    const journalists = selectJournalists(getState())
    if (id && !journalists.some((journalist) => journalist.id === id)) return { error: 'Journalist no longer exists.' }
    if (hasJournalistEmail(journalists, email, id)) return { error: 'This email is already used by another journalist.', field: 'email' }

    dispatch(journalistsSlice.actions.journalistSaved({
      id: id ?? 'journalist-' + nanoid(),
      fullName,
      email,
      title,
      organization,
      bio,
    }))
    return { success: true }
  }
}

function getJournalistDeletionBlock(authorIds, id) {
  if (id === currentMockJournalistId) return 'This journalist is currently selected in the mock workspace.'
  if (authorIds.has(id)) return 'This journalist has associated articles.'
  return null
}

export const selectJournalistDeletionBlocks = createSelector(
  [selectJournalists, selectArticleAuthorIds],
  (journalists, authorIds) => Object.fromEntries(journalists.map(({ id }) => [id, getJournalistDeletionBlock(authorIds, id)])),
)

export function deleteMockJournalist(id) {
  return (dispatch, getState) => {
    const state = getState()
    if (!selectJournalists(state).some((journalist) => journalist.id === id)) return { error: 'Journalist no longer exists.' }
    const error = getJournalistDeletionBlock(selectArticleAuthorIds(state), id)
    if (error) return { error }

    dispatch(journalistsSlice.actions.journalistRemoved(id))
    return { success: true }
  }
}
