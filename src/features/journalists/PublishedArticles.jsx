import { useReducer } from 'react'
import { Icon } from '../../components/ui/Icon.jsx'
import PublishedArticleCard from './PublishedArticleCard.jsx'
import { articleCategories } from '../articles/articleCategories.js'
import { filterPublishedArticles, initialFilters, publishedArticleFiltersReducer } from './publishedArticleFilters.js'

const fieldClass = 'w-full rounded-lg bg-surface-low py-2 text-detail text-ink focus:outline-none focus:ring-2 focus:ring-primary/30'

function ArticleSelect({ label, value, onChange, children }) {
  return (
    <div className="relative min-w-0">
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)} className={`${fieldClass} cursor-pointer appearance-none ps-3 pe-8 font-medium`}>
        {children}
      </select>
      <Icon className="pointer-events-none absolute end-2.5 top-2.5 text-lg text-muted">expand_more</Icon>
    </div>
  )
}

export default function PublishedArticles({ articles, author, initials, title }) {
  const [filters, dispatch] = useReducer(publishedArticleFiltersReducer, initialFilters)
  const matchingArticles = filterPublishedArticles(articles, filters)

  function updateFilter(field, value) {
    dispatch({ type: 'update', field, value })
  }

  return (
    <section aria-labelledby="published-articles-title">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="published-articles-title" className="text-xl leading-7 font-bold">Published Articles</h2>
          <p aria-live="polite" className="rounded-full bg-surface-high px-2.5 py-0.5 text-caps font-bold text-muted">
            {matchingArticles.length} {matchingArticles.length === 1 ? 'Article' : 'Articles'}
          </p>
        </div>
        <span className="text-detail text-muted">Sample articles</span>
      </div>
      <div className="mb-8 grid grid-cols-2 items-center gap-3 rounded-xl bg-panel p-4 shadow-shell wide:grid-cols-[minmax(0,1fr)_auto_auto_auto]">
        <label className="relative col-span-2 wide:col-span-1">
          <span className="sr-only">Search published articles</span>
          <Icon className="pointer-events-none absolute start-3.5 top-2.5 text-lg text-muted">search</Icon>
          <input type="search" value={filters.search} onChange={(event) => updateFilter('search', event.target.value)}
            placeholder="Search published articles..." className={`${fieldClass} ps-10 pe-4 placeholder:text-muted`} />
        </label>
        <ArticleSelect label="Category" value={filters.category} onChange={(value) => updateFilter('category', value)}>
          <option value="">All Categories</option>
          {Object.entries(articleCategories).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
        </ArticleSelect>
        <ArticleSelect label="Sort articles" value={filters.sort} onChange={(value) => updateFilter('sort', value)}>
          <option value="latest">Sort: Latest</option>
          <option value="oldest">Sort: Oldest</option>
        </ArticleSelect>
        <button type="button" onClick={() => dispatch({ type: 'reset' })} className="col-span-2 inline-flex items-center gap-1.5 justify-self-end rounded-lg px-3 py-2 text-detail font-semibold text-muted hover:text-ink wide:col-span-1">
          <Icon className="text-base">restart_alt</Icon> Clear Filters
        </button>
      </div>
      {matchingArticles.length ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {matchingArticles.map((article) => (
            <PublishedArticleCard key={article.id} article={article} author={author} initials={initials} title={title} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-panel px-5 py-12 text-center shadow-shell">
          <Icon className="mb-2 text-3xl text-secondary">article</Icon>
          <p className="text-lg font-bold">{articles.length ? 'No matching articles' : 'No published articles yet'}</p>
          {articles.length > 0 && <p className="mt-1 text-muted">Try another search or clear the filters.</p>}
        </div>
      )}
    </section>
  )
}
