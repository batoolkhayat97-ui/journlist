import { Icon } from '../../components/ui/Icon.jsx'
import { articleCategories } from '../articles/articleCategories.js'
import ExploreTabs from './ExploreTabs.jsx'
import { publicationPeriods } from './exploreFilters.js'

function FilterSelect({ label, value, onChange, children }) {
  return (
    <label className="relative max-w-full">
      <span className="sr-only">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}
        className="h-9 max-w-full appearance-none rounded-lg bg-surface-low ps-3 pe-8 text-detail">
        {children}
      </select>
      <Icon className="pointer-events-none absolute end-2.5 top-2.5 text-base text-muted">expand_more</Icon>
    </label>
  )
}

export default function ExploreFilterToolbar({ mode, onModeChange, counts, query, onSearch, filters, dispatch }) {
  const articlesMode = mode === 'articles'
  const searchLabel = articlesMode ? 'Search published articles' : 'Search journalists'

  function update(field, value) {
    dispatch({ type: 'update', field, value })
  }

  return (
    <div className="grid gap-4 rounded-2xl bg-panel p-4 shadow-shell sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <label className="relative w-full max-w-2xl wide:w-auto wide:flex-1">
          <span className="sr-only">{searchLabel}</span>
          <Icon className="pointer-events-none absolute start-3.5 top-3 text-xl text-muted">search</Icon>
          <input type="search" value={query} onChange={(event) => onSearch(event.target.value)}
            placeholder={`${searchLabel}…`} className="h-11 w-full rounded-xl bg-surface-low ps-10 pe-4 text-detail placeholder:text-muted" />
        </label>
        <ExploreTabs mode={mode} onChange={onModeChange} counts={counts} />
      </div>
      {articlesMode && (
        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect label="Category" value={filters.category} onChange={(value) => update('category', value)}>
            <option value="">All Categories</option>
            {Object.entries(articleCategories).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
          </FilterSelect>
          <FilterSelect label="Publication date" value={filters.period} onChange={(value) => update('period', value)}>
            {publicationPeriods.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </FilterSelect>
          <FilterSelect label="Sort articles" value={filters.sort} onChange={(value) => update('sort', value)}>
            <option value="latest">Sort: Latest</option>
            <option value="oldest">Sort: Oldest</option>
          </FilterSelect>
          <button type="button" onClick={() => dispatch({ type: 'reset' })}
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-detail font-semibold text-muted hover:text-primary">
            <Icon className="text-base">restart_alt</Icon> Reset Filters
          </button>
        </div>
      )}
    </div>
  )
}
