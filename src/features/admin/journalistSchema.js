import { z } from 'zod'
import { personalProfileSchema, professionalProfileSchema } from '../profile/profileSchemas.js'
import { registrationPasswordSchema } from '../../utils/passwordValidation.js'
import { hasJournalistEmail } from '../journalists/journalistsSlice.js'

const profileFields = personalProfileSchema.pick({ fullName: true, email: true, bio: true }).extend({
  title: professionalProfileSchema.shape.title,
  organization: z.string().trim().pipe(z.union([z.literal(''), professionalProfileSchema.shape.organization])).optional(),
})

export function createJournalistSchema(journalists, id) {
  const fields = id ? profileFields : profileFields.extend({
    password: registrationPasswordSchema,
    confirmPassword: z.string().min(1, 'Confirm your password.'),
  }).refine(({ password, confirmPassword }) => !confirmPassword || password === confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords must match.',
  })

  return fields.refine(({ email }) => !hasJournalistEmail(journalists, email, id), {
    path: ['email'],
    message: 'This email is already used by another journalist.',
  })
}
