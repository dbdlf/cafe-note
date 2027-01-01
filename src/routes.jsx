import { Layout } from './components/layout/Layout'
import { ProtectedRoute } from './components/layout/ProtectedRoute'
import { ErrorState } from './components/ui/ErrorState'
import { CafeDetailPage } from './pages/CafeDetailPage'
import { CafeEditPage } from './pages/CafeEditPage'
import { CafeListPage } from './pages/CafeListPage'
import { CafeNewPage } from './pages/CafeNewPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProfilePage } from './pages/ProfilePage'

export const routes = [
  {
    element: <Layout />,
    // 렌더링 중 예상하지 못한 에러가 나도 흰 화면이 되지 않게 한다.
    errorElement: <ErrorState onRetry={() => window.location.reload()} />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/cafes', element: <CafeListPage /> },
      { path: '/cafes/:id', element: <CafeDetailPage /> },
      {
        element: <ProtectedRoute />,
        children: [
          { path: '/cafes/new', element: <CafeNewPage /> },
          { path: '/cafes/:id/edit', element: <CafeEditPage /> },
          { path: '/profile', element: <ProfilePage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
