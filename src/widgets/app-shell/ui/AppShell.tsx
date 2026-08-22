import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { AppSidebar } from '@/widgets/app-sidebar'
import { AppHeader } from '@/widgets/app-header'
import { appNavItems, routes } from '@/shared/config/routes'

function titleFromPath(pathname: string) {
  const item = appNavItems.find((n) =>
    n.href === routes.app.dashboard ? pathname === n.href : pathname.startsWith(n.href),
  )
  return item?.label ?? 'NuwelTash'
}

export function AppShell() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()

  return (
    <div className="min-h-screen bg-[#0a0d14] text-[#e8edf5] flex">
      <AppSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <AppHeader
          title={titleFromPath(pathname)}
          menuOpen={menuOpen}
          onToggleMenu={() => setMenuOpen((o) => !o)}
        />
        <main id="main-content" className="flex-1 overflow-auto p-4 sm:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
