import Dialog from '../../components/ui/Dialog.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import JournalistForm from './JournalistForm.jsx'

export default function JournalistFormDrawer({ journalist, journalists, onClose, onSave }) {
  return (
    <Dialog drawer titleId="journalist-form-title" onClose={onClose}>
      <div className="flex min-h-full flex-col">
        <header className="flex items-start justify-between gap-3 bg-surface-low p-5 sm:p-6">
          <div>
            <h2 id="journalist-form-title" className="text-2xl font-bold">{journalist ? 'Edit Journalist' : 'Add Journalist'}</h2>
            <p className="mt-1 text-detail text-muted">
              {journalist ? 'Update this journalist’s directory details.' : 'This form adds a mock directory record. No real authentication account is created.'}
            </p>
          </div>
          <button type="button" aria-label="Close journalist form" onClick={onClose}
            className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-surface-mid">
            <Icon className="text-xl">close</Icon>
          </button>
        </header>
        <JournalistForm journalist={journalist} journalists={journalists} onClose={onClose} onSave={onSave} />
      </div>
    </Dialog>
  )
}
