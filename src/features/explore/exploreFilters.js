import { articleCategories } from '../articles/articleCategories.js'

const hour = 60 * 60 * 1000

export const publicationPeriods = [
  { value: '', label: 'All Time' },
  { value: '24h', label: 'Past 24 Hours', duration: 24 * hour },
  { value: '7d', label: 'Past 7 Days', duration: 7 * 24 * hour },
  { value: '30d', label: 'Past 30 Days', duration: 30 * 24 * hour },
]

export const initialArticleFilters = { search: '', category: '', period: '', sort: 'latest' }

export function articleFiltersReducer(filters, action) {
  return action.type === 'reset' ? initialArticleFilters : { ...filters, [action.field]: action.value }
}

function matchesSearch(search, fields) {
  return fields.some((field) => field?.toLocaleLowerCase().includes(search))
}

// FR18: Search published articles and combine the query with the selected filters.
export function filterExploreArticles(articles, filters, findJournalist, now = Date.now()) {
  const search = filters.search.trim().toLocaleLowerCase()
  const duration = publicationPeriods.find(({ value }) => value === filters.period)?.duration
  const direction = filters.sort === 'oldest' ? 1 : -1

  return articles.filter((article) => {
    const publishedAt = Date.parse(article.publishedAt)
    if (filters.category && article.category !== filters.category) return false
    if (duration && (publishedAt < now - duration || publishedAt > now)) return false
    return matchesSearch(search, [
      article.title,
      article.summary,
      articleCategories[article.category]?.label,
      findJournalist(article.authorId)?.fullName,
    ])
  }).sort((first, second) => direction * (Date.parse(first.publishedAt) - Date.parse(second.publishedAt)))
}

// FR19: Search only the public fields presented in the journalist directory.
export function filterJournalists(journalists, query) {
  const search = query.trim().toLocaleLowerCase()
  return journalists.filter(({ fullName, title, bio }) => matchesSearch(search, [fullName, title, bio]))
}

