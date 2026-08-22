import { useDocumentTitle } from '@/app/useDocumentTitle'
import { Card } from '@/shared/ui/card'
import { Button } from '@/shared/ui/button'
import { useAuth } from '@/features/auth'
import { useNavigate } from 'react-router-dom'
import { routes } from '@/shared/config/routes'

export function ProfilePage() {
  useDocumentTitle('Perfil')
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate(routes.home)
  }

  return (
    <div className="max-w-lg mx-auto flex flex-col gap-5">
      <Card>
        <h3 className="text-base font-bold m-0 mb-4">Tu cuenta</h3>
        <dl className="m-0 flex flex-col gap-3">
          <div>
            <dt className="text-xs text-slate-500 m-0">Nombre</dt>
            <dd className="text-sm m-0 mt-0.5">{user?.name}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 m-0">Email</dt>
            <dd className="text-sm m-0 mt-0.5">{user?.email}</dd>
          </div>
          <div>
            <dt className="text-xs text-slate-500 m-0">Miembro desde</dt>
            <dd className="text-sm m-0 mt-0.5">
              {user?.createdAt ? new Date(user.createdAt).toLocaleDateString('es') : '—'}
            </dd>
          </div>
        </dl>
      </Card>
      <Card className="border-white/[0.04]">
        <p className="text-sm text-slate-500 m-0 mb-4">
          Auth local de demostración. Cuando exista API, aquí irá preferencias, plan y datos académicos del perfil.
        </p>
        <Button variant="danger" onClick={handleLogout}>
          Cerrar sesión
        </Button>
      </Card>
    </div>
  )
}
