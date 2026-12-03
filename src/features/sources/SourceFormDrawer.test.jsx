import { Children } from 'react'
import { createFormControl, useForm } from 'react-hook-form'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it, vi } from 'vitest'
import SourceFormDrawer from './SourceFormDrawer.jsx'
import { sourceEdited, sourcesSlice } from './sourcesSlice.js'

vi.mock('react-hook-form', async (importOriginal) => ({
  ...await importOriginal(),
  useForm: vi.fn(),
}))

it('initializes the selected banned source and discards draft changes on cancel', () => {
  const initial = sourcesSlice.reducer(undefined, { type: 'init' })
  const source = initial.records.find(({ policy }) => policy === 'banned')
  let state = initial
  const onSave = vi.fn((draft) => {
    state = sourcesSlice.reducer(state, sourceEdited({ id: source.id, source: draft }))
  })
  const onClose = vi.fn()
  useForm.mockImplementationOnce((options) => ({
    ...createFormControl(options),
    formState: { errors: {} },
  }))

  const drawer = SourceFormDrawer({ source, policy: 'trusted', records: initial.records, onClose, onSave })
  const form = useForm.mock.results.at(-1).value
  expect(form.getValues()).toMatchObject({ name: source.name, website: source.website, policy: 'banned' })
  const unsubscribe = form.subscribe({ formState: { values: true }, callback: vi.fn() })
  form.setValue('policy', 'trusted')
  form.setValue('name', 'Unsaved name')
  expect(form.getValues()).toMatchObject({ name: 'Unsaved name', policy: 'trusted' })
  unsubscribe()

  const footer = Children.toArray(drawer.props.children.props.children).find(({ type }) => type === 'footer')
  const cancel = Children.toArray(footer.props.children).find(({ props }) => props.children === 'Cancel')
  cancel.props.onClick({ currentTarget: { closest: () => ({ close: drawer.props.onClose }) } })

  expect(onClose).toHaveBeenCalledOnce()
  expect(onSave).not.toHaveBeenCalled()
  expect(state).toBe(initial)
  expect(state.records.find(({ id }) => id === source.id)).toBe(source)
})

it('associates the name field with its inline validation error', () => {
  const message = 'Use at most three identical characters in a row.'
  useForm.mockReturnValueOnce({
    register: (name) => ({ name }),
    handleSubmit: () => undefined,
    formState: { errors: { name: { message } } },
  })
  const markup = renderToStaticMarkup(<SourceFormDrawer policy="trusted" records={[]} />)
  const nameInput = markup.match(/<input[^>]*name="name"[^>]*>/)[0]
  const errorId = nameInput.match(/aria-describedby="([^"]+)"/)[1]
  expect(nameInput).toContain('aria-invalid="true"')
  expect(markup).toContain(`id="${errorId}" role="alert"`)
  expect(markup).toContain(message)
})
