import { useCallback, useEffect, useState } from 'react'
import { Card } from '@/shared/ui/card'
import { EmptyState } from '@/shared/ui/empty-state'
import { apiListTasks, apiListSubjects, ApiError } from '@/shared/api'
import { formatDate, formatRelativeDue } from '@/shared/lib'
import { useDocumentTitle } from '@/app/useDocumentTitle'

type CalEvent = {
  id: string
  date: string
  title: string
  kind: 'Tarea' | 'Examen'
}

export function CalendarPage() {
  useDocumentTitle('Calendario')
  const [events, setEvents] = useState<CalEvent[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [t, s] = await Promise.all([apiListTasks(), apiListSubjects()])
      const fromTasks: CalEvent[] = t.tasks.map((task) => ({
        id: task.id,
        date: task.dueDate,
        title: task.title,
        kind: 'Tarea',
      }))
      const fromExams: CalEvent[] = s.subjects
        .filter((sub) => sub.nextExam)
        .map((sub) => ({
          id: `ex-${sub.id}`,
          date: sub.nextExam!,
          title: `Examen: ${sub.name}`,
          kind: 'Examen',
        }))
      setEvents(
        [...fromTasks, ...fromExams].sort((a, b) => a.date.localeCompare(b.date)),
      )
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo cargar el calendario')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  return (
    <div className="max-w-3xl mx-auto flex flex-col gap-4">
      <p className="text-slate-500 text-sm m-0">
        Fechas de tareas y exámenes de tus materias. Vista lista — el calendario mensual llegará después.
      </p>
      {error && (
        <p className="text-sm text-red-400 m-0" role="alert">
          {error}
        </p>
      )}
      {loading ? (
        <p className="text-slate-500 text-sm">Cargando…</p>
      ) : events.length === 0 ? (
        <EmptyState
          icon="📅"
          title="Sin fechas"
          description="Cuando tengas tareas con vencimiento o exámenes en materias, aparecerán aquí."
        />
      ) : (
        events.map((e) => (
          <Card key={e.id} padding="sm" className="flex items-center gap-4">
            <div className="w-20 shrink-0 text-center">
              <div className="text-xs text-slate-400">{formatDate(e.date, 'short')}</div>
              <div className="text-[11px] text-sky-400 font-semibold uppercase mt-0.5">{e.kind}</div>
              <div className="text-[10px] text-slate-600 mt-0.5">{formatRelativeDue(e.date)}</div>
            </div>
            <p className="text-sm font-medium m-0">{e.title}</p>
          </Card>
        ))
      )}
    </div>
  )
}
