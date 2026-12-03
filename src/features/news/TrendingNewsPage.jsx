import { useState } from 'react'
import { Icon } from '../../components/ui/Icon.jsx'
import NewsDialogs from './NewsDialogs.jsx'
import NewsGrid from './NewsGrid.jsx'
import NewsToolbar, { NewsSearch } from './NewsToolbar.jsx'
import { defaultNewsFilters, filterNews } from './filterNews.js'
import { getDemoNews, refreshDemoNews } from './mockNewsService.js'
import useNewsDialogs from './useNewsDialogs.js'

export default function TrendingNewsPage() {
  const [articles, setArticles] = useState(getDemoNews)
  const [filters, setFilters] = useState(defaultNewsFilters)
  const newsDialogs = useNewsDialogs(articles)
  const [refreshing, setRefreshing] = useState(false)
  const [refreshed, setRefreshed] = useState(false)
  const [notice, setNotice] = useState(null)
  const publishers = [...new Set(articles.map((article) => article.publisher))].sort()

  function changeFilter(field, value) {
    setFilters((current) => ({ ...current, [field]: value }))
  }

  function resetFilters() {
    setFilters(defaultNewsFilters)
  }

  async function refresh() {
    setRefreshing(true)
    try {
      setArticles(await refreshDemoNews())
      setRefreshed(true)
      setNotice({ message: 'Demo news refreshed.' })
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-8 py-8 sm:gap-10 sm:py-10">
      <header className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
        <div className="max-w-xl">
          <p className="mb-1 flex items-center gap-1 font-mono text-code font-medium tracking-wide text-primary uppercase">
            <span className="size-2 rounded-full bg-primary" /> Global Wire Demo
          </p>
          <h1 className="mb-2 text-[32px] leading-tight font-bold tracking-tight sm:text-[44px]">Trending News</h1>
          <p className="text-muted">Explore sample stories from across the global news wire. Fact-check requests are simulated.</p>
        </div>
        <NewsSearch query={filters.query} onChange={(value) => changeFilter('query', value)}
          onRefresh={refresh} refreshing={refreshing} />
      </header>

      <NewsToolbar filters={filters} publishers={publishers} refreshed={refreshed} onChange={changeFilter} onReset={resetFilters} />
      {/* FR3 and FR4: Render the demo feed using the selected filters and sort. */}
      <NewsGrid articles={filterNews(articles, filters)} onDetails={newsDialogs.showDetails} onFactCheck={newsDialogs.factCheck} onReset={resetFilters} />
      <NewsDialogs {...newsDialogs} />

      <div role="status" className="fixed inset-x-4 bottom-4 z-40 sm:start-auto sm:end-6">
        {notice && (
          <div className="flex w-fit items-center gap-3 rounded-xl bg-ink px-4 py-3 text-detail text-white shadow-lg">
            <span className="break-words">{notice.message}</span>
            <button type="button" aria-label="Dismiss message" onClick={() => setNotice(null)}
              className="grid size-8 shrink-0 place-items-center rounded-lg hover:bg-white/15">
              <Icon className="text-lg">close</Icon>
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
