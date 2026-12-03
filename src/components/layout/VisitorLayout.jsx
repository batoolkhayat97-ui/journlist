import { DiscoveryPrefixContext, visitorPrefix } from '../../routes/discoveryPaths.js'
import WorkspaceShell from './WorkspaceShell.jsx'

export default function VisitorLayout() {
  return (
    <DiscoveryPrefixContext.Provider value={visitorPrefix}>
      <WorkspaceShell showWorkspaceTools={false} />
    </DiscoveryPrefixContext.Provider>
  )
}
