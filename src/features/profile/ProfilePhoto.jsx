import { useEffect, useId, useRef } from 'react'
import { Avatar } from '../../components/ui/Avatar.jsx'
import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { photoTypes, profilePhotoSchema } from './profileSchemas.js'

export default function ProfilePhoto({ name, photo, buttonRef, error, onError, onChange, onReadingChange }) {
  const id = useId()
  const picker = useRef(null)
  const pendingPhoto = useRef(null)

  useEffect(() => () => {
    if (pendingPhoto.current) URL.revokeObjectURL(pendingPhoto.current)
    pendingPhoto.current = null
  }, [])

  function discardPendingPhoto() {
    if (pendingPhoto.current) URL.revokeObjectURL(pendingPhoto.current)
    pendingPhoto.current = null
    onReadingChange(false)
  }

  async function selectPhoto(event) {
    const file = event.target.files[0]
    event.target.value = ''
    if (!file) return

    discardPendingPhoto()
    const result = profilePhotoSchema.safeParse(file)
    if (!result.success) {
      onError(result.error.issues[0].message)
      return
    }

    const url = URL.createObjectURL(result.data)
    pendingPhoto.current = url
    onError('')
    onReadingChange(true)

    const image = new Image()
    image.src = url
    try {
      await image.decode()
    } catch {
      if (pendingPhoto.current === url) {
        discardPendingPhoto()
        onError('Could not open this image. Choose another file.')
      }
      return
    }

    if (pendingPhoto.current !== url) return
    // The form now owns this URL until it is discarded or saved.
    pendingPhoto.current = null
    onChange(url)
    onReadingChange(false)
  }

  function removePhoto() {
    discardPendingPhoto()
    onError('')
    onChange(null)
  }

  return (
    <div className="flex flex-col gap-6 rounded-xl bg-surface-low/70 p-4 sm:flex-row sm:items-center sm:p-6">
      <Avatar name={name} photo={photo} />
      <div className="flex min-w-0 flex-col gap-2">
        <input ref={picker} type="file" accept={photoTypes.join(',')} onChange={selectPhoto} hidden />
        <div className="flex flex-wrap items-center gap-3">
          <Button
            ref={buttonRef}
            variant="photo"
            className="aria-invalid:ring-1 aria-invalid:ring-error"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-formats ${id}-error` : `${id}-formats`}
            onClick={() => picker.current.click()}
          >
            <Icon className="text-[16px]">cloud_upload</Icon>Change Photo
          </Button>
          <Button variant="danger" onClick={removePhoto}>Remove</Button>
        </div>
        <p id={`${id}-formats`} className="font-mono text-code text-muted">JPG, PNG or WebP. Max 5 MB.</p>
        {error && <p id={`${id}-error`} role="alert" className="text-detail text-error">{error}</p>}
      </div>
    </div>
  )
}
