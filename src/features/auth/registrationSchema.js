import { z } from 'zod'
import { personalProfileSchema } from '../profile/profileSchemas.js'
import { registrationPasswordSchema } from '../../utils/passwordValidation.js'

export const registrationSchema = personalProfileSchema.pick({ fullName: true, email: true }).extend({
  password: registrationPasswordSchema,
  confirmPassword: z.string().min(1, 'Confirm your password.'),
  termsAgreement: z.boolean().refine(Boolean, 'Accept the terms to continue.'),
}).refine(({ password, confirmPassword }) => !confirmPassword || password === confirmPassword, {
  path: ['confirmPassword'],
  message: 'Passwords must match.',
})
