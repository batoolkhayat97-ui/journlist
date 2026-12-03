import { FormInput } from '../../components/ui/FormInput.jsx'
import SectionCard from '../../components/ui/SectionCard.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { FormActions } from './FormActions.jsx'
import { formGrid, fullWidth } from './formLayout.js'
import useProfileDraft from './useProfileDraft.js'
import { mockProfile } from './mockProfile.js'
import { professionalProfileSchema } from './profileSchemas.js'

export default function ProfessionalInformation({ saved, onSave, isVisitor }) {
  const { watch, field, handleSubmit, save, cancel, message } = useProfileDraft(professionalProfileSchema, saved, onSave)
  const organization = watch('organization')
  const showWireBadge = !isVisitor && organization === mockProfile.professional.organization

  return (
    <SectionCard title="Professional Information" icon="newspaper" tone="green"
      description={isVisitor ? 'Your professional role, organization, and website.' : 'Your editorial role, affiliated newsroom or bureau, and external author portfolio.'}>
      <form className={formGrid} onSubmit={handleSubmit(save)} noValidate>
        <FormInput label="Professional Title / Role" autoComplete="organization-title" required {...field('title')} />
        <FormInput
          label="Organization / Publisher"
          autoComplete="organization"
          required
          inputClassName={showWireBadge ? 'max-wide:pe-4 wide:pe-28' : ''}
          suffix={showWireBadge && <span className="pointer-events-none hidden rounded bg-mint px-2 py-0.5 font-mono text-code font-medium text-mint-ink wide:inline">Global Wire</span>}
          {...field('organization')}
        />
        <FormInput
          label="Website URL"
          labelAside={<span className="text-caps font-semibold tracking-wider text-muted uppercase">Optional</span>}
          type="url"
          autoComplete="url"
          className={fullWidth}
          inputClassName="py-[15px] pl-11 font-mono text-code"
          prefix={<Icon className="text-[20px] text-muted">link</Icon>}
          {...field('website')}
        />
        <FormActions onCancel={cancel} message={message} />
      </form>
    </SectionCard>
  )
}
