import { useLayoutEffect, useRef } from 'react'

export default function EditorWorkspaceLayout({ header, sources, children, assistant }) {
  const workspace = useRef(null)
  const headerContainer = useRef(null)

  useLayoutEffect(() => {
    const workspaceElement = workspace.current
    const headerElement = headerContainer.current
    function updateHeaderHeight() {
      workspaceElement.style.setProperty('--article-header-height', headerElement.offsetHeight + 'px')
    }
    updateHeaderHeight()
    const observer = new ResizeObserver(updateHeaderHeight)
    observer.observe(headerElement)
    return () => observer.disconnect()
  }, [])

  return (
    <main ref={workspace} className="min-h-screen">
      <h1 className="sr-only">AI Article Writer</h1>
      <div ref={headerContainer} className="lg:sticky lg:top-0 lg:z-20">{header}</div>
      <div className="mx-auto grid max-w-[1680px] gap-3 p-3 sm:p-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.1fr)_minmax(0,1fr)] lg:items-start">
        <aside className="order-2 min-w-0 lg:order-0">{sources}</aside>
        {children}
        <aside className="order-3 min-w-0">{assistant}</aside>
      </div>
    </main>
  )
}

