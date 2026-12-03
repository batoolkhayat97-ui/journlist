import { useState } from 'react'
import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import CategoryFilter from './CategoryFilter.jsx'
import { categories } from './filterNews.js'

const selectStyle = 'min-w-0 rounded-xl bg-surface-low px-3 py-2 text-detail text-ink'

export function NewsSearch({ query, onChange, onRefresh, refreshing }) {
  return (
    <div className="flex w-full items-center gap-4 xl:w-96 xl:shrink-0">
      <label className="relative min-w-0 flex-1">
        <span className="sr-only">Search trending news</span>
        <Icon className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-xl text-muted">search</Icon>
        <input type="search" value={query} onChange={(event) => onChange(event.target.value)}
          placeholder="Search trending news..." className="h-11 w-full rounded-xl bg-panel ps-10 pe-3 text-detail shadow-xs" />
      </label>
      <button type="button" aria-label="Refresh demo news" title="Refresh demo news" onClick={onRefresh}
        disabled={refreshing} className="grid size-11 shrink-0 place-items-center rounded-xl bg-panel text-muted shadow-xs hover:text-primary disabled:opacity-60">
        <Icon className={`text-xl ${refreshing ? 'motion-safe:animate-spin' : ''}`}>sync</Icon>
      </button>
    </div>
  )
}

export default function NewsToolbar({ filters, publishers, refreshed, onChange, onReset }) {
  const [filtersOpen, setFiltersOpen] = useState(false)
  const { category, publisher, sort } = filters

  return (
    <section aria-label="Trending news controls" className="rounded-2xl bg-panel/80 p-2 shadow-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <CategoryFilter value={category} onChange={(value) => onChange('category', value)} />
        <div className="ms-auto flex flex-wrap items-center gap-2">
          <span className="hidden items-center gap-2 rounded-lg bg-surface-low px-3 py-1.5 font-mono text-code text-muted sm:inline-flex">
            <span className="size-1.5 rounded-full bg-secondary" />
            {refreshed ? 'Demo feed refreshed' : 'Demo feed'}
          </span>
          <label className="flex items-center rounded-xl bg-surface-low ps-3">
            <span className="sr-only">Sort articles</span>
            <Icon className="text-lg text-muted">sort</Icon>
            <select className={selectStyle} value={sort} onChange={(event) => onChange('sort', event.target.value)}>
              <option value="trending">Most Trending</option>
              <option value="newest">Newest</option>
            </select>
          </label>
          <Button aria-expanded={filtersOpen} aria-controls="news-refine" onClick={() => setFiltersOpen(!filtersOpen)}>
            <Icon className="text-lg">tune</Icon> Filter
          </Button>
        </div>
      </div>
      <div id="news-refine" hidden={!filtersOpen} className="mt-2 border-t border-surface-mid px-2 py-3">
        <div className="flex flex-wrap items-end gap-3">
          <label className="grid gap-1 text-label">
            Category
            <select className={selectStyle} value={category} onChange={(event) => onChange('category', event.target.value)}>
              {categories.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-label">
            Publisher
            <select className={selectStyle} value={publisher} onChange={(event) => onChange('publisher', event.target.value)}>
              <option value="">All publishers</option>
              {publishers.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
          <Button onClick={onReset}>Reset filters</Button>
        </div>
      </div>
    </section>
  )
}
