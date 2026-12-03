import { useEffect, useRef, useState } from 'react'
import { FormInput } from '../../components/ui/FormInput.jsx'
import SectionCard from '../../components/ui/SectionCard.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { FormActions } from './FormActions.jsx'
import { formGrid, fullWidth } from './formLayout.js'
import ProfilePhoto from './ProfilePhoto.jsx'
import { bioLimit, personalProfileSchema } from './profileSchemas.js'
import useProfileDraft from './useProfileDraft.js'

export default function ProfileInformation({ saved, onSave, isVisitor }) {
  const { watch, field, setValue, handleSubmit, save, cancel, message, setMessage } = useProfileDraft(personalProfileSchema, saved, onSave)
  const [fullName, bio, photo] = watch(['fullName', 'bio', 'photo'])
  const photoButton = useRef(null)
  const draftPhoto = useRef(null)
  const [photoReset, setPhotoReset] = useState(0)
  const [photoError, setPhotoError] = useState('')
  const [reading, setReading] = useState(false)

  useEffect(() => () => {
    if (draftPhoto.current) URL.revokeObjectURL(draftPhoto.current)
    draftPhoto.current = null
  }, [])

  function cancelChanges() {
    if (draftPhoto.current) URL.revokeObjectURL(draftPhoto.current)
    draftPhoto.current = null
    setPhotoReset((current) => current + 1)
    setPhotoError('')
    setReading(false)
    cancel()
  }

  function updatePhoto(nextPhoto) {
    if (draftPhoto.current) URL.revokeObjectURL(draftPhoto.current)
    draftPhoto.current = nextPhoto
    setValue('photo', nextPhoto)
    setMessage('')
  }

  function submit(event) {
    if (reading) {
      event.preventDefault()
      return
    }

    return handleSubmit((values) => {
      if (photoError) {
        photoButton.current?.focus()
        return
      }
      save(values)
      // The store now owns the saved URL, including across route changes.
      draftPhoto.current = null
    })(event)
  }

  return (
    <SectionCard title="Profile Information" icon="badge"
      description={isVisitor ? 'Update your profile photo and personal details.' : 'Update your public journalist profile photo and personal details.'}>
      <ProfilePhoto
        key={photoReset}
        name={fullName}
        photo={photo}
        buttonRef={photoButton}
        error={photoError}
        onError={setPhotoError}
        onChange={updatePhoto}
        onReadingChange={setReading}
      />
      <form className={formGrid} onSubmit={submit} noValidate>
        <FormInput label="Full Name" autoComplete="name" required {...field('fullName')} />
        <FormInput
          label="Username"
          autoComplete="username"
          required
          prefix={<span className="font-mono text-code font-bold text-primary">@</span>}
          inputClassName="pl-9"
          {...field('username')}
        />
        <FormInput
          label="Email Address"
          type="email"
          autoComplete="email"
          required
          className={fullWidth}
          inputClassName="pl-11"
          prefix={<Icon className="text-[20px] text-muted">mail</Icon>}
          {...field('email')}
        />
        <FormInput
          label="Short Bio"
          labelAside={<span className="font-mono text-code text-muted">{bio?.trim().length ?? 0} / {bioLimit} chars</span>}
          className={fullWidth}
          inputClassName="resize-y p-4"
          multiline
          rows={3}
          {...field('bio')}
        />
        <FormActions onCancel={cancelChanges} message={reading ? 'Reading photo…' : message} disabled={reading} />
      </form>
    </SectionCard>
  )
}
