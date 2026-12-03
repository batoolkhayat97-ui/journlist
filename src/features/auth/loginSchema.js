import { z } from 'zod'
import { personalProfileSchema } from '../profile/profileSchemas.js'

export const loginSchema = personalProfileSchema.pick({ email: true }).extend({
  password: z.string().min(1, 'Enter your password.'),
})
