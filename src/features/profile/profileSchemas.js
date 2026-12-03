import { z } from 'zod'
import { minimumPasswordLength, minimumPasswordSchema } from '../../utils/passwordValidation.js'

export const bioLimit = 240
export const photoTypes = ['image/jpeg', 'image/png', 'image/webp']

const namePattern = /^\p{L}[\p{L}\p{M}]*(?:(?:\u200C|\u200D|['’.\p{Pd}·・]|\.?\p{Zs}+)\p{L}[\p{L}\p{M}]*)*\.?$/u
const containsLetter = /\p{L}/u
const httpUrl = z.url({ protocol: /^https?$/ })

export const personalProfileSchema = z.object({
  fullName: z.string().trim()
    .min(1, 'Enter your full name.')
    .refine((name) => [...name].length >= 2 && [...name].length <= 80, 'Use 2 to 80 characters for your full name.')
    .regex(namePattern, 'Use letters, spaces, and name punctuation such as hyphens or apostrophes.'),
  username: z.string().trim()
    .min(1, 'Enter a username.')
    .min(3, 'Use at least 3 characters for your username.')
    .max(30, 'Use 30 characters or fewer for your username.')
    .regex(/^[A-Za-z0-9_]+$/, 'Use letters, numbers, and underscores only.'),
  email: z.string().trim().min(1, 'Enter your email address.').pipe(z.email('Enter a valid email address.')),
  bio: z.string().trim().max(bioLimit, `Use ${bioLimit} characters or fewer for your bio.`).optional(),
  photo: z.string().nullable(),
})

export const professionalProfileSchema = z.object({
  title: z.string().trim()
    .min(1, 'Enter your professional title.')
    .max(100, 'Use 100 characters or fewer for your professional title.')
    .regex(containsLetter, 'Include at least one letter in your professional title.'),
  organization: z.string().trim()
    .min(1, 'Enter your organization.')
    .max(150, 'Use 150 characters or fewer for your organization.')
    .regex(containsLetter, 'Include at least one letter in your organization.'),
  website: z.string().trim().refine(
    (value) => !value || (/^https?:\/\/[^/?#]/i.test(value) && !/[\s\\]/.test(value) && httpUrl.safeParse(value).success),
    'Enter a valid URL starting with http:// or https://.',
  ).optional(),
})

export const profilePhotoSchema = z.file()
  .mime(photoTypes, 'Choose a JPG, PNG, or WebP image.')
  .max(5 * 1024 * 1024, 'Choose an image that is 5 MB or smaller.')

export const passwordChangeSchema = z.object({
  current: z.string().min(1, 'Enter your current password.'),
  next: minimumPasswordSchema(`Use at least ${minimumPasswordLength} characters for your new password.`),
  confirmation: z.string().min(1, 'Confirm your new password.'),
}).refine(({ next, confirmation }) => next === confirmation, {
  path: ['confirmation'],
  message: 'New passwords must match.',
})
