import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Card } from '@/shared/ui/card'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { EmptyState } from '@/shared/ui/empty-state'
import type { Task } from '@/entities/task'
import type { Subject } from '@/entities/subject'
import {
  apiListTasks,
  apiCreateTask,
  apiUpdateTask,
  apiDeleteTask,
  apiListSubjects,
  ApiError,
} from '@/shared/api'
import { formatRelativeDue } from '@/shared/lib'
import { useDocumentTitle } from '@/app/useDocumentTitle'

const statusLabel = { todo: 'Por hacer', doing: 'En curso', done: 'Hecha' } as const
const statusClass = {
  todo: 'bg-slate-500/15 text-slate-300',
  doing: 'bg-sky-400/15 text-sky-400',
  done: 'bg-emerald-400/15 text-emerald-400',
} as const

export function TasksPage() {
  useDocumentTitle('Tareas')
  const [tasks, setTasks] = useState<Task[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [t, s] = await Promise.all([apiListTasks(), apiListSubjects()])
      setTasks(t.tasks)
      setSubjects(s.subjects)
      if (!subjectId && s.subjects[0]) setSubjectId(s.subjects[0].id)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudieron cargar las tareas')
    } finally {
      setLoading(false)
    }
  }, [subjectId])

  useEffect(() => {
    void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function onCreate(e: FormEvent) {
    e.preventDefault()
    if (!title.trim() || !subjectId || !dueDate) return
    setSaving(true)
    try {
      const { task } = await apiCreateTask({ title: title.trim(), subjectId, dueDate })
      setTasks((prev) => [...prev, task])
      setTitle('')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo crear la tarea')
    } finally {
      setSaving(false)
    }
  }

  async function cycleStatus(task: Task) {
    const order: Task['status'][] = ['todo', 'doing', 'done']
    const next = order[(order.indexOf(task.status) + 1) % order.length]
    try {
      const { task: updated } = await apiUpdateTask(task.id, { status: next })
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo actualizar')
    }
  }

  async function onDelete(id: string) {
    try {
      await apiDeleteTask(id)
      setTasks((prev) => prev.filter((t) => t.id !== id))
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo eliminar')
    }
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-4">
      <p className="text-slate-500 text-sm m-0">
        Crea y gestiona tareas vinculadas a tus materias. Clic en el estado para avanzar el ciclo.
      </p>

      <Card padding="sm">
        {subjects.length === 0 ? (
          <p className="text-sm text-slate-500 m-0">Primero crea una materia para poder añadir tareas.</p>
        ) : (
          <form onSubmit={onCreate} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <Input
              name="task-title"
              placeholder="Título de la tarea"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="sm:col-span-2"
            />
            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="w-full rounded-xl border border-white/[0.08] bg-[#111520] px-4 py-3 text-sm text-[#e8edf5]"
              aria-label="Materia"
            >
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            <Input name="due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            <Button type="submit" disabled={saving || !title.trim() || !dueDate} className="sm:col-span-4 sm:w-auto sm:justify-self-start">
              {saving ? 'Guardando…' : 'Añadir tarea'}
            </Button>
          </form>
        )}
      </Card>

      {error && (
        <p className="text-sm text-red-400 m-0" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-slate-500 text-sm">Cargando…</p>
      ) : tasks.length === 0 ? (
        <EmptyState icon="✅" title="Sin tareas" description="Añade una tarea para empezar a organizar tu semana." />
      ) : (
        tasks.map((t) => (
          <Card
            key={t.id}
            padding="sm"
            className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 justify-between"
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold m-0 truncate">{t.title}</p>
              <p className="text-xs text-slate-500 m-0 mt-0.5">
                {t.subjectName} · {formatRelativeDue(t.dueDate)}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs shrink-0">
              <button
                type="button"
                onClick={() => void cycleStatus(t)}
                className={`px-2.5 py-1 rounded-full font-medium border-none cursor-pointer ${statusClass[t.status]}`}
              >
                {statusLabel[t.status]}
              </button>
              <button
                type="button"
                onClick={() => void onDelete(t.id)}
                className="text-slate-500 hover:text-red-300 cursor-pointer border-none bg-transparent text-xs"
              >
                Eliminar
              </button>
            </div>
          </Card>
        ))
      )}
    </div>
  )
}
