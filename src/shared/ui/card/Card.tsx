import type { HTMLAttributes, ReactNode } from 'react'

type CardProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  padding?: 'sm' | 'md' | 'lg'
}

const pad = { sm: 'p-4', md: 'p-6', lg: 'p-8' }

export function Card({ children, padding = 'md', className = '', ...rest }: CardProps) {
  return (
    <div
      className={['bg-[#111520] border border-white/[0.06] rounded-2xl', pad[padding], className].join(' ')}
      {...rest}
    >
      {children}
    </div>
  )
}
