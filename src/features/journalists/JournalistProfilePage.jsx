import { useSelector } from 'react-redux'
import { selectPublishedArticlesByAuthor } from '../articles/articleSelectors.js'
import { Link, useParams } from 'react-router-dom'
import { Icon } from '../../components/ui/Icon.jsx'
import { explorePath, useDiscoveryPrefix } from '../../routes/discoveryPaths.js'
import JournalistProfileHeader from './JournalistProfileHeader.jsx'
import { selectPublicJournalistById } from './journalistsSlice.js'
import PublishedArticles from './PublishedArticles.jsx'

export default function JournalistProfilePage() {
  const { id } = useParams()
  const prefix = useDiscoveryPrefix()
  const journalist = useSelector((state) => selectPublicJournalistById(state, id))

  return (
    <div className="pb-20">
      <div className="flex flex-wrap items-center gap-2 py-6 text-detail text-muted">
        <Link to={prefix ? prefix + explorePath : '/trending'} className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline">
          <Icon className="text-lg rtl:rotate-180">arrow_back</Icon> {prefix ? 'Back to Explore Platform' : 'Back to Trending News'}
        </Link>
        <span aria-hidden="true" className="text-muted/60">/</span>
        <h1 className="font-semibold text-ink">Journalist Profile</h1>
      </div>
      {journalist ? <JournalistProfile key={journalist.id} journalist={journalist} /> : (
        <section className="rounded-2xl bg-panel p-8 text-center shadow-card">
          <h2 className="text-xl font-bold">Journalist not found</h2>
        </section>
      )}
    </div>
  )
}

function JournalistProfile({ journalist }) {
  const { fullName, title } = journalist
  const publishedArticles = useSelector((state) => selectPublishedArticlesByAuthor(state, journalist.id))
  const initials = fullName.trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('').toLocaleUpperCase()

  return (
    <>
      <JournalistProfileHeader journalist={journalist} initials={initials} articleCount={publishedArticles.length} />
      <PublishedArticles articles={publishedArticles} author={fullName} initials={initials} title={title} />
    </>
  )
}
