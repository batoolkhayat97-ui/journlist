import { renderToStaticMarkup } from 'react-dom/server'
import { expect, it } from 'vitest'
import { FormInput } from './FormInput.jsx'
import { PasswordInput } from './PasswordInput.jsx'

it.each([
  ['plain input', <FormInput label="Name" />, 'ps-4', 'pe-4'],
  ['email with prefix', <FormInput label="Email" prefix="@" />, 'ps-11', 'pe-4'],
  ['password with visibility button', <PasswordInput label="Password" />, 'ps-4', 'pe-12'],
  ['password with both icons', <PasswordInput label="Password" prefix="•" />, 'ps-11', 'pe-12'],
])('reserves logical padding for a %s', (_, field, start, end) => {
  const markup = renderToStaticMarkup(field)
  const input = markup.match(/<input[^>]+>/)[0]
  expect(input.match(/\bps-\d+\b/g)).toEqual([start])
  expect(input.match(/\bpe-\d+\b/g)).toEqual([end])
  expect(input).not.toMatch(/\bpx-\d+\b/)
})
