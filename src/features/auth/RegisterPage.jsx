import { useOutletContext } from 'react-router-dom'
import { PublicLoginLink } from '../../components/layout/PublicLoginLink.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { OnboardingShowcase } from './OnboardingShowcase.jsx'
import { RegistrationForm } from './RegistrationForm.jsx'

const editorialSteps = [
  ['source', 'Source notes'],
  ['edit_note', 'Draft review'],
  ['assignment_turned_in', 'Editor sign-off'],
]

// FR2: Sign Up
export default function RegisterPage() {
  const { loginTo } = useOutletContext()

  return (
    <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-12 lg:py-16">
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <section aria-labelledby="registration-title" className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-[28px] bg-panel/80 p-6 shadow-registration backdrop-blur-xl sm:p-8 md:p-10">
          <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-primary via-primary-light to-secondary rtl:bg-linear-to-l" />
          <div>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-primary to-primary-light text-white shadow-action"><Icon className="text-[22px]">edit_note</Icon></span>
                <div>
                  <div className="flex items-center gap-1.5 text-xl font-bold tracking-tight">
                    Journalist <span className="rounded-full bg-lavender px-2 py-0.5 text-caps text-violet-ink">AI</span>
                  </div>
                  <p className="font-mono text-[10px] tracking-wider text-muted uppercase">Editorial Intelligence Suite</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/40 px-3 py-1 text-label text-mint-ink">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-secondary" /> Demo
              </span>
            </div>
            <div className="mb-8">
              <p className="mb-2 text-caps font-bold tracking-widest text-primary uppercase">Visitor Registration</p>
              <h1 id="registration-title" className="mb-2 text-[32px] leading-tight font-bold tracking-tight lg:text-[44px] lg:leading-[52px]">Create Your Account</h1>
              <p className="text-muted">Try the Journalist AI signup demo and preview the planned editorial workspace.</p>
            </div>
            <RegistrationForm />
            <p className="mt-6 rounded-xl bg-surface-low/60 px-4 py-4 text-center text-detail text-muted">
              Already have an account?{' '}
              <PublicLoginLink to={loginTo} className="inline-flex items-center gap-1 font-semibold text-primary">
                Log In <Icon className="text-sm rtl:-scale-x-100">arrow_outward</Icon>
              </PublicLoginLink>
            </p>
          </div>
          <div className="mt-8 flex items-center gap-3 rounded-xl bg-mint/20 p-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-panel text-secondary shadow-xs"><Icon className="text-[18px]">verified_user</Icon></span>
            <p className="font-mono text-caps text-muted"><strong className="text-ink">Journalist-First Workflow.</strong> The planned review process gives editors control of drafts and sign-off.</p>
          </div>
        </section>
        <OnboardingShowcase />
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-surface-low/60 p-6">
        <div className="flex items-center gap-4">
          <Icon className="text-2xl text-secondary">gavel</Icon>
          <div>
            <h2 className="text-body font-bold">Editorial Oversight</h2>
            <p className="text-detail text-muted">Planned tools to support newsroom review.</p>
          </div>
        </div>
        <ul className="flex flex-wrap items-center gap-6 font-mono text-code text-muted">
          {editorialSteps.map(([icon, label]) => (
            <li key={label} className="flex items-center gap-1.5"><Icon className="text-base text-secondary">{icon}</Icon>{label}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
