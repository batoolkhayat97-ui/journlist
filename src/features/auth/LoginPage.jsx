import { Link } from 'react-router-dom'
import { LoginForm } from './LoginForm.jsx'
import { LoginShowcase } from './LoginShowcase.jsx'

// FR1: Login
export default function LoginPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-8 md:px-12 md:py-12">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:min-h-[740px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section aria-labelledby="login-title" className="relative min-w-0 overflow-hidden rounded-2xl bg-panel/80 p-6 shadow-registration sm:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -start-24 -top-24 size-64 rounded-full bg-lavender/40 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -end-24 -bottom-24 size-64 rounded-full bg-mint/40 blur-3xl" />
          <div className="relative">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-mint/40 px-3 py-1 text-label text-mint-ink">
              <span aria-hidden="true" className="size-2 rounded-full bg-secondary" /> Login demo
            </p>
            <h1 id="login-title" className="mb-2 text-[32px] leading-tight font-bold tracking-tight xl:text-[44px] xl:leading-[52px]">Welcome back</h1>
            <p className="mb-8 text-muted">Log in to Journalist AI.</p>
            <LoginForm />
            <p className="mt-6 text-center text-detail text-muted">
              New to Journalist AI?{' '}
              <Link to="/register" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary">Create an Account</Link>
            </p>
          </div>
        </section>
        <LoginShowcase />
      </div>
    </div>
  )
}
