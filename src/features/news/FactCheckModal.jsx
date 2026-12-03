import { useId } from 'react'
import { useSelector } from 'react-redux'
import { Button } from '../../components/ui/Button.jsx'
import Dialog from '../../components/ui/Dialog.jsx'
import { Icon } from '../../components/ui/Icon.jsx'
import { domainMatches, normalizeWebsite } from '../sources/normalizeSource.js'
import { selectSourceRecords } from '../sources/sourceSelectors.js'
import { NewsCategory } from './NewsCardParts.jsx'

const publicationDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' })
const scoreFormat = new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 1 })

function FactCheckArticleSummary({ article }) {
  return (
    <section aria-label="Selected article" className="space-y-2 rounded-xl border border-surface-high bg-surface-low/70 p-4">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <NewsCategory article={article} />
        <span className="font-mono text-code font-semibold text-secondary">{article.publisher}</span>
        <time className="font-mono text-code text-muted" dateTime={article.publishedAt}>
          {publicationDate.format(new Date(article.publishedAt))}
        </time>
      </div>
      <h3 className="text-body font-semibold">{article.headline}</h3>
    </section>
  )
}

function FactCheckVerdict({ result }) {
  const { status, verdict, explanation } = result
  const failed = status === 'error'
  const loading = status === 'loading'

  return (
    <section className={`space-y-2 rounded-xl border p-4 ${failed ? 'border-error/20 bg-error/5' : 'border-mint bg-mint/30'}`}>
      <h3 className="flex items-center justify-between gap-2 text-caps font-bold tracking-wide uppercase">
        Status Verdict <Icon className="text-lg text-secondary">shield</Icon>
      </h3>
      <div role={failed ? 'alert' : 'status'}>
        <p className="text-lg font-bold">{loading ? 'Checking…' : failed ? 'Request failed' : verdict}</p>
        <p className="mt-1 text-detail text-muted">
          {loading ? 'Running the simulation.' : failed ? 'The simulation could not finish. Close this window and try again.' : explanation}
        </p>
      </div>
    </section>
  )
}

function ReliabilityScore({ score }) {
  const available = Number.isFinite(score) && score >= 0 && score <= 100

  return (
    <section className="space-y-2 rounded-xl border border-surface-high bg-surface-low p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-caps font-bold tracking-wide uppercase">Reliability Score</h3>
        <span className="text-lg font-bold text-primary">{available ? scoreFormat.format(score / 100) : 'N/A'}</span>
      </div>
      {available
        ? <progress aria-label="Reliability score" value={score} max={100} className="block h-2 w-full accent-primary" />
        : <div aria-hidden="true" className="h-2 rounded-full bg-surface-highest" />}
      <p className="font-mono text-code text-muted">{available ? 'Score based on the verification result.' : 'No reliability score is available.'}</p>
    </section>
  )
}

function FactCheckEvidenceList({ sources = [], status }) {
  const records = useSelector(selectSourceRecords)
  const banned = records.filter(({ policy }) => policy === 'banned')
  const evidence = sources.flatMap((source) => {
    const address = typeof source.url === 'string' && /^https?:\/\//i.test(source.url) ? normalizeWebsite(source.url) : null
    const domains = [address?.domain, normalizeWebsite(source.domain ?? '')?.domain]
    if (banned.some((record) => domains.some((domain) => domainMatches(domain, record.domain)))) return []
    return [{ ...source, url: address?.website }]
  })

  return (
    <section className="space-y-3">
      <h3 className="text-body font-bold">Trusted Sources</h3>
      {evidence.length ? (
        <ul className="space-y-2">
          {evidence.map(({ id, name, summary, url }) => (
            <li key={id} className="space-y-1 rounded-xl border border-surface-high p-3 text-detail">
              <p className="font-semibold">{name}</p>
              {summary && <p className="text-muted">{summary}</p>}
              {url && <a className="block text-end font-semibold text-primary hover:underline" href={url}>View Source</a>}
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-surface-high p-4 text-detail text-muted">
          {status === 'loading' ? 'Evidence is unavailable while the request is processing.' : 'No verification evidence is available for this article.'}
        </p>
      )}
    </section>
  )
}

export default function FactCheckModal({ article, result, onClose, onViewArticle }) {
  const titleId = useId()

  return (
    <Dialog wide lockScroll titleId={titleId} onClose={onClose}>
      <div className="flex max-h-[calc(100dvh-2rem)] flex-col wrap-anywhere">
        <header className="flex shrink-0 items-center gap-3 border-b border-surface-high bg-surface-low/80 px-4 py-3 sm:px-6 sm:py-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-lavender text-primary">
            <Icon className="text-xl">fact_check</Icon>
          </span>
          <div className="min-w-0 flex-1">
            <h2 id={titleId} className="text-lg font-bold leading-tight">Fact-Check Results</h2>
            <p className="font-mono text-code text-muted">Journalist AI · {result.simulated ? 'Simulated fact-check' : 'Article verification'}</p>
          </div>
          <form method="dialog">
            <Button type="submit" className="size-9 bg-transparent! p-0! hover:bg-surface-high!" aria-label="Close fact-check results">
              <Icon className="text-lg">close</Icon>
            </Button>
          </form>
        </header>
        <div className="min-h-0 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-6">
          <FactCheckArticleSummary article={article} />
          <div className="grid gap-3 sm:grid-cols-2">
            <FactCheckVerdict result={result} />
            <ReliabilityScore score={result.reliabilityScore} />
          </div>
          <FactCheckEvidenceList sources={result.evidenceSources} status={result.status} />
        </div>
        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-surface-high bg-surface-low/80 px-4 py-3 sm:px-6">
          <Button className="bg-transparent! px-0! text-primary underline underline-offset-4" onClick={onViewArticle}>View Full Article</Button>
          <form method="dialog"><Button type="submit">Close</Button></form>
        </footer>
      </div>
    </Dialog>
  )
}
