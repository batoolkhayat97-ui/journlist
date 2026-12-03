import { useId } from 'react'
import { Button } from '../../components/ui/Button.jsx'
import Dialog from '../../components/ui/Dialog.jsx'
import { NewsMetadata } from './NewsCardParts.jsx'

export default function ArticleDetails({ article, onClose, onFactCheck }) {
  const titleId = useId()

  return (
    <Dialog titleId={titleId} onClose={onClose} lockScroll>
      <div className="p-6 wrap-anywhere sm:p-8">
        <p className="mb-2 font-mono text-code text-primary uppercase">Demo article</p>
        <h2 id={titleId} className="mb-3 text-2xl leading-tight font-bold">{article.headline}</h2>
        <NewsMetadata article={article} />
        <p className="mb-3 text-label font-semibold text-secondary">{article.categoryLabel}</p>
        <p className="mb-6 text-muted">{article.summary}</p>
        <form method="dialog" className="flex flex-wrap gap-2">
          <Button type="submit">Close</Button>
          <Button variant="primary" onClick={() => onFactCheck(article.id)}>Fact-Check</Button>
        </form>
      </div>
    </Dialog>
  )
}
