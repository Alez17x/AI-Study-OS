import { Link } from 'react-router-dom'
import { GraduationIcon } from '@/shared/ui'
import { stats } from '@/entities/stat'
import { routes } from '@/shared/config/routes'

export function Hero() {
  return (
    <section id="hero" className="relative pt-40 pb-28 overflow-hidden" aria-labelledby="hero-heading">
      <div
        className="absolute -top-24 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-[radial-gradient(ellipse,rgba(56,189,248,0.12)_0%,transparent_70%)] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(56,189,248,0.18) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-400/10 border border-sky-400/25 mb-7">
          <span className="text-sky-400 text-[11px] font-bold tracking-[1.5px] uppercase">
            Bienvenido a Nuweltash
          </span>
        </div>

        <h1
          id="hero-heading"
          className="text-[clamp(2.4rem,6vw,4.2rem)] font-extrabold text-[#e8edf5] leading-[1.1] tracking-[-1px] mb-6"
        >
          Estudia mejor,{' '}
          <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent">
            no más horas
          </span>
        </h1>

        <p className="text-[clamp(1rem,2vw,1.18rem)] text-slate-400 leading-relaxed max-w-[560px] mx-auto mb-10 font-[Inter,sans-serif]">
          Organiza tu semana, sigue tu progreso y mantén la constancia con una interfaz limpia y
          adaptable diseñada para estudiantes.
        </p>

        <div className="flex flex-wrap gap-3.5 justify-center">
          <Link
            to={routes.signup}
            className="flex items-center gap-2 px-7 py-3.5 rounded-xl border-none bg-sky-400 text-[#0a0d14] text-[15px] font-bold no-underline hover:-translate-y-0.5 hover:bg-sky-300 transition-all duration-200 shadow-[0_0_32px_rgba(56,189,248,0.35)]"
          >
            <GraduationIcon /> Comenzar ahora
          </Link>
          <Link
            to={routes.signup}
            className="px-7 py-3.5 rounded-xl border border-white/12 bg-white/[0.04] text-[#e8edf5] text-[15px] font-semibold no-underline hover:border-sky-400/40 hover:bg-sky-400/[0.06] transition-all duration-200"
          >
            Crear cuenta gratis
          </Link>
        </div>
      </div>

      <div
        className="max-w-4xl mx-auto mt-16 px-6 grid grid-cols-2 sm:grid-cols-4 rounded-2xl overflow-hidden border border-sky-400/10"
        style={{ gap: 1, background: 'rgba(56,189,248,0.08)' }}
        role="list"
        aria-label="Estadísticas de la plataforma"
      >
        {stats.map((s) => (
          <div key={s.label} className="py-7 px-6 text-center bg-[#0a0d14]" role="listitem">
            <div className="text-[28px] font-extrabold text-sky-400 tracking-tight">{s.value}</div>
            <div className="text-[13px] text-slate-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
