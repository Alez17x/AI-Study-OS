import { Link } from 'react-router-dom'
import { Button } from '@/shared/ui/button'
import { routes } from '@/shared/config/routes'
import { useDocumentTitle } from '@/app/useDocumentTitle'

export function NotFoundPage() {
  useDocumentTitle('Página no encontrada')

  return (
    <div className="min-h-screen bg-[#0a0d14] text-[#e8edf5] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-sky-400 text-sm font-bold tracking-widest uppercase m-0 mb-3">404</p>
      <h1 className="text-3xl font-extrabold m-0 mb-3">Página no encontrada</h1>
      <p className="text-slate-500 text-sm m-0 mb-8 max-w-sm">
        La ruta no existe o fue movida. Vuelve al inicio o entra a tu espacio de estudio.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link to={routes.home}>
          <Button variant="ghost">Ir al inicio</Button>
        </Link>
        <Link to={routes.app.dashboard}>
          <Button>Mi espacio</Button>
        </Link>
      </div>
    </div>
  )
}
