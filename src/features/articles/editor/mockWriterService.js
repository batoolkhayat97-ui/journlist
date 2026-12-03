export function requestDemoSuggestion(request, { signal } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason)
      return
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort)
      if (!request.prompt.trim()) {
        reject(new Error('Enter a prompt before sending.'))
        return
      }
      if (request.mode === 'rewrite' && !request.selectedText.trim()) {
        reject(new Error('Select text in the article to try a rewrite.'))
        return
      }
      resolve(request.selectedText.trim()
        ? request.selectedText.trim().replace(/\s+/g, ' ')
        : '[Describe what happened and attribute each claim to its source.]')
    }, 350)
    function abort() {
      clearTimeout(timer)
      reject(signal.reason)
    }
    signal?.addEventListener('abort', abort, { once: true })
  })
}

