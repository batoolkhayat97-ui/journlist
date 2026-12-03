import { useReducer, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import ArticleExportDialog from './editor/ArticleExportDialog.jsx'
import { articleDraft, validateArticle, writerPath } from './editor/writerModel.js'
import { Icon } from '../../components/ui/Icon.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import { selectPublicJournalistById } from '../journalists/journalistsSlice.js'
import { currentMockJournalistId } from '../journalists/mockJournalists.js'
import ArticleFilterToolbar from './ArticleFilterToolbar.jsx'
import ArticleOverview from './ArticleOverview.jsx'
import ArticlePreview from './ArticlePreview.jsx'
import ArticleStatusTabs from './ArticleStatusTabs.jsx'
import ArticlesTable from './ArticlesTable.jsx'
import PublishArticleDialog from './PublishArticleDialog.jsx'
import { mockArticlePublished } from './articlesSlice.js'
import { selectArticlesByAuthor } from './articleSelectors.js'
import { articleViewReducer, getArticleCounts, getArticleEmptyMessage, getArticleResults, initialArticleView } from './articleWorkspace.js'

export default function MyArticlesPage() {
  const journalist = useSelector((state) => selectPublicJournalistById(state, currentMockJournalistId))
  const articles = useSelector((state) => selectArticlesByAuthor(state, currentMockJournalistId))
  const dispatch = useDispatch()
  const [view, updateView] = useReducer(articleViewReducer, initialArticleView)
  const [preview, setPreview] = useState(null)
  const [exportArticle, setExportArticle] = useState(null)
  const [publication, setPublication] = useState(null)
  const counts = getArticleCounts(articles)
  const results = getArticleResults(articles, view)

  function updateFilter(field, value) {
    updateView({ type: 'filter', field, value })
  }

  function publish(id) {
    if (publication?.id === id && !validateArticle(articleDraft(publication), true)) dispatch(mockArticlePublished(id))
    setPublication(null)
  }

  return (
    <div className="space-y-10 py-8 pb-16">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 font-mono text-code text-muted"><span className="uppercase">Editorial Desk</span> <span aria-hidden="true">/</span> <span className="text-primary">Articles Workspace</span></p>
          <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-[44px]">My Articles</h1>
          <p className="mt-1 text-muted">Manage your drafts and published articles in one workspace.</p>
        </div>
        <Link to={writerPath} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-detail font-semibold text-white shadow-action hover:bg-primary-light">
          <Icon className="text-lg">add_circle</Icon> Create New Article
        </Link>
      </header>

      <ArticleOverview counts={counts} />

      <section aria-label="Filter articles" className="space-y-4">
        <ArticleStatusTabs counts={counts} status={view.status} onChange={(value) => updateFilter('status', value)} />
        <ArticleFilterToolbar view={view} onChange={updateFilter} onReset={() => updateView({ type: 'reset' })} />
      </section>

      <section aria-label="Article results" className="rounded-2xl bg-panel shadow-card [&>div>div:first-child]:rounded-t-2xl">
        <ArticlesTable articles={results.articles} emptyMessage={getArticleEmptyMessage(counts, view.status)}
          onView={setPreview} onPublish={setPublication} onExport={setExportArticle} />
        <Pagination label="Article pagination" page={results.page} pageCount={results.pageCount}
          onChange={(page) => updateView({ type: 'page', page })}
          summary={results.total ? `Showing ${results.first}–${results.last} of ${results.total} articles` : 'Showing 0 of 0 articles'}
          numbered />
      </section>

      <ArticlePreview article={preview} author={journalist.fullName} onClose={() => setPreview(null)} />
      {exportArticle && <ArticleExportDialog article={exportArticle} onClose={() => setExportArticle(null)} />}
      {publication && <PublishArticleDialog article={publication} onClose={() => setPublication(null)} onConfirm={publish} />}
    </div>
  )
}
