import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { EmptyState } from './components/ui/EmptyState'
import { AuthProvider } from './contexts/AuthProvider'
import { ToastProvider } from './contexts/ToastProvider'
import { isFirebaseConfigured } from './lib/firebase'
import { routes } from './routes'
import './styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isFirebaseConfigured ? (
      <ToastProvider>
        <AuthProvider>
          <RouterProvider router={createBrowserRouter(routes)} />
        </AuthProvider>
      </ToastProvider>
    ) : (
      <EmptyState message="Firebase 환경변수가 없습니다. README의 '환경변수' 절을 보고 .env를 채운 뒤 다시 실행하세요." />
    )}
  </StrictMode>,
)
