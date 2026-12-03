import { Button } from './Button.jsx'
import { Icon } from './Icon.jsx'

export default function Pagination({ label, page, pageCount, onChange, summary, numbered = false }) {
  const buttonClass = 'bg-panel! px-3! py-1.5!'

  return (
    <nav aria-label={label} className="flex flex-wrap items-center justify-between gap-2 rounded-b-2xl border-t border-surface-mid bg-surface-low/60 px-4 py-3">
      <span aria-live={summary ? 'polite' : undefined} className="font-mono text-code text-muted">
        {summary ?? `Page ${page} of ${pageCount}`}
      </span>
      <div className="flex flex-wrap gap-2">
        <Button className={numbered ? buttonClass : 'bg-panel!'} aria-label="Previous page" disabled={page === 1} onClick={() => onChange(page - 1)}>
          {numbered ? <Icon className="text-base rtl:rotate-180">chevron_left</Icon> : 'Previous'}
        </Button>
        {numbered && Array.from({ length: pageCount }, (_, index) => {
          const number = index + 1
          return (
            <Button key={number} className={number === page ? 'px-3! py-1.5!' : buttonClass}
              variant={number === page ? 'primary' : 'secondary'} aria-label={`Page ${number}`}
              aria-current={number === page ? 'page' : undefined} onClick={() => onChange(number)}>{number}</Button>
          )
        })}
        <Button className={numbered ? buttonClass : 'bg-panel!'} aria-label="Next page" disabled={page === pageCount} onClick={() => onChange(page + 1)}>
          {numbered ? <Icon className="text-base rtl:rotate-180">chevron_right</Icon> : 'Next'}
        </Button>
      </div>
    </nav>
  )
}
