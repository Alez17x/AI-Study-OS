import { NavLink } from 'react-router-dom'
import { GraduationIcon } from '@/shared/ui'
import { appNavItems, routes } from '@/shared/config/routes'
import { useAuth } from '@/features/auth'

type AppSidebarProps = {
  open: boolean
  onClose: () => void
}

export function AppSidebar({ open, onClose }: AppSidebarProps) {
  const { user, logout } = useAuth()

  return (
    <>
      {open && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 border-none cursor-pointer lg:hidden"
          aria-label="Cerrar menú"
          onClick={onClose}
        />
      )}
      <aside
        className={[
          'fixed lg:static inset-y-0 left-0 z-50 w-64 flex flex-col',
          'bg-[#0d111a] border-r border-white/[0.06]',
          'transition-transform duration-200 lg:translate-x-0',
          open ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
        aria-label="Navegación de la aplicación"
      >
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-white/[0.06] shrink-0">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-[#0a0d14]">
            <GraduationIcon />
          </div>
          <span className="font-bold text-[#e8edf5]">NuwelTash</span>
        </div>

        <nav className="flex-1 p-3 flex flex-col gap-1 overflow-y-auto">
          {appNavItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === routes.app.dashboard}
              onClick={onClose}
              className={({ isActive }) =>
                [
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium no-underline transition-colors',
                  isActive
                    ? 'bg-sky-400/15 text-sky-400'
                    : 'text-slate-400 hover:bg-white/[0.04] hover:text-[#e8edf5]',
                ].join(' ')
              }
            >
              <span aria-hidden="true">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/[0.06] shrink-0">
          <p className="text-xs text-slate-500 m-0 mb-1 truncate">{user?.email}</p>
          <p className="text-sm font-medium text-[#e8edf5] m-0 mb-3 truncate">{user?.name}</p>
          <button
            type="button"
            onClick={logout}
            className="w-full py-2 rounded-lg border border-white/10 bg-transparent text-slate-400 text-sm cursor-pointer hover:text-red-300 hover:border-red-400/30 transition-colors"
          >
            Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  )
}
