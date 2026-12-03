import { writerPath } from '../../features/articles/editor/writerModel.js'
import { currentMockJournalistId } from '../../features/journalists/mockJournalists.js'
import { articleDetailsRoute } from '../../features/articles/articleDetailsRoute.js'
import { explorePath, journalistPath, journalistRoute, visitorPrefix } from '../../routes/discoveryPaths.js'

export const workspaceNavigation = [
  { label: 'Dashboard', icon: 'space_dashboard', to: '/dashboard' },
  { label: 'Explore Platform', icon: 'explore', to: explorePath, useDiscoveryPath: true, visitorDetailRoute: articleDetailsRoute },
  { label: 'Trending News', icon: 'trending_up', to: '/trending' },
  { label: 'My Articles', icon: 'article', to: '/my-articles' },
  { label: 'AI Article Writer', icon: 'edit_note', to: writerPath },
  { label: 'Trusted & Banned Sources', icon: 'verified_user', to: '/sources' },
  { label: 'Journalist Profile', icon: 'badge', to: journalistPath(currentMockJournalistId), useDiscoveryPath: true, visitorDetailRoute: journalistRoute },
  { label: 'Admin Dashboard', icon: 'admin_panel_settings', to: '/admin' },
  { label: 'Profile Settings', icon: 'settings', to: '/profile', useDiscoveryPath: true },
  { label: 'Visitor Interface', icon: 'visibility', to: visitorPrefix, end: true },
]

export const sessionNavigation = { label: 'Log Out', icon: 'logout' }
