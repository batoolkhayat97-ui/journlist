import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useLocation, useParams } from 'react-router-dom'
import { Icon } from '../../components/ui/Icon.jsx'
import { journalistPath, useDiscoveryPrefix } from '../../routes/discoveryPaths.js'
import { selectPublicJournalistById } from '../journalists/journalistsSlice.js'
import ArticleAuthorCard from './ArticleAuthorCard.jsx'
import ArticleContentRenderer from './ArticleContentRenderer.jsx'
import ArticleDetailsHeader from './ArticleDetailsHeader.jsx'
import ArticleReferences from './ArticleReferences.jsx'
import { articleBackPath, referenceAnchor } from './articleDetailsRoute.js'
import { selectPublishedArticles } from './articleSelectors.js'

function ArticleCover({ src, alt }) {
  const [failed, setFailed] = useState(false)
  return failed ? null : (
    <img src={src} alt={alt ?? ''} onError={() => setFailed(true)}
      className="max-h-112 w-full rounded-xl object-cover" />
  )
}

export default function ArticleDetailsPage() {
  const { articleId } = useParams()
  const { hash, state } = useLocation()
  const prefix = useDiscoveryPrefix()
  const publishedArticles = useSelector(selectPublishedArticles)
  const article = publishedArticles.find(({ id }) => id === articleId)
  const journalist = useSelector((state) => selectPublicJournalistById(state, article?.authorId))
  const journalistTo = journalist && prefix + journalistPath(journalist.id)

  useEffect(() => {
    const reference = article?.references?.find(({ id }) =>
      hash === '#' + encodeURIComponent(referenceAnchor(id)),
    )
    if (!reference) return

    const target = document.getElementById(referenceAnchor(reference.id))
    target?.focus({ preventScroll: true })
    target?.scrollIntoView?.()
  }, [article, hash])

  return (
    <div className="mx-auto max-w-3xl py-6 sm:py-10">
      <Link to={articleBackPath(state?.articleOrigin, prefix)}
        className="mb-5 inline-flex items-center gap-2 text-detail font-semibold text-primary hover:underline">
        <Icon className="text-base rtl:rotate-180">arrow_back</Icon> Back
      </Link>
      {article ? (
        <article className="space-y-7 rounded-2xl bg-panel p-5 shadow-shell sm:space-y-9 sm:p-10">
          <ArticleDetailsHeader key={article.id} article={article} journalist={journalist} journalistPath={journalistTo} />
          {article.image && <ArticleCover key={article.image} src={article.image} alt={article.imageAlt} />}
          <ArticleContentRenderer body={article.body} references={article.references} linkCitations
            fallback={<p className="text-muted">Full article content is unavailable.</p>} />
          <ArticleReferences references={article.references} />
          <ArticleAuthorCard journalist={journalist} journalistPath={journalistTo} />
        </article>
      ) : (
        <section className="rounded-2xl bg-panel p-6 shadow-shell sm:p-10">
          <h1 className="text-2xl font-bold">Article unavailable</h1>
          <p className="mt-2 text-muted">This article could not be found among published articles.</p>
        </section>
      )}
    </div>
  )
}
