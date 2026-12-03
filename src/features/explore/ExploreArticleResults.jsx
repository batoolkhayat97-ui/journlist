import PublishedArticleCard from '../journalists/PublishedArticleCard.jsx'
import { useSelector } from 'react-redux'
import { selectPublicJournalistById } from '../journalists/journalistsSlice.js'
import { journalistPath, useDiscoveryPrefix } from '../../routes/discoveryPaths.js'

function ExploreArticleCard({ article, featured }) {
  const prefix = useDiscoveryPrefix()
  const journalist = useSelector((state) => selectPublicJournalistById(state, article.authorId))
  const author = journalist?.fullName ?? 'Unknown journalist'
  const initials = author.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('').toLocaleUpperCase()

  return <PublishedArticleCard article={article} author={author} initials={initials} title={journalist?.title}
    authorTo={journalist && prefix + journalistPath(journalist.id)} featured={featured} />
}

export default function ExploreArticleResults({ articles, hasPublishedArticles }) {
  const [featured, ...remaining] = articles

  if (!featured) {
    return (
      <div className="rounded-2xl bg-panel p-8 text-center shadow-shell">
        <h2 className="font-bold">{hasPublishedArticles ? 'No matching articles' : 'No published articles yet'}</h2>
        {hasPublishedArticles && <p className="mt-1 text-muted">Try another search or reset the filters.</p>}
      </div>
    )
  }

  return (
    <>
      <ExploreArticleCard key={featured.id} article={featured} featured />
      {remaining.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {remaining.map((article) => <ExploreArticleCard key={article.id} article={article} />)}
        </div>
      )}
    </>
  )
}
