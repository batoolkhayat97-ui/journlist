import { currentMockJournalistId } from '../journalists/mockJournalists.js'
import { useSelector } from 'react-redux'
import { selectPublicJournalistById } from '../journalists/journalistsSlice.js'
import { quickActions } from './dashboardActions.js'
import DashboardArticles from './DashboardArticles.jsx'
import DashboardTrendingNews from './DashboardTrendingNews.jsx'
import QuickActionCard from './QuickActionCard.jsx'
import WelcomeBanner from './WelcomeBanner.jsx'

export default function DashboardPage() {
  const journalist = useSelector((state) => selectPublicJournalistById(state, currentMockJournalistId))

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 py-8 sm:space-y-10 sm:py-10">
      <WelcomeBanner name={journalist.fullName} />
      <section aria-label="Quick actions" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {quickActions.map((action) => <QuickActionCard key={action.title} {...action} />)}
      </section>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <DashboardArticles journalist={journalist} />
        <DashboardTrendingNews />
      </div>
    </div>
  )
}
