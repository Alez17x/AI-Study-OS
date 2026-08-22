import type { Subject } from './types'

/** Datos de demostración — se sustituirán por API/local store real. */
export const mockSubjects: Subject[] = [
  { id: 's1', name: 'Cálculo II', color: 'text-sky-400', progress: 72, nextExam: '2026-09-05' },
  { id: 's2', name: 'Física', color: 'text-violet-400', progress: 45, nextExam: '2026-08-28' },
  { id: 's3', name: 'Historia', color: 'text-emerald-400', progress: 88 },
  { id: 's4', name: 'Programación', color: 'text-orange-400', progress: 60, nextExam: '2026-09-12' },
]
