import { useDispatch, useSelector } from 'react-redux'
import { Icon } from '../components/ui/Icon.jsx'
import AccountSecurity from '../features/profile/AccountSecurity.jsx'
import ProfileInformation from '../features/profile/ProfileInformation.jsx'
import ProfessionalInformation from '../features/profile/ProfessionalInformation.jsx'
import { personalSaved, professionalSaved } from '../features/profile/profileSlice.js'
import { useDiscoveryPrefix } from '../routes/discoveryPaths.js'

export default function ProfilePage() {
  const isVisitor = Boolean(useDiscoveryPrefix())
  const { personal, professional } = useSelector((state) => state.profile)
  const dispatch = useDispatch()

  return (
    <div className="relative mx-auto max-w-5xl pb-20">
      <div aria-hidden="true" className="pointer-events-none absolute -top-12 left-1/4 h-72 w-96 rounded-full bg-linear-to-br from-primary/10 via-mint/20 to-transparent blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 right-12 h-64 w-80 rounded-full bg-linear-to-bl from-mint/30 via-lavender/20 to-transparent blur-3xl" />
      <div className="relative flex flex-col gap-3 pt-8 pb-10">
        <div className="flex items-center gap-2 text-caps font-bold tracking-wider uppercase">
          <span className="text-secondary">{isVisitor ? 'Visitor Account' : 'Editorial Account'}</span>
          <span className="font-mono font-normal text-muted" aria-hidden="true">/</span>
          <span className="text-primary">Settings</span>
        </div>
        <div className="flex flex-col gap-4 wide:flex-row wide:items-end wide:justify-between">
          <div>
            <h1 className="text-[32px] leading-10 font-bold tracking-tight sm:text-[44px] sm:leading-[52px]">Profile Settings</h1>
            <p className="mt-1 text-muted">Manage your personal and professional information.</p>
          </div>
          {!isVisitor && <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-mint/50 px-3 py-1.5 text-label font-semibold text-mint-ink shadow-xs">
            <span className="size-2 rounded-full bg-secondary motion-safe:animate-pulse" />
            Editorial Desk Active
          </span>}
        </div>
      </div>
      <div className="relative flex flex-col gap-10">
        <ProfileInformation isVisitor={isVisitor} saved={personal} onSave={(details) => dispatch(personalSaved(details))} />
        <ProfessionalInformation isVisitor={isVisitor} saved={professional} onSave={(details) => dispatch(professionalSaved(details))} />
        <AccountSecurity />
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-surface-low/60 p-5 text-detail text-muted">
          <div className="flex items-center gap-3">
            <Icon className="text-[22px] text-secondary">verified_user</Icon>
            <span>Profile edits are kept for this session. Password changes are simulated.</span>
          </div>
          <span className="font-mono text-code">DEMO MODE</span>
        </div>
      </div>
    </div>
  )
}
