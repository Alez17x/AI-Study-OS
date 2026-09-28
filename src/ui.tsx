import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

const buttonVariant: Record<ButtonVariant, string> = {
  primary: 'border-none bg-sky-400 text-[#0a0d14] hover:bg-sky-300 font-bold',
  secondary:
    'border border-sky-400/30 bg-transparent text-[#e8edf5] hover:border-sky-400 hover:text-sky-400 font-medium',
  ghost:
    'border border-white/12 bg-white/[0.04] text-[#e8edf5] hover:border-sky-400/40 hover:bg-sky-400/[0.06] font-semibold',
  danger: 'border border-red-400/30 bg-transparent text-red-300 hover:bg-red-400/10 font-medium',
}

const buttonSize: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-1.5 text-[13px] rounded-lg',
  md: 'px-[18px] py-2 text-sm rounded-lg',
  lg: 'px-7 py-3.5 text-[15px] rounded-xl',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth,
  className = '',
  type = 'button',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  children: ReactNode
}) {
  return (
    <button
      type={type}
      className={[
        'inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-200',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        buttonVariant[variant],
        buttonSize[size],
        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...rest}
    >
      {children}
    </button>
  )
}

const pad = { sm: 'p-4', md: 'p-6', lg: 'p-8' }

export function Card({
  children,
  padding = 'md',
  className = '',
  ...rest
}: HTMLAttributes<HTMLDivElement> & { padding?: 'sm' | 'md' | 'lg' }) {
  return (
    <div
      className={['bg-[#111520] border border-white/[0.06] rounded-2xl', pad[padding], className].join(' ')}
      {...rest}
    >
      {children}
    </div>
  )
}

export function Input({
  label,
  error,
  hint,
  id,
  className = '',
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & { label?: string; error?: string; hint?: string }) {
  const inputId = id ?? rest.name
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-slate-300">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={[
          'w-full rounded-xl border bg-[#111520] px-4 py-3 text-sm text-[#e8edf5]',
          'placeholder:text-slate-600 outline-none transition-colors duration-200',
          error ? 'border-red-400/50 focus:border-red-400' : 'border-white/[0.08] focus:border-sky-400/50',
          className,
        ].join(' ')}
        {...rest}
      />
      {error && <p className="text-xs text-red-400 m-0">{error}</p>}
      {!error && hint && <p className="text-xs text-slate-500 m-0">{hint}</p>}
    </div>
  )
}

export function EmptyState({
  icon = '📭',
  title,
  description,
}: {
  icon?: string
  title: string
  description?: string
}) {
  return (
    <div className="flex flex-col items-center text-center py-14 px-6">
      <span className="text-3xl mb-3" aria-hidden="true">
        {icon}
      </span>
      <h3 className="text-base font-bold text-[#e8edf5] m-0 mb-1">{title}</h3>
      {description && <p className="text-sm text-slate-500 m-0 max-w-sm leading-relaxed">{description}</p>}
    </div>
  )
}

export function GraduationIcon({ className }: { className?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 3L1 9L12 15L21 10.09V17H23V9L12 3Z" fill="currentColor" />
      <path d="M5 13.18V17.18L12 21L19 17.18V13.18L12 17L5 13.18Z" fill="currentColor" />
    </svg>
  )
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M20 6L9 17L4 12"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MenuIcon({ open }: { open: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center gap-[5px] w-5 h-5" aria-hidden="true">
      <span
        className={`block w-[18px] h-[2px] rounded-sm transition-all duration-200 ${
          open ? 'bg-sky-400 translate-y-[7px] rotate-45' : 'bg-slate-400'
        }`}
      />
      <span
        className={`block w-[18px] h-[2px] rounded-sm transition-all duration-200 ${
          open ? 'opacity-0' : 'bg-slate-400'
        }`}
      />
      <span
        className={`block w-[18px] h-[2px] rounded-sm transition-all duration-200 ${
          open ? 'bg-sky-400 -translate-y-[7px] -rotate-45' : 'bg-slate-400'
        }`}
      />
    </div>
  )
}

export function BrandMark({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9'
  return (
    <div
      className={`${box} rounded-full bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-[#0a0d14]`}
    >
      <GraduationIcon />
    </div>
  )
}

export const fieldClass =
  'w-full rounded-xl border border-white/[0.08] bg-[#111520] px-4 py-3 text-sm text-[#e8edf5]'
