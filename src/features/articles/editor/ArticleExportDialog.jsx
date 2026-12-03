import Dialog from '../../../components/ui/Dialog.jsx'
import { Button } from '../../../components/ui/Button.jsx'
import { downloadArticle } from './articleExport.js'

export default function ArticleExportDialog({ article, onClose }) {
  return (
    <Dialog titleId="article-export-title" onClose={onClose}>
      <div className="space-y-3 p-5">
        <h2 id="article-export-title" className="text-xl font-bold">Export Article</h2>
        <p className="text-muted">Download a local copy of the article and its references.</p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => downloadArticle(article, 'txt')}>Plain Text</Button>
          <Button onClick={() => downloadArticle(article, 'md')}>Markdown</Button>
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </Dialog>
  )
}

