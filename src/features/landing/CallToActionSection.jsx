import { Icon } from '../../components/ui/Icon.jsx'
import { GetStartedLink, LandingSecondaryLink } from './HeroSection.jsx'

export function CallToActionSection() {
  return (
    <section aria-labelledby="landing-cta-title" className="px-5 py-16 text-center md:px-12 lg:py-24">
      <span className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl bg-panel text-primary shadow-card"><Icon className="text-[30px]">newspaper</Icon></span>
      <h2 id="landing-cta-title" className="text-3xl font-bold tracking-tight md:text-[44px]/[52px]">Get Started with Journalist AI</h2>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <GetStartedLink />
        <LandingSecondaryLink to="/login" icon="login">Log In</LandingSecondaryLink>
      </div>
    </section>
  )
}
