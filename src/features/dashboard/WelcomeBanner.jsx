import { Link } from 'react-router-dom'
import { Button } from '../../components/ui/Button.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { writerTo } from './dashboardActions.js'

export default function WelcomeBanner({ name }) {
  const action = <><Icon className="text-lg">add</Icon> Create New Article</>

  return (
    <header className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-linear-to-br from-panel from-45% via-mint/35 to-lavender/35 p-6 shadow-card sm:p-10">
      <div className="min-w-0">
        <h1 className="text-3xl leading-tight font-bold tracking-tight wrap-anywhere sm:text-[44px]">Welcome, {name}!</h1>
        <p className="mt-2 text-muted">Your editorial workspace is ready. What would you like to work on today?</p>
      </div>
      {writerTo ? (
        <Link to={writerTo} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-detail font-semibold text-white hover:bg-primary-light">{action}</Link>
      ) : (
        <div>
          <Button variant="primary" disabled aria-describedby="dashboard-writer-availability">{action}</Button>
          <p id="dashboard-writer-availability" className="mt-1 text-label text-muted">Article writer unavailable</p>
        </div>
      )}
    </header>
  )
}
