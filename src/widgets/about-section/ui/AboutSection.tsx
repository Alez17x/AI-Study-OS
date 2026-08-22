import { CheckIcon } from '@/shared/ui'
import { barHeights, barDays, dashCards, aboutBullets } from '@/entities/stat'

export function AboutSection() {
  return (
    <section id="about" className="py-24 max-w-[1100px] mx-auto px-6" aria-labelledby="about-heading">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/[0.08] border border-sky-400/20 mb-5">
            <span className="text-sky-400 text-[11px] font-bold tracking-[1.2px] uppercase">
              ¿Qué es Nuweltash?
            </span>
          </div>
          <h2
            id="about-heading"
            className="text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold text-[#e8edf5] leading-[1.15] tracking-tight mb-5"
          >
            La plataforma que transforma cómo estudias
          </h2>
          <p className="text-slate-400 text-base leading-[1.8] mb-5">
            NuwelTash es una plataforma de gestión del aprendizaje diseñada para centralizar todo tu
            proceso de estudio en un solo lugar. Desde la planificación de tus sesiones y la
            organización de recursos, hasta el seguimiento de tu progreso y el apoyo de inteligencia
            artificial, cada herramienta está pensada para ayudarte a estudiar con mayor claridad,
            constancia y eficiencia.
          </p>
          <p className="text-slate-400 text-base leading-[1.8] mb-8">
            Ya sea que estés preparando un examen, aprendiendo una nueva habilidad o desarrollando un
            proyecto personal, NuwelTash te proporciona un entorno inteligente donde puedes organizar
            tus objetivos, mantener el control de tu avance y concentrarte en lo que realmente
            importa: aprender.
          </p>
          <ul className="flex flex-col gap-3 list-none p-0 m-0">
            {aboutBullets.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-slate-300 text-[15px]">
                <span className="w-5 h-5 rounded-full bg-sky-400/15 border border-sky-400/30 flex items-center justify-center text-sky-400 shrink-0">
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative" aria-hidden="true">
          <div className="bg-[#111520] border border-sky-400/12 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute -top-14 -right-14 w-48 h-48 bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,transparent_70%)] pointer-events-none" />

            <div className="mb-6">
              <p className="text-[13px] text-slate-500 mb-2">Tu progreso esta semana</p>
              <div className="flex gap-1 items-end h-14">
                {barHeights.map((h, i) => (
                  <div
                    key={barDays[i]}
                    className="flex-1 rounded-t-sm transition-colors duration-200"
                    style={{
                      height: `${h}%`,
                      background: i === 5 ? '#38bdf8' : 'rgba(56,189,248,0.2)',
                    }}
                  />
                ))}
              </div>
              <div className="flex mt-1.5">
                {barDays.map((d) => (
                  <span key={d} className="flex-1 text-center text-[11px] text-slate-600">
                    {d}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-5">
              {dashCards.map((c) => (
                <div
                  key={c.label}
                  className="bg-white/[0.03] border border-white/[0.06] rounded-xl px-4 py-3"
                >
                  <div className="text-[11px] text-slate-500 mb-1">{c.label}</div>
                  <div className={`text-base font-bold ${c.color}`}>{c.value}</div>
                </div>
              ))}
            </div>

            <div className="bg-sky-400/[0.06] border border-sky-400/15 rounded-xl px-4 py-3 flex items-center gap-2.5">
              <span className="text-xl">🎯</span>
              <div className="flex-1">
                <div className="text-[13px] font-semibold text-[#e8edf5] mb-1.5">
                  Meta semanal: 80%
                </div>
                <div className="h-1 bg-white/[0.08] rounded-full overflow-hidden">
                  <div className="h-full w-4/5 bg-gradient-to-r from-sky-400 to-violet-400 rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
