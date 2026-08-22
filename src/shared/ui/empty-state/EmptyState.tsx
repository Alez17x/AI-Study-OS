import type { ReactNode } from 'react'

type EmptyStateProps = {
  icon?: string
  title: string
  description?: string
  action?: ReactNode
}

export function EmptyState({ icon = '📭', title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center text-center py-14 px-6">
      <span className="text-3xl mb-3" aria-hidden="true">
        {icon}
      </span>
      <h3 className="text-base font-bold text-[#e8edf5] m-0 mb-1">{title}</h3>
      {description && <p className="text-sm text-slate-500 m-0 max-w-sm leading-relaxed">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
