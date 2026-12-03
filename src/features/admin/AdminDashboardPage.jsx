import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from '../../components/ui/Button.jsx'
import { FormInput } from '../../components/ui/FormInput.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import Pagination from '../../components/ui/Pagination.jsx'
import { selectPublishedArticles, selectPublishedArticleCounts } from '../articles/articleSelectors.js'
import { deleteMockJournalist, saveMockJournalist, selectJournalistDeletionBlocks, selectJournalists } from '../journalists/journalistsSlice.js'
import AdminOverview from './AdminOverview.jsx'
import DeleteJournalistDialog from './DeleteJournalistDialog.jsx'
import JournalistFormDrawer from './JournalistFormDrawer.jsx'
import JournalistManagementTable from './JournalistManagementTable.jsx'
import { getJournalistResults } from './journalistResults.js'

const pageSize = 8

export default function AdminDashboardPage() {
  const dispatch = useDispatch()
  const journalists = useSelector(selectJournalists)
  const articles = useSelector(selectPublishedArticles)
  const articleCounts = useSelector(selectPublishedArticleCounts)
  const deletionBlocks = useSelector(selectJournalistDeletionBlocks)
  const [query, setQuery] = useState('')
  const [requestedPage, setPage] = useState(1)
  const [dialog, setDialog] = useState(null)
  const [notice, setNotice] = useState(null)
  const { page, pageCount, total, rows } = getJournalistResults(journalists, query, requestedPage, pageSize)
  const selected = journalists.find(({ id }) => id === dialog?.id)

  function openDialog(mode, id) {
    setNotice(null)
    setDialog({ mode, id })
  }

  function closeDialog() {
    setDialog(null)
  }

  function save(fields) {
    const result = dispatch(saveMockJournalist(dialog.id, fields))
    if (result.success) {
      setNotice({ message: selected ? 'Journalist updated.' : 'Journalist added.' })
      if (!selected) {
        setQuery('')
        setPage(Math.ceil((journalists.length + 1) / pageSize))
      }
    }
    return result
  }

  function remove() {
    const { error } = dispatch(deleteMockJournalist(dialog.id))
    setNotice(error ? { error } : { message: 'Journalist deleted.' })
    if (!error) setPage(Math.min(page, Math.max(1, Math.ceil((total - 1) / pageSize))))
    closeDialog()
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 py-6 sm:space-y-8 sm:py-9">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Admin Dashboard</h1>
        <p className="text-muted">Manage the mock journalist directory and see how many articles are published across the platform.</p>
      </header>
      <AdminOverview journalistCount={journalists.length} articleCount={articles.length} />
      {notice && (
        <p role={notice.error ? 'alert' : 'status'}
          className={`flex items-center gap-2 rounded-xl px-4 py-3 text-detail font-medium ${notice.error ? 'bg-error/10 text-error' : 'bg-mint text-mint-ink'}`}>
          <Icon className="text-xl">{notice.error ? 'error' : 'check_circle'}</Icon>{notice.error ?? notice.message}
        </p>
      )}
      <section aria-labelledby="manage-journalists" className="rounded-2xl bg-panel shadow-card">
        <div className="grid gap-4 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="manage-journalists" className="text-xl font-bold">Manage Journalists</h2>
            <Button variant="primary" onClick={() => openDialog('create')}>
              <Icon className="text-xl">person_add</Icon>Add Journalist
            </Button>
          </div>
          <FormInput label="Search journalists" type="search" dir="auto" value={query} className="max-w-lg"
            placeholder="Name, email, title, or organization" inputClassName="bg-surface-low!"
            prefix={<Icon className="text-xl">search</Icon>}
            onChange={(event) => {
              setQuery(event.target.value)
              setPage(1)
            }} />
        </div>
        {rows.length ? (
          <JournalistManagementTable journalists={rows} articleCounts={articleCounts} deletionBlocks={deletionBlocks}
            onEdit={(id) => openDialog('edit', id)} onDelete={(id) => openDialog('delete', id)} />
        ) : (
          <div className="border-t border-surface-mid px-4 py-10 text-center">
            <Icon className="text-3xl text-muted">person_search</Icon>
            <h3 className="mt-2 font-bold">{journalists.length ? 'No matching journalists' : 'No journalists yet'}</h3>
            <p className="mt-1 text-detail text-muted">{journalists.length ? 'Try another search.' : 'Use Add Journalist to create the first record.'}</p>
          </div>
        )}
        <Pagination label="Journalist pages" page={page} pageCount={pageCount} onChange={setPage}
          summary={`${total} of ${journalists.length} journalists · Page ${page} of ${pageCount}`} />
      </section>
      {(dialog?.mode === 'create' || (dialog?.mode === 'edit' && selected)) && (
        <JournalistFormDrawer key={dialog.id ?? 'create'} journalist={selected} journalists={journalists} onClose={closeDialog} onSave={save} />
      )}
      {dialog?.mode === 'delete' && selected && (
        <DeleteJournalistDialog journalist={selected} onClose={closeDialog} onConfirm={remove} />
      )}
    </div>
  )
}
