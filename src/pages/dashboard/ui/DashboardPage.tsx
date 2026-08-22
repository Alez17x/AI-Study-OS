import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '@/shared/ui/card'
import { Button } from '@/shared/ui/button'
import type { Subject } from '@/entities/subject'
import type { Task } from '@/entities/task'
import { apiListSubjects, apiListTasks, ApiError } from '@/shared/api'
import { routes } from '@/shared/config/routes'
import { useAuth } from '@/features/auth'
import { formatRelativeDue } from '@/shared/lib'
import { useDocumentTitle } from '@/app/useDocumentTitle'

const priorityLabel = { high: 'Alta', medium: 'Media', low: 'Baja' } as const
const priorityColor = {
  high: 'text-orange-400 bg-orange-400/10',
  medium: 'text-sky-400 bg-sky-400/10',
  low: 'text-slate-400 bg-white/[0.04]',
} as const

export function DashboardPage() {
  useDocumentTitle('Dashboard')
  const { user } = useAuth()
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [s, t] = await Promise.all([apiListSubjects(), apiListTasks()])
      setSubjects(s.subjects)
      setTasks(t.tasks)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Error al cargar el dashboard')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  const pending = tasks.filter((t) => t.status !== 'done')
  const doneCount = tasks.filter((t) => t.status === 'done').length
  const avgProgress =
    subjects.length === 0
      ? 0
      : Math.round(subjects.reduce((acc, s) => acc + s.progress, 0) / subjects.length)
  const weeklyGoal = Math.min(100, Math.round((doneCount / Math.max(tasks.length, 1)) * 100))
  const openHigh = pending.filter((t) => t.priority === 'high').length
  const firstName = user?.name?.split(' ')[0] ?? 'estudiante'
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Buenos días' : hour < 19 ? 'Buenas tardes' : 'Buenas noches'

  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-6">
      <div>
        <h2 className="text-xl sm:text-2xl font-extrabold m-0 mb-1">
          {greeting}, {firstName}
        </h2>
        <p className="text-slate-500 text-sm m-0">
          Resumen en vivo desde tu cuenta
          {user?.plan === 'xyron' ? ' · Xyron' : ''}.
        </p>
      </div>

      {error && (
        <p className="text-sm text-red-400 m-0" role="alert">
          {error} — ¿está corriendo la API? (`cd server && npm run dev`)
        </p>
      )}

      {loading ? (
        <p className="text-slate-500 text-sm">Cargando dashboard…</p>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { label: 'Tareas pendientes', value: String(pending.length), color: 'text-sky-400' },
              { label: 'Completadas', value: String(doneCount), color: 'text-emerald-400' },
              { label: 'Materias activas', value: String(subjects.length), color: 'text-violet-400' },
              { label: 'Progreso medio', value: `${avgProgress}%`, color: 'text-orange-400' },
              { label: 'Meta semanal', value: `${weeklyGoal}%`, color: 'text-sky-300' },
              { label: 'Prioridad alta', value: String(openHigh), color: 'text-orange-300' },
            ].map((m) => (
              <Card key={m.label} padding="sm" className="text-center sm:text-left sm:px-5">
                <div className={`text-2xl font-extrabold tracking-tight ${m.color}`}>{m.value}</div>
                <div className="text-[12px] text-slate-500 mt-1">{m.label}</div>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold m-0">Tareas próximas</h3>
                <Link to={routes.app.tasks} className="text-sky-400 text-sm no-underline hover:underline">
                  Ver todas
                </Link>
              </div>
              {pending.length === 0 ? (
                <p className="text-sm text-slate-500 m-0">No hay tareas pendientes.</p>
              ) : (
                <ul className="list-none p-0 m-0 flex flex-col gap-3">
                  {pending.slice(0, 4).map((t) => (
                    <li
                      key={t.id}
                      className="flex items-start justify-between gap-3 border-b border-white/[0.05] pb-3 last:border-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium m-0 text-[#e8edf5] truncate">{t.title}</p>
                        <p className="text-xs text-slate-500 m-0 mt-0.5">
                          {t.subjectName} · {formatRelativeDue(t.dueDate)}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${priorityColor[t.priority]}`}
                      >
                        {priorityLabel[t.priority]}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>

            <Card>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold m-0">Materias</h3>
                <Link
                  to={routes.app.subjects}
                  className="text-sky-400 text-sm no-underline hover:underline"
                >
                  Ver todas
                </Link>
              </div>
              {subjects.length === 0 ? (
                <p className="text-sm text-slate-500 m-0">Crea tu primera materia para ver progreso aquí.</p>
              ) : (
                <ul className="list-none p-0 m-0 flex flex-col gap-4">
                  {subjects.map((s) => (
                    <li key={s.id}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className={`font-medium ${s.color}`}>{s.name}</span>
                        <span className="text-slate-500 tabular-nums">{s.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-sky-400 to-violet-400 rounded-full"
                          style={{ width: `${s.progress}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>

          <Card className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between bg-gradient-to-br from-sky-400/10 to-violet-400/[0.06] border-sky-400/20">
            <div>
              <h3 className="text-base font-bold m-0 mb-1">Habla con Lyra</h3>
              <p className="text-sm text-slate-400 m-0">
                Usa el contexto de tus materias y tareas. Xyron es el núcleo premium (más adelante).
              </p>
            </div>
            <Link to={routes.app.lyra} className="shrink-0">
              <Button size="md">Abrir Lyra</Button>
            </Link>
          </Card>
        </>
      )}
    </div>
  )
}
