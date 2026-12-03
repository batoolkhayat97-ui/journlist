import { Link } from 'react-router-dom'
import { Avatar } from '../../components/ui/Avatar.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'

const columns = ['Journalist', 'Professional details', 'Published articles', 'Actions']
const cell = 'min-w-0 px-4 py-2 align-top sm:py-4'

export default function JournalistManagementTable({ journalists, articleCounts, deletionBlocks, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table role="table" aria-label="Journalists" className="block w-full text-start text-detail sm:table">
        <thead role="rowgroup" className="sr-only bg-surface-low text-muted sm:not-sr-only sm:table-header-group">
          <tr role="row">
            {columns.map((column) => <th role="columnheader" key={column} scope="col" className="px-4 py-3 text-start font-semibold">{column}</th>)}
          </tr>
        </thead>
        <tbody role="rowgroup" className="block divide-y divide-surface-mid sm:table-row-group">
          {journalists.map((journalist) => {
            const { id, fullName, email, photo, title, organization } = journalist
            const deletionBlock = deletionBlocks[id]

            return (
              <tr role="row" key={id} className="block py-2 sm:table-row">
                <th role="rowheader" scope="row" className={`block text-start font-normal sm:table-cell ${cell}`}>
                  <div className="flex items-center gap-3">
                    <Avatar name={fullName} photo={photo} compact showInitials />
                    <div className="min-w-0 [overflow-wrap:anywhere]">
                      <p className="font-bold"><bdi>{fullName}</bdi></p>
                      {email && <p className="text-muted"><bdi>{email}</bdi></p>}
                    </div>
                  </div>
                </th>
                <td role="cell" className={`block [overflow-wrap:anywhere] sm:table-cell ${cell}`}>
                  <p className="font-medium"><bdi>{title}</bdi></p>
                  {organization && <p className="text-muted"><bdi>{organization}</bdi></p>}
                </td>
                <td role="cell" className={`block whitespace-nowrap sm:table-cell ${cell}`}>
                  <span className="font-semibold tabular-nums">{articleCounts.get(id) ?? 0}</span>
                  <span className="ms-1 text-muted sm:hidden">published articles</span>
                </td>
                <td role="cell" className={`block sm:table-cell ${cell}`}>
                  <div className="flex flex-wrap items-center gap-1">
                    <Link to={`/journalists/${id}`} aria-label={`View profile of ${fullName}`}
                      className="rounded-lg px-2 py-2 font-semibold whitespace-nowrap text-primary hover:bg-lavender/30">View Profile</Link>
                    <Button className="px-2! py-2!" aria-label={`Edit ${fullName}`} onClick={() => onEdit(id)}>Edit</Button>
                    <Button variant="danger" className="px-2!" aria-label={`Delete ${fullName}`} disabled={Boolean(deletionBlock)}
                      aria-describedby={deletionBlock ? `delete-block-${id}` : undefined} onClick={() => onDelete(id)}>Delete</Button>
                  </div>
                  {deletionBlock && <p id={`delete-block-${id}`} className="mt-1 max-w-xs text-label text-muted">{deletionBlock}</p>}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
