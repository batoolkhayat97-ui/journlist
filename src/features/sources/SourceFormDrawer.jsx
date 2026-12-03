import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Button } from '../../components/ui/Button.jsx'
import { FormInput } from '../../components/ui/FormInput.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import Dialog from '../../components/ui/Dialog.jsx'
import { categoryLabels, policyLabels } from './sourceOptions.js'
import { createSourceFormSchema } from './sourceSchema.js'

export default function SourceFormDrawer({ source, policy, records, onClose, onSave }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(createSourceFormSchema(records, source?.id)),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      name: source?.name ?? '',
      website: source?.website ?? '',
      policy: source?.policy ?? policy,
      category: source?.category ?? (policy === 'trusted' ? 'wire' : 'other'),
      notes: source?.notes ?? '',
    },
  })

  function save(values, event) {
    event.target.closest('dialog').close()
    onSave(values)
  }

  return (
    <Dialog drawer titleId="source-form-title" onClose={onClose}>
      <form noValidate onSubmit={handleSubmit(save)} className="flex min-h-full flex-col">
        <header className="flex items-start justify-between gap-3 bg-surface-low p-5 sm:p-6">
          <div>
            <p className="font-mono text-code text-primary uppercase">Editorial governance</p>
            <h2 id="source-form-title" className="text-2xl font-semibold">{source ? 'Edit Source' : 'Add New Source'}</h2>
            <p className="mt-1 text-detail text-muted">Set the source’s classification and editorial details.</p>
          </div>
          <button type="button" aria-label="Close source form" className="grid size-9 shrink-0 place-items-center rounded-lg hover:bg-surface-mid"
            onClick={(event) => event.currentTarget.closest('dialog').close()}><Icon className="text-xl">close</Icon></button>
        </header>
        <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
          <fieldset aria-describedby={errors.policy ? 'source-policy-error' : undefined}>
            <legend className="mb-2 text-label font-semibold">Policy type</legend>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(policyLabels).map(([value, label]) => (
                <label key={value} className="grid cursor-pointer gap-1 rounded-xl border border-surface-mid bg-surface-low p-3 has-checked:border-primary has-checked:bg-lavender/30">
                  <span className="flex items-center gap-2 text-detail font-semibold">
                    <input type="radio" value={value} {...register('policy')} aria-invalid={Boolean(errors.policy)} className="accent-primary" />
                    {label}
                  </span>
                  <span className="text-label text-muted">{value === 'trusted' ? 'Preferred source' : 'Restricted source'}</span>
                </label>
              ))}
            </div>
            {errors.policy && <p id="source-policy-error" role="alert" className="mt-1 text-detail text-error">{errors.policy.message}</p>}
          </fieldset>
          <FormInput label="Source name" placeholder="e.g. Financial Times" dir="auto" required {...register('name')} error={errors.name?.message} inputClassName="bg-surface-low!" />
          <FormInput label="Website / domain" placeholder="https://ft.com" dir="ltr" required {...register('website')}
            error={errors.website?.message} inputClassName="bg-surface-low! font-mono" />
          <label className="grid gap-2 text-label font-semibold">
            Category
            <select {...register('category')} aria-invalid={Boolean(errors.category)} aria-describedby={errors.category ? 'source-category-error' : undefined}
              className="w-full rounded-xl bg-surface-low px-4 py-3 text-body font-normal">
              {Object.entries(categoryLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
            </select>
            {errors.category && <span id="source-category-error" role="alert" className="text-detail text-error">{errors.category.message}</span>}
          </label>
          <FormInput label="Editorial notes (optional)" multiline rows={4} dir="auto" {...register('notes')}
            inputClassName="bg-surface-low!" hint="Up to 500 characters" error={errors.notes?.message} />
        </div>
        <footer className="flex flex-wrap justify-end gap-2 border-t border-surface-mid p-5 sm:p-6">
          <Button onClick={(event) => event.currentTarget.closest('dialog').close()}>Cancel</Button>
          <Button type="submit" variant="primary">{source ? 'Save Changes' : 'Add Source'}</Button>
        </footer>
      </form>
    </Dialog>
  )
}
