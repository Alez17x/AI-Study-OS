import { useEffect } from 'react'

const fullFmt = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short', year: 'numeric' })
const shortFmt = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' })

function parseDate(value: string) {
  const d = new Date(value.includes('T') ? value : `${value}T12:00:00`)
  return Number.isNaN(d.getTime()) ? null : d
}

export function formatDate(value: string, style: 'full' | 'short' = 'full') {
  const d = parseDate(value)
  if (!d) return value
  return (style === 'short' ? shortFmt : fullFmt).format(d)
}

export function formatRelativeDue(isoDate: string) {
  const d = parseDate(isoDate)
  if (!d) return isoDate
  const today = new Date()
  today.setHours(12, 0, 0, 0)
  d.setHours(12, 0, 0, 0)
  const diff = Math.round((d.getTime() - today.getTime()) / 86_400_000)
  if (diff === 0) return 'Hoy'
  if (diff === 1) return 'Mañana'
  if (diff === -1) return 'Ayer'
  if (diff > 1 && diff < 7) return `En ${diff} días`
  if (diff < 0) return `Hace ${Math.abs(diff)} días`
  return formatDate(isoDate, 'short')
}

export function useDocumentTitle(title: string) {
  useEffect(() => {
    const prev = document.title
    document.title = title.includes('NuwelTash') ? title : `${title} · NuwelTash`
    return () => {
      document.title = prev
    }
  }, [title])
}

export const SUBJECT_COLORS = [
  'text-sky-400',
  'text-violet-400',
  'text-emerald-400',
  'text-orange-400',
  'text-pink-400',
  'text-amber-400',
]
