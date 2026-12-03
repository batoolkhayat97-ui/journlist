import { EditorContent, useEditorState } from '@tiptap/react'
import { FormInput } from '../../../components/ui/FormInput.jsx'
import { articleCategories } from '../articleCategories.js'
import FormattingToolbar from './FormattingToolbar.jsx'
import { articleBodyPlaceholder } from './writerModel.js'

export default function ArticleEditor({ editor, draft, change, children }) {
  const isEmpty = useEditorState({ editor, selector: ({ editor }) => editor?.isEmpty ?? true })

  return (
    <section aria-label="Article editor" className="min-w-0 space-y-3">
      {editor && <FormattingToolbar editor={editor} />}
      {children}
      <div className="space-y-5 rounded-xl bg-panel p-4 shadow-card sm:p-8 xl:p-10">
        <FormInput label="Article title" value={draft.title} placeholder="Untitled article" onChange={(event) => change('title', event.target.value)}
          inputClassName="px-0! text-3xl! leading-tight font-bold tracking-tight sm:text-4xl!" dir="auto" />
        <FormInput label="Summary" multiline rows={2} placeholder="Write an article summary" value={draft.summary}
          onChange={(event) => change('summary', event.target.value)} inputClassName="px-0! italic" dir="auto" />
        <label className="grid gap-1 text-label font-semibold">
          Category
          <select className="w-full rounded-lg bg-surface-low p-2 text-detail" value={draft.category} onChange={(event) => change('category', event.target.value)}>
            <option value="">Choose a category</option>
            {Object.entries(articleCategories).map(([value, { label }]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
        <div className="border-t border-surface-mid pt-4">
          <p id="article-body-label" className="mb-2 text-label font-semibold">Article body</p>
          <div className="relative rounded-lg bg-surface-low/50 focus-within:ring-2 focus-within:ring-primary/70">
            {isEmpty && <p aria-hidden="true" className="pointer-events-none absolute start-3 end-3 top-3 text-base leading-relaxed text-muted">{articleBodyPlaceholder}</p>}
            <EditorContent editor={editor} />
          </div>
        </div>
      </div>
    </section>
  )
}

