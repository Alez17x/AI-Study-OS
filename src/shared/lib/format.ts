const dateFormatter = new Intl.DateTimeFormat('es', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
})

const shortDateFormatter = new Intl.DateTimeFormat('es', {
  day: 'numeric',
  month: 'short',
})

/** Fecha ISO (YYYY-MM-DD o full ISO) → texto local es */
export function formatDate(value: string, style: 'full' | 'short' = 'full') {
  const d = new Date(value.includes('T') ? value : `${value}T12:00:00`)
  if (Number.isNaN(d.getTime())) return value
  return (style === 'short' ? shortDateFormatter : dateFormatter).format(d)
}

export function formatRelativeDue(isoDate: string) {
  const d = new Date(isoDate.includes('T') ? isoDate : `${isoDate}T12:00:00`)
  if (Number.isNaN(d.getTime())) return isoDate
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  d.setHours(12, 0, 0, 0)
  const diffDays = Math.round((d.getTime() - today.getTime()) / 86_400_000)
  if (diffDays === 0) return 'Hoy'
  if (diffDays === 1) return 'Mañana'
  if (diffDays === -1) return 'Ayer'
  if (diffDays > 1 && diffDays < 7) return `En ${diffDays} días`
  if (diffDays < 0) return `Hace ${Math.abs(diffDays)} días`
  return formatDate(isoDate, 'short')
}
