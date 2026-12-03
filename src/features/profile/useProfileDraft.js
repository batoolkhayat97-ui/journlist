import { useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

export default function useProfileDraft(schema, saved, onSave) {
  const [message, setMessage] = useState('')
  const { register, reset, watch, setValue, handleSubmit, formState: { errors } } = useForm({
    defaultValues: saved,
    resolver: zodResolver(schema),
    mode: 'onTouched',
    reValidateMode: 'onChange',
  })

  function field(name) {
    return {
      ...register(name, { onChange: () => setMessage('') }),
      error: errors[name]?.message,
    }
  }

  function save(values) {
    onSave(values)
    reset(values)
    setMessage('Changes saved for this session.')
  }

  function cancel() {
    reset(saved)
    setMessage('Changes discarded.')
  }

  return { field, watch, setValue, handleSubmit, save, cancel, message, setMessage }
}
