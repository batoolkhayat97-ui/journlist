import { useState } from 'react'
import { Link } from 'react-router-dom'
import { articleEditorPath } from '../articles/editor/writerModel.js'
import { useSelector } from 'react-redux'
import { Button } from '../../components/ui/Button.jsx'
import { articleCategories } from '../articles/articleCategories.js'
import { selectArticlesByAuthor } from '../articles/articleSelectors.js'
import { getArticleCounts, getArticleEmptyMessage, getArticleResults, initialArticleView } from '../articles/articleWorkspace.js'
import ArticleDetailsLink from '../articles/ArticleDetailsLink.jsx'
import ArticlePreview from '../articles/ArticlePreview.jsx'
import ArticleStatusBadge from '../articles/ArticleStatusBadge.jsx'
import ArticleStatusTabs from '../articles/ArticleStatusTabs.jsx'
import DashboardSection from './DashboardSection.jsx'

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })

function DashboardArticleRow({ article, onView }) {
  return (
    <li className="grid gap-2 px-3 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
      <div className="min-w-0">
        <h3 className="leading-snug font-semibold wrap-anywhere">{article.title}</h3>
        <p className="mt-1 text-label text-muted">{articleCategories[article.category]?.label ?? 'Uncategorized'}</p>
        <p className="mt-1 text-label text-muted">Updated <time dateTime={article.updatedAt}>{dateFormat.format(new Date(article.updatedAt))}</time></p>
      </div>
      <div className="flex flex-wrap items-center gap-2 xl:flex-col xl:items-end">
        <ArticleStatusBadge status={article.status} />
        <div className="flex flex-wrap gap-1">
          {article.status === 'published'
            ? <ArticleDetailsLink articleId={article.id} className="rounded-xl bg-surface-high px-2 py-1 text-detail font-semibold hover:bg-surface-highest"
              aria-label={`View article: ${article.title}`}>View</ArticleDetailsLink>
            : <Button className="px-2! py-1!" aria-label={`View article: ${article.title}`} onClick={() => onView(article)}>View</Button>}
          <Link className="rounded-xl bg-surface-high px-2 py-1 text-detail font-semibold hover:bg-surface-highest" to={articleEditorPath(article.id)} aria-label={'Edit article: ' + article.title}>Edit Article</Link>
        </div>
      </div>
    </li>
  )
}

export default function DashboardArticles({ journalist }) {
  const articles = useSelector((state) => selectArticlesByAuthor(state, journalist.id))
  const [status, setStatus] = useState(initialArticleView.status)
  const [preview, setPreview] = useState(null)
  const counts = getArticleCounts(articles)
  const recent = getArticleResults(articles, { ...initialArticleView, status }).articles.slice(0, 5)

  return (
    <DashboardSection title="My Articles" to="/my-articles" linkLabel="View All Articles">
      <ArticleStatusTabs counts={counts} status={status} onChange={setStatus} />
      {recent.length ? (
        <div>
          <div aria-hidden="true" className="flex justify-between rounded-lg bg-surface-low px-3 py-2 text-caps font-bold tracking-wide uppercase">
            <span>Article Title</span><span>Status &amp; Actions</span>
          </div>
          <ul aria-label="Recent articles" className="divide-y divide-surface-mid">
            {recent.map((article) => <DashboardArticleRow key={article.id} article={article} onView={setPreview} />)}
          </ul>
        </div>
      ) : <p className="rounded-lg bg-surface-low px-3 py-8 text-center text-muted">{getArticleEmptyMessage(counts, status)}</p>}
      <ArticlePreview article={preview} author={journalist.fullName} onClose={() => setPreview(null)} />
    </DashboardSection>
  )
}
