import { zodResolver } from '@hookform/resolvers/zod'
import { useId, useRef, useState } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { Button } from '../../components/ui/Button.jsx'
import { FormInput } from '../../components/ui/FormInput.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { PasswordInput } from '../../components/ui/PasswordInput.jsx'
import { registerMockAccount } from './mockRegistrationService.js'
import { PasswordStrengthMeter } from './PasswordStrengthMeter.jsx'
import { registrationSchema } from './registrationSchema.js'

const initialValues = { fullName: '', email: '', password: '', confirmPassword: '', termsAgreement: false }
const inputClassName = 'bg-surface-low! placeholder:text-field-placeholder!'

function FieldIcon({ children }) {
  return <Icon className="text-[19px] text-muted">{children}</Icon>
}

export function RegistrationForm() {
  const { control, register, handleSubmit, reset, trigger, formState: { errors, touchedFields, isSubmitted } } = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(registrationSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })
  const [password, confirmPassword] = useWatch({ control, name: ['password', 'confirmPassword'] })
  const [submission, setSubmission] = useState('idle')
  const submitting = useRef(false)
  const strengthId = useId()
  const matchId = useId()
  const termsErrorId = useId()
  const showMatch = Boolean(confirmPassword) && !errors.confirmPassword
  const passwordsMatch = password === confirmPassword

  async function submitRegistration({ fullName, email }) {
    if (submitting.current) return
    submitting.current = true
    setSubmission('loading')
    try {
      await registerMockAccount({ email })
      reset({ ...initialValues, fullName, email })
      setSubmission('success')
    } catch {
      setSubmission('error')
    } finally {
      submitting.current = false
    }
  }

  const loading = submission === 'loading'

  return (
    <form
      noValidate
      onSubmit={(event) => handleSubmit(submitRegistration)(event)}
      onChange={() => {
        if (submission === 'success' || submission === 'error') setSubmission('idle')
      }}
      aria-busy={loading}
    >
      <fieldset disabled={loading} className="min-w-0 space-y-4">
        <FormInput
          {...register('fullName')}
          label="Full Name"
          autoComplete="name"
          placeholder="Your full name"
          prefix={<FieldIcon>person</FieldIcon>}
          inputClassName={inputClassName}
          error={errors.fullName?.message}
          required
        />
        <FormInput
          {...register('email')}
          label="Email Address"
          autoComplete="email"
          type="email"
          placeholder="you@example.com"
          prefix={<FieldIcon>alternate_email</FieldIcon>}
          inputClassName={inputClassName}
          error={errors.email?.message}
          required
        />
        <div>
          <PasswordInput
            {...register('password', {
              onChange: () => (touchedFields.confirmPassword || isSubmitted) && trigger('confirmPassword'),
            })}
            label="Password"
            autoComplete="new-password"
            placeholder="Create a password"
            prefix={<FieldIcon>lock</FieldIcon>}
            inputClassName={inputClassName}
            aria-describedby={strengthId}
            error={errors.password?.message}
            required
          />
          <PasswordStrengthMeter password={password} id={strengthId} />
        </div>
        <div>
          <PasswordInput
            {...register('confirmPassword')}
            label="Confirm Password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            prefix={<FieldIcon>verified_user</FieldIcon>}
            inputClassName={inputClassName}
            aria-describedby={showMatch ? matchId : undefined}
            error={errors.confirmPassword?.message}
            required
          />
          <p id={matchId} aria-live="polite" className={`mt-1 flex items-center gap-1 text-label ${passwordsMatch ? 'text-secondary' : 'text-error'}`}>
            {showMatch && <><Icon className="text-sm">{passwordsMatch ? 'check' : 'close'}</Icon>{passwordsMatch ? 'Passwords match' : 'Passwords do not match'}</>}
          </p>
        </div>
        <div className="pt-2">
          <label className="flex items-start gap-3 text-detail text-muted">
            <input
              {...register('termsAgreement')}
              type="checkbox"
              className="mt-0.5 size-4 shrink-0 accent-primary aria-invalid:outline aria-invalid:outline-error"
              aria-invalid={Boolean(errors.termsAgreement)}
              aria-describedby={errors.termsAgreement ? termsErrorId : undefined}
              required
            />
            <span>
              I agree to the <span aria-disabled="true" className="underline decoration-field-placeholder">Terms of Service</span> and{' '}
              <span aria-disabled="true" className="underline decoration-field-placeholder">Privacy Policy</span>. These pages are unavailable in this demo.
            </span>
          </label>
          {errors.termsAgreement && <p id={termsErrorId} role="alert" className="mt-1 text-detail text-error">{errors.termsAgreement.message}</p>}
        </div>
        <Button type="submit" variant="inverse" disabled={loading} className="group mt-3 w-full">
          {loading ? 'Creating Account…' : 'Create Account'}
          <Icon className="text-[19px] transition-transform group-hover:translate-x-1 rtl:rotate-180">arrow_forward</Icon>
        </Button>
      </fieldset>
      <div role="status" className="text-detail text-secondary">
        {submission === 'success' && <p className="mt-3">Registration simulation complete. No account was created.</p>}
      </div>
      {submission === 'error' && <p role="alert" className="mt-3 text-detail text-error">Simulated registration failed. Try another email address.</p>}
    </form>
  )
}
