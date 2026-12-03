import { Icon } from '../../components/ui/Icon.jsx'
import { OnboardingModuleCard } from './OnboardingModuleCard.jsx'

const modules = [
  {
    icon: 'space_dashboard', title: 'Workspace Setup', subtitle: 'Desk Calibration',
    description: 'A planned workspace for organizing investigations, collaborating on notes, and reviewing revisions.',
    examples: ['Sample investigation: Green Energy Grid'],
  },
  {
    icon: 'verified', title: 'Source Whitelist', subtitle: 'Primary Wires',
    description: 'A planned way to organize preferred sources such as wire services, research publications, and public records.',
    examples: ['Wire services', 'Research', 'Public records'],
  },
  {
    icon: 'fact_check', title: 'Fact-Check Workflow', subtitle: 'Claim Review',
    description: 'A planned review step for connecting draft claims to citations and flagging evidence that needs a closer look.',
    examples: ['Sample claim', 'Citation review'],
  },
  {
    icon: 'menu_book', title: 'Editorial Stylebook', subtitle: 'Syntax & Tone',
    description: 'Planned settings for recording newsroom style preferences, terminology, and attribution guidelines.',
    examples: ['Terminology', 'Tone', 'Attribution'],
  },
]

export function OnboardingShowcase() {
  return (
    <section aria-label="Onboarding preview" className="relative isolate flex flex-col justify-between overflow-hidden rounded-[28px] bg-surface-low/60 p-6 shadow-card sm:p-8 wide:p-12">
      <div aria-hidden="true" className="pointer-events-none absolute -end-24 -top-24 -z-10 size-80 rounded-full bg-lavender/55 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute start-10 bottom-8 -z-10 size-72 rounded-full bg-mint/25 blur-3xl" />
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6">
        <h2 className="flex items-center gap-2 text-caps font-bold tracking-wider uppercase">
          <span aria-hidden="true" className="size-2.5 rounded-full bg-secondary" /> Platform Onboarding Preview
        </h2>
        <span className="inline-flex items-center gap-2 rounded-full bg-panel px-3 py-1.5 font-mono text-caps shadow-xs">
          <Icon className="text-base text-primary">hub</Icon> 4 Planned Modules
        </span>
      </div>
      <div className="my-4 py-6">
        <div className="mb-8 flex flex-col items-center text-center">
          <span className="grid size-20 place-items-center rounded-2xl bg-linear-to-tr from-primary via-primary-light to-secondary text-white shadow-action">
            <Icon className="text-4xl">auto_stories</Icon>
          </span>
          <h3 className="mt-3 text-xl font-bold tracking-tight">Genesis Editorial Core</h3>
          <p className="mt-1 font-mono text-caps text-muted">Source Organization · Editorial Review</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {modules.map((module, index) => <OnboardingModuleCard key={module.title} module={module} mint={index % 2 === 1} />)}
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-panel p-4 shadow-xs">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface-high"><Icon className="text-xl">assignment_turned_in</Icon></span>
            <div>
              <h3 className="text-detail font-bold">Pre-Flight Newsroom Checklist</h3>
              <p className="font-mono text-caps text-muted">Planned review steps before editor sign-off</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-label">
            <span className="rounded-full bg-surface-mid px-3 py-1">Source Review</span>
            <span className="rounded-full bg-mint px-3 py-1 font-semibold text-mint-ink">Editor Approval</span>
          </div>
        </div>
      </div>
      <div className="mt-6 flex items-start gap-4 rounded-2xl bg-panel/90 p-6 shadow-card">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary text-white"><Icon className="text-[22px]">format_quote</Icon></span>
        <div className="space-y-1">
          <p className="text-xl font-semibold tracking-tight">“Your ideas. Your stories. Enhanced by intelligence.”</p>
          <p className="text-muted">Designed for newsrooms and independent journalists who want to organize reporting and keep editorial decisions in their hands.</p>
        </div>
      </div>
    </section>
  )
}
