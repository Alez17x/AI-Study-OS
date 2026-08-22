import { GraduationIcon } from '@/shared/ui'
import { footerLinks } from '@/shared/config'

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-12 px-6">
      <div className="max-w-[1100px] mx-auto flex flex-col items-center gap-6">
        <a href="#hero" className="flex items-center gap-2.5 no-underline text-inherit">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-[#0a0d14]">
            <GraduationIcon />
          </div>
          <span className="font-bold text-base text-[#e8edf5]">NuwelTash</span>
        </a>

        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2" aria-label="Pie de página">
          {footerLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="text-slate-500 text-sm no-underline hover:text-sky-400 transition-colors duration-200"
            >
              {label}
            </a>
          ))}
        </nav>

        <p className="text-slate-700 text-[13px] text-center m-0">
          © {new Date().getFullYear()} NuwelTash. Hecho con dedicación para estudiantes del mundo.
        </p>
      </div>
    </footer>
  )
}
