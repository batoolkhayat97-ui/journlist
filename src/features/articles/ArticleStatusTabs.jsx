import { articleStatuses } from './articleWorkspace.js'

export default function ArticleStatusTabs({ counts, status, onChange }) {
  return (
    <div role="group" aria-label="Article status tabs" className="flex w-fit flex-wrap gap-1 rounded-xl bg-surface-high p-1">
      {Object.entries(articleStatuses).map(([value, label]) => (
        <button key={value} type="button" aria-pressed={status === value} onClick={() => onChange(value)}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-detail text-muted aria-pressed:bg-panel aria-pressed:font-semibold aria-pressed:text-ink aria-pressed:shadow-xs sm:px-4">
          {label}
          <span className="rounded-full bg-surface-mid px-1.5 font-mono text-caps font-normal">{counts[value]}</span>
        </button>
      ))}
    </div>
  )
}
