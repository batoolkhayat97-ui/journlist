import { Link } from 'react-router-dom'
import { Icon } from '../ui/Icon.jsx'

const footerGroups = [
  { title: 'Editorial Suite', items: [['Features', '/#features'], ['How It Works', '/#how-it-works'], ['Fact-Checking', '/#fact-checking'], ['Trusted Sources', '/#trusted-sources']] },
  { title: 'Platform & Legal', items: [['Article Editor', '/#article-editor'], ['Citation Tools', '/#citation-tools'], ['About Us', '/#about-us'], ['Privacy'], ['Terms']] },
]

export function PublicFooter() {
  return (
    <footer className="bg-surface-low">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 md:px-12">
        <div className="grid gap-6 pb-10 md:grid-cols-[5fr_4fr_3fr]">
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3 text-xl font-semibold tracking-tight">
              <span className="grid size-9 place-items-center rounded-lg bg-panel text-primary shadow-xs"><Icon className="text-xl">edit_note</Icon></span>
              <span>Journalist <span className="text-primary">AI</span></span>
            </Link>
            <p className="max-w-sm text-muted">An editorial workspace for journalists and newsrooms, designed around human editorial judgment.</p>
            <span className="inline-flex items-center gap-2 rounded-full bg-mint/40 px-3 py-1.5 text-label text-mint-ink"><Icon className="text-base">verified_user</Icon> Human-led editorial workflow</span>
          </div>
          {footerGroups.map(({ title, items }) => (
            <div key={title} className="space-y-3">
              <h2 className="text-caps font-bold tracking-wider uppercase">{title}</h2>
              <ul className="space-y-2.5 text-detail text-muted/75">
                {items.map(([label, to]) => (
                  <li key={label}>
                    {to ? <Link to={to} className="hover:text-primary">{label}</Link> : <span aria-disabled="true">{label} (unavailable)</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-surface-mid/50 px-6 py-4 text-muted">
          <p className="font-mono text-code">© {new Date().getFullYear()} Journalist AI. All rights reserved.</p>
          <div className="flex flex-wrap gap-6 text-detail text-muted/75">
            <span aria-disabled="true">Privacy Policy (unavailable)</span>
            <span aria-disabled="true">Terms of Service (unavailable)</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
