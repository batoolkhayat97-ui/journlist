import { Fragment } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { referenceAnchor } from './articleDetailsRoute.js'

const blockTags = {
  paragraph: 'p',
  blockquote: 'blockquote',
  bulletList: 'ul',
  listItem: 'li',
}

const markTags = { bold: 'strong', italic: 'em', underline: 'u' }

function CitationLink({ id, label, className, children }) {
  const { pathname, search, state } = useLocation()
  return (
    <Link to={{ pathname, search, hash: '#' + encodeURIComponent(referenceAnchor(id)) }}
      state={state} replace aria-label={label} className={className}>{children}</Link>
  )
}

function renderNode(node, references, linkCitations) {
  if (node.type === 'text') {
    return (node.marks ?? []).reduce((text, mark) => {
      const Tag = Object.hasOwn(markTags, mark.type) ? markTags[mark.type] : null
      return Tag ? <Tag>{text}</Tag> : text
    }, node.text)
  }
  if (node.type === 'hardBreak') return <br />
  if (node.type === 'citation') {
    const reference = references.get(node.attrs?.referenceId)
    if (!reference) return null

    const label = 'Citation ' + reference.number
    const marker = '[' + reference.number + ']'
    const className = 'rounded bg-mint px-1 text-mint-ink'
    return linkCitations ? (
      <sup><CitationLink id={reference.id} label={label} className={className + ' hover:underline'}>{marker}</CitationLink></sup>
    ) : <sup className={className} aria-label={label}>{marker}</sup>
  }

  const children = node.content?.map((child, index) => (
    <Fragment key={index}>{renderNode(child, references, linkCitations)}</Fragment>
  ))
  if (node.type === 'heading') {
    const Heading = node.attrs?.level === 3 ? 'h3' : 'h2'
    return <Heading>{children}</Heading>
  }
  const Tag = Object.hasOwn(blockTags, node.type) ? blockTags[node.type] : null
  return Tag ? <Tag>{children}</Tag> : children
}

function hasText(node) {
  return Boolean(node?.text?.trim() || node?.content?.some(hasText))
}

export default function ArticleContentRenderer({ body, references = [], linkCitations = false, fallback = null }) {
  if (!hasText(body)) return fallback

  const referencesById = new Map(references.map((reference) => [reference.id, reference]))
  return (
    <div className="article-prose whitespace-pre-wrap" dir="auto">
      {renderNode(body, referencesById, linkCitations)}
    </div>
  )
}
