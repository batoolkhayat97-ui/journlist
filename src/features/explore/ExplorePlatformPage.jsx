import { useReducer, useState } from 'react'
import { useSelector } from 'react-redux'
import { selectPublishedArticleCounts, selectPublishedArticles } from '../articles/articleSelectors.js'
import { selectPublicJournalists } from '../journalists/journalistsSlice.js'
import ExploreArticleResults from './ExploreArticleResults.jsx'
import ExploreFilterToolbar from './ExploreFilterToolbar.jsx'
import ExploreHeader from './ExploreHeader.jsx'
import JournalistDirectory from './JournalistDirectory.jsx'
import { articleFiltersReducer, filterExploreArticles, filterJournalists, initialArticleFilters } from './exploreFilters.js'

export default function ExplorePlatformPage() {
  // FR11: The shared article slice updates this feed as soon as a draft is published.
  const publishedArticles = useSelector(selectPublishedArticles)
  const articleCounts = useSelector(selectPublishedArticleCounts)
  const [mode, setMode] = useState('articles')
  const [filters, dispatch] = useReducer(articleFiltersReducer, initialArticleFilters)
  const [journalistQuery, setJournalistQuery] = useState('')
  const articlesMode = mode === 'articles'
  const records = useSelector(selectPublicJournalists)
  const findJournalist = (id) => records.find((journalist) => journalist.id === id)
  const articles = filterExploreArticles(publishedArticles, filters, findJournalist)
  const journalists = filterJournalists(records, journalistQuery)
  const counts = { articles: articles.length, journalists: journalists.length }
  const resultCount = counts[mode]

  function search(query) {
    if (articlesMode) dispatch({ type: 'update', field: 'search', value: query })
    else setJournalistQuery(query)
  }

  const resultType = articlesMode ? 'article' : 'journalist'

  return (
    <div className="mx-auto grid max-w-7xl gap-6 py-6 sm:gap-8 sm:py-8">
      <ExploreHeader articleCount={publishedArticles.length} journalistCount={records.length} />
      <ExploreFilterToolbar mode={mode} onModeChange={setMode} counts={counts}
        query={articlesMode ? filters.search : journalistQuery} onSearch={search} filters={filters} dispatch={dispatch} />
      <section aria-label={articlesMode ? 'Article results' : 'Journalist results'} className="grid gap-6">
        <p aria-live="polite" className="font-mono text-code text-muted">
          {resultCount} {resultType}{resultCount === 1 ? '' : 's'} found
        </p>
        {articlesMode ? (
          <ExploreArticleResults articles={articles} hasPublishedArticles={publishedArticles.length > 0} />
        ) : (
          <JournalistDirectory journalists={journalists} articleCounts={articleCounts}
            hasJournalists={records.length > 0} />
        )}
      </section>
    </div>
  )
}
