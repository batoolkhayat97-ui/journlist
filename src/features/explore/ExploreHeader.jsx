import { Icon } from '../../components/ui/Icon.jsx'

function SummaryCounter({ icon, label, count, color }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-surface-low px-4 py-2.5 shadow-shell">
      <Icon className={color}>{icon}</Icon>
      <div>
        <p className="text-xl leading-none font-bold">{count}</p>
        <p className="mt-1 font-mono text-caps text-muted uppercase">{label}</p>
      </div>
    </div>
  )
}

export default function ExploreHeader({ articleCount, journalistCount }) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1 font-mono text-code text-secondary">Mock content</p>
        <h1 className="text-[32px] leading-tight font-bold tracking-tight sm:text-[44px]">Explore Platform</h1>
        <p className="mt-2 text-muted">Discover published articles and the journalists who write them.</p>
      </div>
      <div className="flex flex-wrap gap-2 sm:gap-4">
        <SummaryCounter icon="newspaper" label="Published Articles" count={articleCount} color="text-primary" />
        <SummaryCounter icon="badge" label="Journalists" count={journalistCount} color="text-secondary" />
      </div>
    </header>
  )
}
