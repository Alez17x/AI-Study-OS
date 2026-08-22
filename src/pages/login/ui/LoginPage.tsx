import { Link, Navigate } from 'react-router-dom'
import { GraduationIcon } from '@/shared/ui'
import { LoginForm, useAuth } from '@/features/auth'
import { routes } from '@/shared/config/routes'
import { Card } from '@/shared/ui/card'
import { useDocumentTitle } from '@/app/useDocumentTitle'

export function LoginPage() {
  useDocumentTitle('Iniciar sesión')
  const { isAuthenticated } = useAuth()
  if (isAuthenticated) return <Navigate to={routes.app.dashboard} replace />

  return (
    <div className="min-h-screen bg-[#0a0d14] text-[#e8edf5] flex flex-col items-center justify-center px-5 py-12">
      <Link to={routes.home} className="flex items-center gap-2.5 mb-8 no-underline text-inherit">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-[#0a0d14]">
          <GraduationIcon />
        </div>
        <span className="font-bold text-lg">NuwelTash</span>
      </Link>
      <Card className="w-full max-w-md" padding="lg">
        <h1 className="text-2xl font-extrabold m-0 mb-1">Iniciar sesión</h1>
        <p className="text-slate-500 text-sm m-0 mb-6">Accede a tu espacio de estudio</p>
        <LoginForm />
      </Card>
    </div>
  )
}
