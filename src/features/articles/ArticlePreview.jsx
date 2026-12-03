import { useEffect, useRef } from 'react'
import { Button } from '../../components/ui/Button.jsx'
import ArticlePreviewContent from './ArticlePreviewContent.jsx'
import { articleCategories } from './articleCategories.js'

export default function ArticlePreview({ article, author, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    if (article && !dialog.current.open) dialog.current.showModal()
  }, [article])

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="published-preview-title"
      className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl bg-panel p-6 text-ink shadow-lg backdrop:bg-ink/40 sm:p-8">
      {article && (
        <>
          <p className="mb-2 font-mono text-code text-primary uppercase">Demo article</p>
          <h3 id="published-preview-title" className="text-2xl font-bold">{article.title}</h3>
          <p className="mt-2 text-detail font-semibold text-secondary">{author} · {articleCategories[article.category]?.label ?? 'Uncategorized'}</p>
          <p className="mt-3 mb-6 text-muted">{article.summary}</p>
          <ArticlePreviewContent body={article.body} references={article.references} />
          <form method="dialog"><Button type="submit">Close</Button></form>
        </>
      )}
    </dialog>
  )
}
