import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { PasswordInput } from '../../components/ui/PasswordInput.jsx'
import SectionCard from '../../components/ui/SectionCard.jsx'
import { FormActions } from './FormActions.jsx'
import { formGrid, fullWidth } from './formLayout.js'
import { passwordChangeSchema } from './profileSchemas.js'

const emptyDraft = { current: '', next: '', confirmation: '' }

export default function AccountSecurity() {
  const [resetKey, setResetKey] = useState(0)
  const [message, setMessage] = useState('')
  const { register, reset, trigger, handleSubmit, formState: { errors, touchedFields } } = useForm({
    defaultValues: emptyDraft,
    resolver: zodResolver(passwordChangeSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  function field(name) {
    return {
      required: true,
      error: errors[name]?.message,
      ...register(name, {
        onChange: () => {
          setMessage('')
          if (name === 'next' && (touchedFields.confirmation || errors.confirmation)) {
            void trigger('confirmation')
          }
        },
      }),
    }
  }

  function clearPasswords(status) {
    reset()
    setResetKey((current) => current + 1)
    setMessage(status)
  }

  async function submit(event) {
    let valid = false
    await handleSubmit(() => { valid = true })(event)
    if (valid) clearPasswords('Password change simulated.')
  }

  return (
    <SectionCard title="Account Security" description="Try the password change form using sample values." icon="lock_reset" tone="neutral">
      <form
        key={resetKey}
        className={formGrid}
        onSubmit={submit}
        noValidate
      >
        <PasswordInput
          label="Current Password"
          autoComplete="current-password"
          placeholder="Enter current password"
          className={fullWidth}
          {...field('current')}
        />
        <PasswordInput
          label="New Password"
          autoComplete="new-password"
          placeholder="Enter new password"
          hint="Must be at least 8 characters"
          {...field('next')}
        />
        <PasswordInput
          label="Confirm New Password"
          autoComplete="new-password"
          placeholder="Re-enter new password"
          {...field('confirmation')}
        />
        <FormActions submitLabel="Change Password" icon="key" onCancel={() => clearPasswords('Password fields cleared.')} message={message} />
      </form>
    </SectionCard>
  )
}
