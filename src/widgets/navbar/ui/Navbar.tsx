import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { GraduationIcon, MenuIcon } from '@/shared/ui'
import { navLinks } from '@/shared/config'
import { useIsMobile } from '@/shared/lib'
import { useMobileMenu } from '@/features/mobile-menu'
import { routes } from '@/shared/config/routes'

export function Navbar() {
  const isMobile = useIsMobile()
  const { menuOpen, toggleMenu, closeMenu } = useMobileMenu()

  // Al pasar a desktop, cerrar el menú móvil
  useEffect(() => {
    if (!isMobile) closeMenu()
  }, [isMobile, closeMenu])

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 bg-[#0a0d14]/90 backdrop-blur-xl border-b border-sky-400/[0.08]"
      aria-label="Principal"
    >
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2.5 shrink-0 no-underline text-inherit">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-[#0a0d14]">
            <GraduationIcon />
          </div>
          <span className="font-bold text-[17px] text-[#e8edf5] tracking-tight">NuwelTash</span>
        </a>

        {!isMobile && (
          <>
            <div className="flex items-center gap-7">
              {navLinks.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className="text-slate-400 text-sm font-medium no-underline hover:text-sky-400 transition-colors duration-200"
                >
                  {label}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2.5">
              <Link
                to={routes.login}
                className="px-[18px] py-2 rounded-lg border border-sky-400/30 bg-transparent text-[#e8edf5] text-sm font-medium no-underline hover:border-sky-400 hover:text-sky-400 transition-all duration-200"
              >
                Iniciar sesión
              </Link>
              <Link
                to={routes.signup}
                className="px-[18px] py-2 rounded-lg border-none bg-sky-400 text-[#0a0d14] text-sm font-bold no-underline hover:bg-sky-300 transition-colors duration-200"
              >
                Registrarse
              </Link>
            </div>
          </>
        )}

        {isMobile && (
          <div className="flex items-center gap-2.5">
            <Link
              to={routes.signup}
              className="px-3.5 py-1.5 rounded-lg border-none bg-sky-400 text-[#0a0d14] text-[13px] font-bold no-underline"
            >
              Comenzar
            </Link>
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              className="w-10 h-10 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center cursor-pointer"
            >
              <MenuIcon open={menuOpen} />
            </button>
          </div>
        )}
      </div>

      {isMobile && menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-sky-400/10 bg-[#0a0d14]/98 px-5 pb-5 pt-3"
          role="dialog"
          aria-label="Menú de navegación"
        >
          {navLinks.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
              className="block py-3.5 text-slate-400 text-[15px] font-medium no-underline border-b border-white/[0.05]"
            >
              {label}
            </a>
          ))}
          <div className="flex flex-col gap-2.5 mt-4">
            <Link
              to={routes.login}
              onClick={closeMenu}
              className="w-full py-3 rounded-lg border border-sky-400/30 bg-transparent text-[#e8edf5] text-sm font-medium text-center no-underline"
            >
              Iniciar sesión
            </Link>
            <Link
              to={routes.signup}
              onClick={closeMenu}
              className="w-full py-3 rounded-lg border-none bg-sky-400 text-[#0a0d14] text-sm font-bold text-center no-underline"
            >
              Registrarse
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
