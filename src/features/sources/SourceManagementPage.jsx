import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import DeleteSourceDialog from './DeleteSourceDialog.jsx'
import SourceFormDrawer from './SourceFormDrawer.jsx'
import SourcePagination from './SourcePagination.jsx'
import SourceStats from './SourceStats.jsx'
import SourceTable from './SourceTable.jsx'
import SourceTabs from './SourceTabs.jsx'
import SourceToolbar from './SourceToolbar.jsx'
import { downloadSourceDirectory } from './sourceExport.js'
import { getSourcePage, selectSourceCounts, selectSourceRecords } from './sourceSelectors.js'
import { sourceAdded, sourceDeleted, sourceEdited } from './sourcesSlice.js'

const defaultFilters = { query: '', category: '', sort: 'recent' }

export default function SourceManagementPage() {
  const dispatch = useDispatch()
  const records = useSelector(selectSourceRecords)
  const counts = useSelector(selectSourceCounts)
  const [policy, setPolicy] = useState('trusted')
  const [filters, setFilters] = useState(defaultFilters)
  const [page, setPage] = useState(1)
  const [drawer, setDrawer] = useState(null)
  const [removing, setRemoving] = useState(null)
  const editedSource = drawer?.mode === 'edit' ? records.find(({ id }) => id === drawer.id) : null
  const { entries, total, currentPage, pageCount, first, last } = getSourcePage(records, { ...filters, policy, page })
  const emptyList = counts[policy] === 0

  if (page !== currentPage) setPage(currentPage)

  function resetFilters() {
    setFilters(defaultFilters)
    setPage(1)
  }

  function changePolicy(value) {
    if (value === policy) return
    setPolicy(value)
    resetFilters()
  }

  function changeFilter(field, value) {
    setFilters((current) => ({ ...current, [field]: value }))
    setPage(1)
  }

  function addSource() {
    setDrawer({ mode: 'add' })
  }

  function saveSource(source) {
    if (drawer?.mode === 'edit') {
      if (editedSource) dispatch(sourceEdited({ id: editedSource.id, source }))
      return
    }

    if (drawer?.mode !== 'add') return
    dispatch(sourceAdded(source))
    setPolicy(source.policy)
    resetFilters()
  }

  return (
    <div className="mx-auto flex max-w-[1280px] flex-col gap-8 py-8 sm:gap-10 sm:py-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-lg">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-mint px-2.5 py-0.5 text-caps font-semibold tracking-wider text-mint-ink uppercase">Editorial governance</span>
            <span className="font-mono text-code text-muted">Newsroom Reference Repository</span>
          </div>
          <h1 className="text-[32px] leading-tight font-bold tracking-tight sm:text-[44px]">Source Management</h1>
          <p className="mt-1 text-muted">Manage the domains your newsroom trusts or restricts for editorial research.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button className="bg-panel! shadow-xs" onClick={() => downloadSourceDirectory(records)}><Icon className="text-lg">ios_share</Icon> Export Directory</Button>
          <Button variant="primary" onClick={addSource}><Icon className="text-lg">add</Icon> Add New Source</Button>
        </div>
      </header>

      <SourceStats counts={counts} />

      <section aria-label="Source directory" className="min-w-0 overflow-hidden rounded-xl bg-panel shadow-xs">
        <SourceTabs policy={policy} counts={counts} onChange={changePolicy} />
        <div id="sources-panel" role="tabpanel" aria-labelledby={`sources-tab-${policy}`} tabIndex={0}>
          {!emptyList && (
            <>
              <SourceToolbar filters={filters} onChange={changeFilter} />
              <div role="status" className="flex flex-wrap items-center justify-between gap-2 border-t border-surface-mid bg-surface-low/60 px-4 py-2 font-mono text-code text-muted sm:px-6">
                <span>Showing {total ? `${first}–${last}` : '0'} of {total} {policy} sources</span>
                <span className="flex items-center gap-1.5"><span className={`size-1.5 rounded-full ${policy === 'trusted' ? 'bg-secondary' : 'bg-error'}`} />{policy === 'trusted' ? 'Mock grounding policy' : 'Mock blocklist policy'}</span>
              </div>
            </>
          )}
          {total > 0 ? (
            <>
              <SourceTable entries={entries} policy={policy} onEdit={({ id }) => setDrawer({ mode: 'edit', id })} onRemove={setRemoving} />
              <SourcePagination page={currentPage} pageCount={pageCount} onChange={setPage} />
            </>
          ) : (
            <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-10 text-center">
              <span className="mb-4 grid size-16 place-items-center rounded-2xl bg-surface-mid text-muted"><Icon className="text-4xl">{emptyList ? 'bookmark_border' : 'search_off'}</Icon></span>
              <h2 className="text-xl font-semibold">{emptyList ? `No ${policy} sources added yet.` : 'No sources match your filters.'}</h2>
              <p className="mt-1 text-detail text-muted">{emptyList ? 'Add a domain to start building this editorial list.' : 'Try a different search term or category.'}</p>
              <Button className="mt-5" variant={emptyList ? 'primary' : 'secondary'} onClick={emptyList ? addSource : resetFilters}>
                {emptyList && <Icon className="text-lg">add</Icon>}{emptyList ? 'Add Your First Source' : 'Clear Filters'}
              </Button>
            </div>
          )}
        </div>
      </section>

      {(drawer?.mode === 'add' || editedSource) && (
        <SourceFormDrawer key={editedSource?.id ?? 'new'}
          source={editedSource} policy={policy} records={records} onClose={() => setDrawer(null)} onSave={saveSource} />
      )}
      {removing && <DeleteSourceDialog source={removing} onClose={() => setRemoving(null)} onConfirm={(id) => dispatch(sourceDeleted(id))} />}
    </div>
  )
}
