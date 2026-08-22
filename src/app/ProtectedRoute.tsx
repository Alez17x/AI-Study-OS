import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/features/auth'
import { routes } from '@/shared/config/routes'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth()
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={routes.login} replace state={{ from: location.pathname }} />
  }

  return children
}
