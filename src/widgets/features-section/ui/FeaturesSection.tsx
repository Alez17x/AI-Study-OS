import { features } from '@/entities/feature'

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 max-w-[1100px] mx-auto px-6" aria-labelledby="features-heading">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/[0.08] border border-sky-400/20 mb-5">
          <span className="text-sky-400 text-[11px] font-bold tracking-[1.2px] uppercase">
            Funciones
          </span>
        </div>
        <h2
          id="features-heading"
          className="text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold text-[#e8edf5] leading-[1.15] tracking-tight mb-4"
        >
          Todo lo que necesitas para gestionar tu aprendizaje
        </h2>
        <p className="text-slate-500 text-base max-w-md mx-auto leading-relaxed">
          Una plataforma creada para que planificar, estudiar y hacer seguimiento a tu progreso sea
          más sencillo, organizado y efectivo.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f) => (
          <article
            key={f.id}
            className="bg-[#111520] border border-white/[0.06] rounded-2xl px-6 py-7 transition-all duration-200 cursor-default hover:border-sky-400/30 hover:-translate-y-1"
          >
            <div className="text-3xl mb-3.5" aria-hidden="true">
              {f.icon}
            </div>
            <h3 className="text-base font-bold text-[#e8edf5] mb-2">{f.title}</h3>
            <p className="text-sm text-slate-500 leading-relaxed m-0">{f.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
