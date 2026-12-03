import { Link } from 'react-router-dom'
import { Button } from '../../../components/ui/Button.jsx'
import { Icon } from '../../../components/ui/Icon.jsx'
import ArticleStatusBadge from '../ArticleStatusBadge.jsx'

export default function EditorHeader({ status, title, dirty, words, referenceCount, notice, onSave, onExport, onPublish }) {
  return (
    <header className="bg-panel/95 shadow-shell lg:backdrop-blur">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
        <div className="flex items-center gap-2 font-bold"><span className="rounded-lg bg-inverse-surface px-2 py-1 text-white"><Icon>edit_note</Icon></span> Journalist AI</div>
        <Link to="/my-articles" className="text-detail font-semibold text-primary hover:underline">Back to My Articles</Link>
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="hidden truncate font-semibold sm:block" dir="auto">{title || 'Untitled article'}</span>
          <ArticleStatusBadge status={status} />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="px-3! py-1.5!" onClick={onSave}>{status === 'published' ? 'Save Changes' : 'Save Draft'}</Button>
          <Button className="px-3! py-1.5!" onClick={onExport}>Export Article</Button>
          <Button variant="inverse" className="px-3! py-1.5! text-detail!" onClick={onPublish} disabled={status === 'published'}>Publish</Button>
        </div>
      </div>
      <div className="flex flex-wrap gap-x-4 gap-y-1 bg-surface-low px-4 py-2 font-mono text-code text-muted">
        <span>{words} words</span><span>{referenceCount} references</span>
        <span>{dirty ? 'Unsaved changes' : 'Current session only'}</span>
        <span>Changes are lost on reload.</span>
        {notice && <span role={notice.error ? 'alert' : 'status'} className={notice.error ? 'text-error' : 'text-secondary'}>{notice.message}</span>}
      </div>
    </header>
  )
}

