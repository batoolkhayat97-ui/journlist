import { z } from 'zod'

export const minimumPasswordLength = 8
export const passwordRequirements = {
  letter: /\p{L}/u,
  digit: /\p{Nd}/u,
  special: /[\p{P}\p{S}]/u,
}

export function minimumPasswordSchema(message = `Use at least ${minimumPasswordLength} characters.`) {
  return z.string().min(minimumPasswordLength, message)
}

export const registrationPasswordSchema = minimumPasswordSchema()
  .regex(passwordRequirements.letter, 'Include at least one letter.')
  .regex(passwordRequirements.digit, 'Include at least one digit.')
  .regex(passwordRequirements.special, 'Include at least one special character.')
