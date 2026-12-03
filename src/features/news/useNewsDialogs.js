import { useRef, useState } from 'react'
import { requestDemoFactCheck } from './mockNewsService.js'

// FR10: Keep the selected article and its request lifecycle local to the feed.
export default function useNewsDialogs(articles) {
  const [dialog, setDialog] = useState(null)
  const pendingRequests = useRef(new Map())

  function showDetails(article) {
    setDialog({ article })
  }

  function close() {
    setDialog(null)
  }

  async function factCheck(articleId) {
    const article = articles.find(({ id }) => id === articleId)
    if (!article) return

    const selection = { article, result: { articleId, status: 'loading', simulated: true } }
    setDialog(selection)

    const requests = pendingRequests.current
    let request = requests.get(articleId)
    if (!request) {
      request = requestDemoFactCheck(articleId)
      requests.set(articleId, request)
    }

    let result
    try {
      result = await request
    } catch {
      result = { articleId, status: 'error', simulated: true }
    } finally {
      if (requests.get(articleId) === request) requests.delete(articleId)
    }
    setDialog((current) => current === selection ? { article, result } : current)
  }

  return { dialog, showDetails, close, factCheck }
}
