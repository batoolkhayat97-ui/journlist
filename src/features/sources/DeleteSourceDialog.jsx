import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import Dialog from '../../components/ui/Dialog.jsx'

export default function DeleteDialog({ source, onClose, onConfirm }) {
  return (
    <Dialog titleId="delete-source-title" onClose={onClose}>
      <div className="p-6 text-center">
        <span className="mx-auto mb-4 grid size-12 place-items-center rounded-xl bg-error/10 text-error"><Icon className="text-2xl">delete</Icon></span>
        <h2 id="delete-source-title" className="text-xl font-bold">Remove Source</h2>
        <p className="mt-2 text-detail text-muted">Remove <strong><bdi>{source.name}</bdi></strong> (<bdi>{source.domain}</bdi>) from the directory?</p>
        <form method="dialog" className="mt-5 flex flex-wrap justify-center gap-2">
          <Button type="submit" autoFocus>Cancel</Button>
          <Button type="button" variant="danger" className="bg-error/10 px-4"
            onClick={(event) => {
              event.currentTarget.closest('dialog').close()
              onConfirm(source.id)
            }}>Remove Source</Button>
        </form>
      </div>
    </Dialog>
  )
}
