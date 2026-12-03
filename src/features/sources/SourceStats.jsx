import { Icon } from '../../components/ui/Icon.jsx'

const stats = [
  {
    policy: 'trusted', title: 'Trusted Sources', icon: 'verified_user', eyebrow: 'Priority grounding',
    description: 'News wires, regulatory bodies, and research outlets selected for editorial use.',
    metric: 'Mock attribution confidence', value: '99.4%',
    accent: 'bg-mint text-mint-ink', text: 'text-mint-ink', glow: 'from-mint/25',
  },
  {
    policy: 'banned', title: 'Banned Sources', icon: 'gpp_bad', eyebrow: 'Editorial blocklist',
    description: 'Domains marked for exclusion from editorial research and drafting.',
    metric: 'Mock blocklist leakage rate', value: '0.00%',
    accent: 'bg-error/10 text-error', text: 'text-error', glow: 'from-error/5',
  },
]

export default function SourceStats({ counts }) {
  return (
    <section aria-label="Source statistics" className="grid gap-5 md:grid-cols-2">
      {stats.map(({ policy, title, icon, eyebrow, description, metric, value, accent, text, glow }) => (
        <article key={policy} className={`flex flex-col rounded-xl bg-panel bg-linear-to-bl to-transparent to-65% p-5 shadow-xs sm:p-6 ${glow}`}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${accent}`}><Icon className="text-xl">{icon}</Icon></span>
              <div>
                <p className={`text-caps font-semibold uppercase ${text}`}>{eyebrow}</p>
                <h2 className="text-xl font-semibold">{title}</h2>
              </div>
            </div>
            <span className={`rounded-full px-2.5 py-0.5 text-label ${accent}`}>Mock policy</span>
          </div>
          <div className="mt-5 flex flex-wrap items-baseline gap-2">
            <span className="text-[44px] leading-none font-bold tracking-tight">{counts[policy]}</span>
            <span className={`font-mono text-code ${text}`}>{policy === 'trusted' ? 'Trusted domains' : 'Restricted domains'}</span>
          </div>
          <p className="mt-2 mb-5 text-detail text-muted">{description}</p>
          <div className="mt-auto flex flex-wrap justify-between gap-2 rounded-lg bg-surface-low px-3 py-2.5 text-detail">
            {metric}<span className={`font-mono text-code font-medium ${text}`}>{value}</span>
          </div>
        </article>
      ))}
    </section>
  )
}
