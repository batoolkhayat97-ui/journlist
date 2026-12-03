import { workspaceNavigation } from '../../components/layout/navigation.js'

export const writerTo = workspaceNavigation.find(({ icon }) => icon === 'edit_note')?.to

export const quickActions = [
  { title: 'Create Article with AI', description: 'Draft a story with the AI Article Writer.', icon: 'auto_fix_high', color: 'bg-lavender text-violet-ink', label: 'Launch Assistant', to: writerTo },
  { title: 'Explore Trending News', description: 'Browse sample stories and emerging topics across the news wire.', icon: 'trending_up', color: 'bg-mint text-mint-ink', label: 'Browse Feeds', to: '/trending' },
  { title: 'Fact-Check News', description: 'Try a simulated fact-check on a trending story.', icon: 'fact_check', color: 'bg-mint text-mint-ink', label: 'Open Fact-Check', to: '/trending' },
  { title: 'Trusted & Banned Sources', description: 'Manage trusted and banned sources in your directory.', icon: 'folder_managed', color: 'bg-surface-high text-ink', label: 'Manage Directory', to: '/sources' },
]
