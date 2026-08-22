import { MenuIcon } from '@/shared/ui'
import { useAuth } from '@/features/auth'

type AppHeaderProps = {
  title: string
  menuOpen: boolean
  onToggleMenu: () => void
}

export function AppHeader({ title, menuOpen, onToggleMenu }: AppHeaderProps) {
  const { user } = useAuth()

  return (
    <header className="h-16 shrink-0 border-b border-white/[0.06] bg-[#0a0d14]/90 backdrop-blur-xl flex items-center gap-3 px-4 sm:px-6">
      <button
        type="button"
        className="lg:hidden w-10 h-10 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center cursor-pointer"
        aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={menuOpen}
        onClick={onToggleMenu}
      >
        <MenuIcon open={menuOpen} />
      </button>
      <h1 className="text-base sm:text-lg font-bold text-[#e8edf5] m-0 flex-1 truncate">{title}</h1>
      <div className="hidden sm:flex items-center gap-2 text-sm text-slate-400">
        <span className="w-8 h-8 rounded-full bg-sky-400/20 text-sky-400 flex items-center justify-center text-xs font-bold">
          {(user?.name?.[0] ?? 'U').toUpperCase()}
        </span>
        <span className="max-w-[140px] truncate">{user?.name}</span>
      </div>
    </header>
  )
}
