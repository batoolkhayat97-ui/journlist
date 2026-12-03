import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/Button.jsx'
import { Icon } from '../../../components/ui/Icon.jsx'
import { categoryLabels } from '../../sources/sourceOptions.js'
import { isBannedDomain } from './referenceModel.js'

export default function EditorSourcesPanel({ sources, counts, onUse }) {
  const [policy, setPolicy] = useState('trusted')
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')
  const search = query.trim().toLowerCase()
  const matching = sources.filter((source) => source.policy === policy && (!category || source.category === category)
    && [source.name, source.domain].some((value) => value.toLowerCase().includes(search)))

  return (
    <section aria-labelledby="editor-sources-title" className="space-y-3 rounded-xl bg-panel p-4 shadow-card">
      <h2 id="editor-sources-title" className="flex items-center gap-2 text-lg font-bold"><Icon className="text-primary">dataset</Icon> Source Governance</h2>
      <p className="text-detail text-muted">Your source directory and citation policy.</p>
      <div role="group" aria-label="Source policy" className="grid grid-cols-2 gap-1 rounded-lg bg-surface-mid p-1">
        {['trusted', 'banned'].map((value) => <button key={value} type="button" aria-pressed={policy === value}
          className="rounded-md px-1 py-1 text-label capitalize aria-pressed:bg-panel aria-pressed:font-bold"
          onClick={() => setPolicy(value)}>{value} ({counts[value]})</button>)}
      </div>
      <input type="search" aria-label="Search sources" placeholder="Search name or domain" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full rounded-lg bg-surface-low p-2 text-detail" />
      <select aria-label="Source category" value={category} onChange={(event) => setCategory(event.target.value)} className="w-full rounded-lg bg-surface-low p-2 text-detail">
        <option value="">All source categories</option>
        {Object.entries(categoryLabels).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
      </select>
      <ul className="max-h-112 space-y-2 overflow-auto">
        {matching.map((source) => (
          <li key={source.id} className="space-y-1 rounded-lg bg-surface-low p-2.5 text-detail wrap-anywhere">
            <p className="font-semibold" dir="auto">{source.name}</p>
            <p className="font-mono text-code text-muted"><bdi>{source.domain}</bdi></p>
            <p className="text-label text-muted">{categoryLabels[source.category]}</p>
            {source.notes && <p className="text-label text-muted" dir="auto">{source.notes}</p>}
            {policy === 'trusted' && !isBannedDomain(sources, source.domain) && (
              <Button className="mt-1 px-2! py-1!" onClick={() => onUse(source)}>Use as reference</Button>
            )}
          </li>
        ))}
      </ul>
      {!matching.length && <p className="text-detail text-muted">{counts[policy] ? 'No sources match your filters.' : 'No ' + policy + ' sources in your directory.'}</p>}
      <Link to="/sources" className="text-detail font-semibold text-primary hover:underline">Manage Sources</Link>
    </section>
  )
}

