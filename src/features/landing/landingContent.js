export const workflowPanels = [
  { title: 'AI Writing Assistant', icon: 'auto_awesome', placement: 'xl:col-start-1 xl:row-start-1', rows: [
    ['Story brief', 'Explore how a proposed transit route could affect commuters.'],
    ['Draft outline', 'Route changes, public feedback, and next steps'],
  ] },
  { id: 'article-editor', title: 'Article Editor', icon: 'edit_document', placement: 'xl:col-start-3 xl:row-start-1', rows: [
    ['Draft headline', 'City considers new transit route'],
    ['Editorial note', 'Add context from the public hearing.'],
  ] },
  { id: 'fact-checking', title: 'Fact-Checking', icon: 'fact_check', placement: 'xl:col-start-1 xl:row-start-3', mint: true, rows: [
    ['Claim to check', 'The proposal includes three new stops.'],
    ['Follow-up', 'Compare with the route map and meeting minutes.'],
  ] },
  { id: 'trusted-sources', title: 'Trusted Sources', icon: 'shield', placement: 'xl:col-start-2 xl:row-start-3 xl:self-end', mint: true, rows: [
    ['City transport department', 'Public route proposal'],
    ['Transit advisory committee', 'Public meeting minutes'],
  ] },
  { id: 'citation-tools', title: 'Citations and References', icon: 'menu_book', placement: 'xl:col-start-3 xl:row-start-3', rows: [
    ['01 · Route proposal', 'City transport department'],
    ['02 · Meeting minutes', 'Transit advisory committee'],
  ] },
]

export const workflowSteps = [
  { icon: 'travel_explore', title: 'Discover & Research', description: 'Find trending stories, gather reporting material, and organize sources before drafting.' },
  { icon: 'edit_note', title: 'Collaborate & Draft', description: 'Use AI assistance to shape an outline and refine a draft in your own editorial voice.' },
  { icon: 'fact_check', title: 'Verify & Publish', description: 'Review claims and citations, edit the final article, and decide when it is ready to publish.' },
]

export const landingFeatures = [
  { icon: 'auto_awesome', title: 'AI-Assisted Article Creation', layout: 'md:col-span-2', description: 'Develop outlines, draft articles, and refine copy with AI assistance throughout the writing process.', rows: [
    ['Reporting brief', 'Cover the proposed transit route and its impact on commuters.'],
    ['Draft outline', 'Start with the proposal, then add public feedback and next steps.'],
  ] },
  { icon: 'fact_check', title: 'Intelligent Fact-Checking', mint: true, description: 'Identify claims that need a closer look and compare them with supporting material.', rows: [
    ['Claim to review', 'The proposal adds three stops.'],
    ['Reference material', 'Proposed route map'],
  ] },
  { icon: 'trending_up', title: 'Trending News Discovery', description: 'Follow emerging stories and find topics to investigate.', rows: [
    ['Local news', 'Transit planners propose a new bus route'],
    ['Energy', 'City opens consultation on rooftop solar'],
  ] },
  { icon: 'shield', title: 'Trusted and Banned Sources', description: 'Organize trusted sources and keep track of sources you want to exclude.', rows: [
    ['City transport department', 'Trusted'],
    ['Example anonymous feed', 'Banned'],
  ] },
  { icon: 'folder_managed', title: 'Article Management', description: 'Organize drafts and published articles as they move through your editorial workflow.', rows: [
    ['City considers new transit route', 'Draft'],
    ['A guide to the public hearing', 'Published'],
  ] },
  { icon: 'menu_book', title: 'Citation Management', mint: true, description: 'Keep reference details and source attributions alongside your reporting.', rows: [
    ['01 · Route proposal', 'City transport department'],
    ['02 · Meeting minutes', 'Transit advisory committee'],
  ] },
  { icon: 'search', title: 'Article and Journalist Search', layout: 'md:col-span-2 lg:col-span-3', description: 'Find articles by topic and look up journalists by name.', rows: [
    ['Article result', 'City considers new transit route'],
    ['Journalist result', 'Samira Haddad · Local reporting'],
  ] },
]
