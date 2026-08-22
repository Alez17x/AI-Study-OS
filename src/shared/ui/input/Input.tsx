import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
  hint?: string
}

export function Input({ label, error, hint, id, className = '', ...rest }: InputProps) {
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
