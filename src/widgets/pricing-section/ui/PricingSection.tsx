import { Link } from 'react-router-dom'
import { CheckIcon } from '@/shared/ui'
import { plans } from '@/entities/plan'
import { routes } from '@/shared/config/routes'

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 max-w-[1100px] mx-auto px-6" aria-labelledby="pricing-heading">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-400/[0.08] border border-sky-400/20 mb-5">
          <span className="text-sky-400 text-[11px] font-bold tracking-[1.2px] uppercase">
            Precios
          </span>
        </div>
        <h2
          id="pricing-heading"
          className="text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold text-[#e8edf5] leading-[1.15] tracking-tight mb-4"
        >
          Simple y transparente
        </h2>
        <p className="text-slate-500 text-base max-w-sm mx-auto leading-relaxed">
          Empieza gratis y desbloquea herramientas más avanzadas a medida que tus necesidades
          aumenten.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-start">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={`rounded-2xl px-7 py-8 relative overflow-hidden border ${
              plan.highlight
                ? 'border-sky-400/40 bg-gradient-to-br from-sky-400/12 to-violet-400/[0.08]'
                : 'border-white/[0.06] bg-[#111520]'
            }`}
          >
            {plan.highlight && (
              <span className="absolute top-4 right-4 bg-sky-400 text-[#0a0d14] text-[11px] font-bold px-2.5 py-1 rounded-full tracking-wide">
                Popular
              </span>
            )}
            <h3 className="text-base font-bold text-slate-400 mb-2">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-1.5">
              <span className="text-[40px] font-extrabold text-[#e8edf5] tracking-tight">
                {plan.price}
              </span>
              <span className="text-slate-500 text-sm">/{plan.period}</span>
            </div>
            <div className="h-px bg-white/[0.06] my-5" />
            <ul className="flex flex-col gap-3 list-none p-0 mb-7">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2.5 text-sm text-slate-300">
                  <span className="text-sky-400 shrink-0">
                    <CheckIcon />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <Link
              to={routes.signup}
              className={`block w-full py-3.5 rounded-xl text-[15px] font-bold text-center no-underline transition-all duration-200 hover:-translate-y-px ${
                plan.highlight
                  ? 'border-none bg-sky-400 text-[#0a0d14] hover:bg-sky-300'
                  : 'border border-white/12 bg-transparent text-[#e8edf5] hover:border-sky-400/40 hover:bg-sky-400/[0.06]'
              }`}
            >
              {plan.cta}
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
