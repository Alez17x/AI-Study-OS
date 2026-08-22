import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size = 'sm' | 'md' | 'lg'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  children: ReactNode
  fullWidth?: boolean
}

const variantClass: Record<Variant, string> = {
  primary: 'border-none bg-sky-400 text-[#0a0d14] hover:bg-sky-300 font-bold',
  secondary:
    'border border-sky-400/30 bg-transparent text-[#e8edf5] hover:border-sky-400 hover:text-sky-400 font-medium',
  ghost:
    'border border-white/12 bg-white/[0.04] text-[#e8edf5] hover:border-sky-400/40 hover:bg-sky-400/[0.06] font-semibold',
  danger: 'border border-red-400/30 bg-transparent text-red-300 hover:bg-red-400/10 font-medium',
}

const sizeClass: Record<Size, string> = {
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
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-200',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variantClass[variant],
        sizeClass[size],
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
