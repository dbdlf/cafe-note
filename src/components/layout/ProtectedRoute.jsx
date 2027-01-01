import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from '../../hooks/useAuth'
import { Loading } from '../ui/Loading'

/** 로그인해야 들어갈 수 있는 라우트를 감싼다. 로그인 뒤 원래 가려던 곳으로 돌아오게 주소를 넘긴다. */
export function ProtectedRoute() {
  const { user, isLoading } = useAuth()
  const location = useLocation()

  if (isLoading) return <Loading label="로그인 상태를 확인하는 중입니다…" />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
