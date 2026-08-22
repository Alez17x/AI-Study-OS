import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Card } from '@/shared/ui/card'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { EmptyState } from '@/shared/ui/empty-state'
import type { Subject } from '@/entities/subject'
import {
  apiListSubjects,
  apiCreateSubject,
  apiUpdateSubject,
  apiDeleteSubject,
  ApiError,
} from '@/shared/api'
import { formatDate } from '@/shared/lib'
import { useDocumentTitle } from '@/app/useDocumentTitle'

export function SubjectsPage() {
  useDocumentTitle('Materias')
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { subjects: list } = await apiListSubjects()
      setSubjects(list)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudieron cargar las materias')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  async function onCreate(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    setSaving(true)
    try {
      const { subject } = await apiCreateSubject({ name: name.trim() })
      setSubjects((prev) => [...prev, subject])
      setName('')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo crear')
    } finally {
      setSaving(false)
    }
  }

  async function onProgress(id: string, progress: number) {
    try {
      const { subject } = await apiUpdateSubject(id, { progress })
      setSubjects((prev) => prev.map((s) => (s.id === id ? subject : s)))
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo actualizar')
    }
  }

  async function onExam(id: string, nextExam: string) {
    try {
      const { subject } = await apiUpdateSubject(id, { nextExam: nextExam || undefined })
      setSubjects((prev) => prev.map((s) => (s.id === id ? subject : s)))
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo actualizar el examen')
    }
  }

  async function onDelete(id: string) {
    try {
      await apiDeleteSubject(id)
      setSubjects((prev) => prev.filter((s) => s.id !== id))
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo eliminar')
    }
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-5">
      <p className="text-slate-500 text-sm m-0">
        Organiza tus espacios de estudio, progreso y fechas de examen.
      </p>

      <Card padding="sm">
        <form onSubmit={onCreate} className="flex flex-col sm:flex-row gap-3">
          <Input
            name="subject-name"
            placeholder="Nueva materia (ej. Cálculo II)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-label="Nombre de materia"
          />
          <Button type="submit" disabled={saving || !name.trim()} className="shrink-0">
            {saving ? 'Guardando…' : 'Añadir'}
          </Button>
        </form>
      </Card>

      {error && (
        <p className="text-sm text-red-400 m-0" role="alert">
          {error}
        </p>
      )}

      {loading ? (
        <p className="text-slate-500 text-sm">Cargando…</p>
      ) : subjects.length === 0 ? (
        <EmptyState
          icon="📚"
          title="Sin materias aún"
          description="Crea tu primera materia para organizar tareas, recursos y progreso."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {subjects.map((s) => (
            <Card key={s.id}>
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className={`text-base font-bold m-0 ${s.color}`}>{s.name}</h3>
                <button
                  type="button"
                  onClick={() => void onDelete(s.id)}
                  className="text-xs text-slate-500 hover:text-red-300 cursor-pointer border-none bg-transparent"
                >
                  Eliminar
                </button>
              </div>
              <label className="block text-xs text-slate-500 mb-1">
                Progreso: {s.progress}%
              </label>
              <input
                type="range"
                min={0}
                max={100}
                value={s.progress}
                onChange={(e) => void onProgress(s.id, Number(e.target.value))}
                className="w-full mb-3 accent-sky-400"
                aria-label={`Progreso de ${s.name}`}
              />
              <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden mb-3">
                <div className="h-full bg-sky-400 rounded-full" style={{ width: `${s.progress}%` }} />
              </div>
              <label className="block text-xs text-slate-500 mb-1">Próximo examen</label>
              <input
                type="date"
                value={s.nextExam?.slice(0, 10) ?? ''}
                onChange={(e) => void onExam(s.id, e.target.value)}
                className="w-full rounded-lg border border-white/[0.08] bg-[#0a0d14] px-3 py-2 text-sm text-[#e8edf5]"
              />
              {s.nextExam && (
                <p className="text-xs text-slate-500 m-0 mt-2">{formatDate(s.nextExam, 'short')}</p>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
