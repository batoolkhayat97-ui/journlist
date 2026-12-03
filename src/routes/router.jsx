import { createBrowserRouter, replace } from 'react-router-dom'
import AppLayout from '../components/layout/AppLayout.jsx'
import PublicLayout from '../components/layout/PublicLayout.jsx'
import VisitorLayout from '../components/layout/VisitorLayout.jsx'
import { articleDetailsRoute } from '../features/articles/articleDetailsRoute.js'
import { writerPath } from '../features/articles/editor/writerModel.js'
import ProfilePage from '../pages/ProfilePage.jsx'
import { explorePath, journalistRoute, visitorPrefix } from './discoveryPaths.js'

const publicRoutes = [
  {
    path: '/',
    lazy: async () => ({ Component: (await import('../features/landing/LandingPage.jsx')).default }),
  },
  {
    path: '/login',
    lazy: async () => ({ Component: (await import('../features/auth/LoginPage.jsx')).default }),
  },
  {
    path: '/register',
    lazy: async () => ({ Component: (await import('../features/auth/RegisterPage.jsx')).default }),
  },
]

const profile = { path: '/profile', Component: ProfilePage }
const explore = {
  path: explorePath,
  lazy: async () => ({ Component: (await import('../features/explore/ExplorePlatformPage.jsx')).default }),
}
const articleDetails = {
  path: articleDetailsRoute,
  lazy: async () => ({ Component: (await import('../features/articles/ArticleDetailsPage.jsx')).default }),
}
const journalistProfile = {
  path: journalistRoute,
  lazy: async () => ({ Component: (await import('../features/journalists/JournalistProfilePage.jsx')).default }),
}

export const router = createBrowserRouter([
  {
    element: <PublicLayout loginTo={publicRoutes.find(({ path }) => path === '/login')?.path} />,
    children: publicRoutes,
  },
  {
    path: visitorPrefix,
    Component: VisitorLayout,
    children: [
      { index: true, loader: () => replace(visitorPrefix + explorePath) },
      ...[explore, articleDetails, journalistProfile, profile]
        .map((route) => ({ ...route, path: visitorPrefix + route.path })),
    ],
  },
  {
    Component: AppLayout,
    children: [
      ...[writerPath, writerPath + '/:articleId'].map((path) => ({
        path,
        handle: { fullWidth: true },
        lazy: async () => ({ Component: (await import('../features/articles/editor/ArticleWriterPage.jsx')).default }),
      })),
      {
        path: '/admin',
        lazy: async () => ({ Component: (await import('../features/admin/AdminDashboardPage.jsx')).default }),
      },
      profile,
      explore,
      {
        path: '/dashboard',
        lazy: async () => ({ Component: (await import('../features/dashboard/DashboardPage.jsx')).default }),
      },
      articleDetails,
      {
        path: '/my-articles',
        lazy: async () => ({ Component: (await import('../features/articles/MyArticlesPage.jsx')).default }),
      },
      journalistProfile,
      {
        path: '/sources',
        lazy: async () => ({ Component: (await import('../features/sources/SourceManagementPage.jsx')).default }),
      },
      {
        path: '/trending',
        lazy: async () => ({ Component: (await import('../features/news/TrendingNewsPage.jsx')).default }),
      },
    ],
  },
])

