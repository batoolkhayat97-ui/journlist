import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createFormControl, useForm } from 'react-hook-form'
import { afterEach, expect, it, vi } from 'vitest'
import { PasswordInput } from '../../components/ui/PasswordInput.jsx'
import { LoginForm } from './LoginForm.jsx'
import { loginSchema } from './loginSchema.js'
import { simulateLogin } from './mockLoginService.js'

vi.mock('react', async (importOriginal) => {
  const react = await importOriginal()
  return { ...react, useRef: vi.fn(react.useRef), useState: vi.fn(react.useState) }
})

vi.mock('react-hook-form', async (importOriginal) => ({
  ...await importOriginal(),
  useForm: vi.fn(),
}))

vi.mock('./mockLoginService.js', { spy: true })

afterEach(() => {
  vi.useRealTimers()
  vi.clearAllMocks()
})

it('requires email and password and checks email format', () => {
  expect(loginSchema.safeParse({ email: '', password: '' }).error.issues.map(({ message }) => message))
    .toEqual(['Enter your email address.', 'Enter your password.'])
  expect(loginSchema.safeParse({ email: 'invalid', password: 'a' }).error.issues[0].message)
    .toBe('Enter a valid email address.')
  expect(loginSchema.parse({ email: ' editor@example.org ', password: ' a ' }))
    .toEqual({ email: 'editor@example.org', password: ' a ' })
})

function setupForm() {
  const form = createFormControl({
    defaultValues: { email: '', password: '' },
    resolver: zodResolver(loginSchema),
  })
  const unsubscribe = form.subscribe({ formState: { values: true }, callback: vi.fn() })
  const submitting = { current: false }
  let state = 'idle'
  function render() {
    useForm.mockReturnValueOnce({ ...form, formState: { errors: {} } })
    useRef.mockReturnValueOnce(submitting)
    useState.mockReturnValueOnce([state, (value) => { state = value }])
    return LoginForm()
  }
  return { form, render, unsubscribe }
}

it('blocks invalid submissions, simulates a valid login once, and clears the password and stale feedback', async () => {
  vi.useFakeTimers()
  const { form, render, unsubscribe } = setupForm()
  const { onSubmit } = render().props
  await onSubmit()
  expect(simulateLogin).not.toHaveBeenCalled()

  form.setValue('email', ' editor@example.org ')
  form.setValue('password', 'x')
  const submissions = Promise.all([onSubmit(), onSubmit()])
  await vi.advanceTimersByTimeAsync(0)
  expect(simulateLogin).toHaveBeenCalledExactlyOnceWith({ email: 'editor@example.org' })
  const loading = render()
  expect(loading.props['aria-busy']).toBe(true)
  expect(loading.props.children[0].props.disabled).toBe(true)
  await vi.advanceTimersByTimeAsync(650)
  await submissions

  expect(form.getValues()).toEqual({ email: 'editor@example.org', password: '' })
  const success = render()
  expect(renderToStaticMarkup(success)).toContain('Login was simulated successfully.')
  success.props.onChange()
  expect(renderToStaticMarkup(render())).not.toContain('Login was simulated successfully.')
  unsubscribe()
})

it('shows simulated failure, keeps the password for retry, and clears the error after editing', async () => {
  vi.useFakeTimers()
  const { form, render, unsubscribe } = setupForm()
  form.setValue('email', 'editor@example.invalid')
  form.setValue('password', 'x')
  const submission = render().props.onSubmit()
  await vi.advanceTimersByTimeAsync(650)
  await submission
  const failure = render()
  expect(renderToStaticMarkup(failure)).toContain('Simulated login failed.')
  expect(failure.props['aria-busy']).toBe(false)
  expect(form.getValues('password')).toBe('x')
  failure.props.onChange()
  expect(renderToStaticMarkup(render())).not.toContain('Simulated login failed.')
  unsubscribe()
})

it('switches the shared password field between masked and visible', () => {
  let visible = false
  const render = () => {
    useState.mockReturnValueOnce([visible, (value) => { visible = value }])
    return PasswordInput({ label: 'Password' })
  }
  const masked = render()
  expect(masked.props.type).toBe('password')
  expect(masked.props.suffix.props['aria-label']).toBe('Show password')
  masked.props.suffix.props.onClick()
  const revealed = render()
  expect(revealed.props.type).toBe('text')
  expect(revealed.props.suffix.props['aria-label']).toBe('Hide password')
  revealed.props.suffix.props.onClick()
  expect(render().props.type).toBe('password')
})
