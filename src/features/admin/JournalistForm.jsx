import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '../../components/ui/Button.jsx'
import { FormInput } from '../../components/ui/FormInput.jsx'
import { PasswordInput } from '../../components/ui/PasswordInput.jsx'
import { createJournalistSchema } from './journalistSchema.js'

const fieldStyle = 'bg-surface-low!'

export default function JournalistForm({ journalist, journalists, onSave, onClose }) {
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(createJournalistSchema(journalists, journalist?.id)),
    defaultValues: {
      fullName: journalist?.fullName ?? '',
      email: journalist?.email ?? '',
      title: journalist?.title ?? '',
      organization: journalist?.organization ?? '',
      bio: journalist?.bio ?? '',
      ...(!journalist && { password: '', confirmPassword: '' }),
    },
  })

  function save({ fullName, email, title, organization, bio }) {
    const { error, field } = onSave({ fullName, email, title, organization, bio })
    if (error) {
      setError(field ?? 'root', { message: error }, { shouldFocus: Boolean(field) })
      return
    }
    reset()
    onClose()
  }

  return (
    <form noValidate onSubmit={handleSubmit(save)} className="flex flex-1 flex-col">
      <div className="grid grow content-start gap-4 p-5 sm:p-6">
        <FormInput label="Full name" autoComplete="name" dir="auto" required {...register('fullName')}
          inputClassName={fieldStyle} error={errors.fullName?.message} />
        <FormInput label="Email address" type="email" autoComplete="email" dir="ltr" required {...register('email')}
          inputClassName={fieldStyle} error={errors.email?.message} />
        <FormInput label="Professional title" autoComplete="organization-title" dir="auto" required {...register('title')}
          inputClassName={fieldStyle} error={errors.title?.message} />
        <FormInput label="Organization (optional)" autoComplete="organization" dir="auto" {...register('organization')}
          inputClassName={fieldStyle} error={errors.organization?.message} />
        <FormInput label="Biography (optional)" multiline rows={3} dir="auto" {...register('bio')}
          inputClassName={fieldStyle} error={errors.bio?.message} />
        {!journalist && (
          <>
            <PasswordInput label="Temporary password" autoComplete="new-password" required {...register('password')}
              inputClassName={fieldStyle} error={errors.password?.message} />
            <PasswordInput label="Confirm password" autoComplete="new-password" required {...register('confirmPassword')}
              inputClassName={fieldStyle} error={errors.confirmPassword?.message} />
          </>
        )}
        {errors.root && <p role="alert" className="text-detail text-error">{errors.root.message}</p>}
      </div>
      <footer className="flex flex-wrap justify-end gap-2 border-t border-surface-mid p-5 sm:p-6">
        <Button onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="primary" disabled={isSubmitting}>{journalist ? 'Save Changes' : 'Add Journalist'}</Button>
      </footer>
    </form>
  )
}
