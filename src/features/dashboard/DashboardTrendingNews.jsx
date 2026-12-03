import { useState } from 'react'
import { Button } from '../../components/ui/Button.jsx'
import NewsDialogs from '../news/NewsDialogs.jsx'
import CategoryFilter from '../news/CategoryFilter.jsx'
import { defaultNewsFilters, filterNews } from '../news/filterNews.js'
import { getDemoNews } from '../news/mockNewsService.js'
import useNewsDialogs from '../news/useNewsDialogs.js'
import DashboardSection from './DashboardSection.jsx'

const publicationFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' })

function DashboardNewsCard({ article, onDetails, onFactCheck }) {
  return (
    <li className="space-y-2 rounded-xl bg-surface-low p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md bg-lavender px-2 py-1 text-label font-semibold text-violet-ink">{article.categoryLabel}</span>
        {article.publishedAt && (
          <time className="font-mono text-code text-muted" dateTime={article.publishedAt}>
            {publicationFormat.format(new Date(article.publishedAt))} UTC
          </time>
        )}
      </div>
      <h3 className="leading-snug font-semibold wrap-anywhere">{article.headline}</h3>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-code text-muted">{article.publisher}</span>
        <div className="flex flex-wrap gap-1.5">
          <Button className="bg-panel! px-2! py-1!" onClick={() => onDetails(article)}
            aria-label={`View Details for ${article.headline}`}>View Details</Button>
          <Button className="bg-secondary! px-2! py-1! text-white hover:bg-mint-ink!" onClick={() => onFactCheck(article.id)}
            aria-label={`Fact-Check (demo) for ${article.headline}`}>Fact-Check</Button>
        </div>
      </div>
    </li>
  )
}

export default function DashboardTrendingNews() {
  const [articles] = useState(getDemoNews)
  const [category, setCategory] = useState(defaultNewsFilters.category)
  const newsDialogs = useNewsDialogs(articles)
  // FR3, FR4: Reuse the demo news feed and category filtering.
  const trending = filterNews(articles, { ...defaultNewsFilters, category }).slice(0, 4)

  return (
    <DashboardSection title="Trending News" to="/trending" linkLabel="View All Trending News">
      <CategoryFilter value={category} onChange={setCategory} />
      <p className="text-label text-muted">Fact-check requests are simulated.</p>
      {trending.length ? (
        <ul aria-label="Trending stories" className="space-y-2">
          {trending.map((article) => <DashboardNewsCard key={article.id} article={article} onDetails={newsDialogs.showDetails} onFactCheck={newsDialogs.factCheck} />)}
        </ul>
      ) : <p className="rounded-lg bg-surface-low px-3 py-8 text-center text-muted">No trending news in this category.</p>}
      <NewsDialogs {...newsDialogs} />
    </DashboardSection>
  )
}
