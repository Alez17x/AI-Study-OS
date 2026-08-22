import type { StatItem, DashCard } from './types'

export const stats: StatItem[] = [
  { value: '50K+', label: 'Estudiantes activos' },
  { value: '1,200+', label: 'Cursos disponibles' },
  { value: '96%', label: 'Tasa de satisfacción' },
  { value: '4.9★', label: 'Valoración media' },
]

export const barHeights = [40, 65, 50, 80, 70, 90, 55]

export const barDays = ['L', 'M', 'X', 'J', 'V', 'S', 'D'] as const

export const dashCards: DashCard[] = [
  { label: 'Horas hoy', value: '3h 20m', color: 'text-sky-400' },
  { label: 'Racha actual', value: '14 días 🔥', color: 'text-orange-400' },
  { label: 'Temas completados', value: '8 / 12', color: 'text-violet-400' },
  { label: 'Próxima meta', value: 'Mañana', color: 'text-emerald-400' },
]

export const aboutBullets = [
  'Organiza, estudia y progresa desde una única plataforma.',
  'Herramientas inteligentes para planificar, analizar y mejorar tu aprendizaje.',
  'Empieza gratis y desbloquea funciones avanzadas cuando las necesites.',
] as const
