import { categories } from './filterNews.js'

export default function CategoryFilter({ value, onChange }) {
  return (
    <div role="group" aria-label="News categories" className="flex flex-wrap items-center gap-1">
      {categories.map((category) => (
        <button key={category} type="button" aria-pressed={value === category}
          onClick={() => onChange(category)}
          className={`rounded-xl px-4 py-2 text-label transition-colors ${value === category ? 'bg-primary text-white shadow-xs' : 'text-muted hover:bg-surface-mid'}`}>
          {category}
        </button>
      ))}
    </div>
  )
}
