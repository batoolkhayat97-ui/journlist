import { minimumPasswordLength } from '../../utils/passwordValidation.js'
import { getPasswordStrength } from './passwordStrength.js'

const strengthLabels = ['Not entered', 'Weak', 'Fair', 'Good', 'Strong']
const strengthColors = ['bg-surface-high', 'bg-error', 'bg-primary-light', 'bg-secondary', 'bg-secondary']

export function PasswordStrengthMeter({ password, id }) {
  const strength = getPasswordStrength(password)

  return (
    <div id={id} className="mt-2 space-y-1">
      <div aria-hidden="true" className="grid grid-cols-4 gap-1.5">
        {strengthColors.slice(1).map((_, index) => (
          <span key={index} className={`h-1.5 rounded-full ${index < strength ? strengthColors[strength] : strengthColors[0]}`} />
        ))}
      </div>
      <div className="flex flex-wrap justify-between gap-x-2 font-mono text-[10px] text-muted">
        <span>{minimumPasswordLength}+ characters, letters, digits & symbols</span>
        <span aria-live="polite">Estimated strength: {strengthLabels[strength]}</span>
      </div>
    </div>
  )
}
