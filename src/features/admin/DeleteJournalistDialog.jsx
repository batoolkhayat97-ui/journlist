import Dialog from '../../components/ui/Dialog.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'

export default function DeleteJournalistDialog({ journalist, onClose, onConfirm }) {
  return (
    <Dialog titleId="delete-journalist-title" onClose={onClose}>
      <div className="p-6 text-center">
        <span className="mx-auto mb-4 grid size-12 place-items-center rounded-xl bg-error/10 text-error"><Icon className="text-2xl">delete</Icon></span>
        <h2 id="delete-journalist-title" className="text-xl font-bold">Delete Journalist</h2>
        <p className="mt-2 text-detail text-muted">
          Remove <strong><bdi>{journalist.fullName}</bdi></strong> from the mock journalist directory?
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          <Button autoFocus onClick={onClose}>Cancel</Button>
          <Button variant="danger" className="bg-error/10 px-4" onClick={onConfirm}>Delete Journalist</Button>
        </div>
      </div>
    </Dialog>
  )
}
