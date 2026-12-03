const discoveryModes = [
  { id: 'articles', label: 'Articles' },
  { id: 'journalists', label: 'Journalists' },
]

export default function ExploreTabs({ mode, onChange, counts }) {
  return (
    <div role="group" aria-label="Discovery view" className="flex w-fit max-w-full rounded-xl bg-surface-low p-1">
      {discoveryModes.map(({ id, label }) => {
        const active = mode === id
        return (
          <button key={id} type="button" aria-pressed={active} onClick={() => onChange(id)}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-label font-semibold sm:px-4 ${active ? 'bg-panel shadow-shell' : 'text-muted hover:text-ink'}`}>
            {label}
            <span className={`rounded-md px-1.5 py-0.5 font-mono text-caps ${active ? 'bg-lavender text-violet-ink' : 'bg-surface-highest'}`}>
              {counts[id]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
