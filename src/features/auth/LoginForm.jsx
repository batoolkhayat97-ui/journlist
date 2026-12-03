import { zodResolver } from '@hookform/resolvers/zod'
import { useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '../../components/ui/Button.jsx'
import { FormInput } from '../../components/ui/FormInput.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { PasswordInput } from '../../components/ui/PasswordInput.jsx'
import { loginSchema } from './loginSchema.js'
import { simulateLogin } from './mockLoginService.js'

const initialValues = { email: '', password: '' }

function FieldIcon({ children }) {
  return <Icon className="text-xl text-muted">{children}</Icon>
}

export function LoginForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })
  const [submission, setSubmission] = useState('idle')
  const submitting = useRef(false)
  const loading = submission === 'loading'

  async function submitLogin({ email }) {
    if (submitting.current) return
    submitting.current = true
    setSubmission('loading')
    try {
      await simulateLogin({ email })
      reset({ email, password: '' })
      setSubmission('success')
    } catch {
      setSubmission('error')
    } finally {
      submitting.current = false
    }
  }

  return (
    <form
      noValidate
      aria-busy={loading}
      onSubmit={(event) => handleSubmit(submitLogin)(event)}
      onChange={() => {
        if (submission === 'success' || submission === 'error') setSubmission('idle')
      }}
    >
      <fieldset disabled={loading} className="grid min-w-0 gap-5">
        <FormInput
          {...register('email')}
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          prefix={<FieldIcon>alternate_email</FieldIcon>}
          error={errors.email?.message}
          required
        />
        <PasswordInput
          {...register('password')}
          label="Password"
          autoComplete="current-password"
          prefix={<FieldIcon>lock_open</FieldIcon>}
          error={errors.password?.message}
          required
        />
        <Button type="submit" variant="inverse" disabled={loading} className="w-full">
          {loading ? 'Simulating login…' : 'Log In'}
          {loading
            ? <span aria-hidden="true" className="size-4 rounded-full border-2 border-white/30 border-t-white motion-safe:animate-spin" />
            : <Icon className="text-lg rtl:-scale-x-100">arrow_forward</Icon>}
        </Button>
      </fieldset>
      <div role="status" className="text-detail text-secondary">
        {submission === 'success' && <p className="mt-4">Login was simulated successfully.</p>}
      </div>
      <div role="alert" className="text-detail text-error">
        {submission === 'error' && <p className="mt-4">Simulated login failed. Try another email address.</p>}
      </div>
    </form>
  )
}
