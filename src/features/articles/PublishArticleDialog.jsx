import Dialog from '../../components/ui/Dialog.jsx'
import { Button } from '../../components/ui/Button.jsx'

export default function PublishArticleDialog({ article, onClose, onConfirm }) {
  return (
    <Dialog titleId="publish-article-title" onClose={onClose}>
      <div className="p-6">
        <h2 id="publish-article-title" className="text-xl font-bold">Publish Article</h2>
        <p className="mt-2 text-muted">
          Publish <strong><bdi>{article.title}</bdi></strong> in this demo? Simulated publishing updates this workspace and Journalist Profile for the current session only.
        </p>
        <form method="dialog" className="mt-5 flex flex-wrap justify-end gap-2">
          <Button type="submit" autoFocus>Cancel</Button>
          <Button variant="primary" onClick={() => onConfirm(article.id)}>Simulate Publishing</Button>
        </form>
      </div>
    </Dialog>
  )
}
