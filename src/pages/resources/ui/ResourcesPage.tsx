import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Card } from '@/shared/ui/card'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { EmptyState } from '@/shared/ui/empty-state'
import {
  apiListResources,
  apiCreateResource,
  apiDeleteResource,
  apiListSubjects,
  type ApiResource,
  ApiError,
} from '@/shared/api'
import type { Subject } from '@/entities/subject'
import { useDocumentTitle } from '@/app/useDocumentTitle'

const typeLabel = { pdf: 'PDF', link: 'Enlace', note: 'Nota', image: 'Imagen' } as const

export function ResourcesPage() {
  useDocumentTitle('Recursos')
  const [resources, setResources] = useState<ApiResource[]>([])
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [type, setType] = useState<ApiResource['type']>('link')
  const [url, setUrl] = useState('')
  const [subjectId, setSubjectId] = useState('')
  const [saving, setSaving] = useState(false)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [r, s] = await Promise.all([apiListResources(), apiListSubjects()])
      setResources(r.resources)
      setSubjects(s.subjects)
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudieron cargar los recursos')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
  }, [load])

  async function onCreate(e: FormEvent) {
    e.preventDefault()
    if (!title.trim()) return
    setSaving(true)
    try {
      const { resource } = await apiCreateResource({
        title: title.trim(),
        type,
        url: url.trim() || undefined,
        subjectId: subjectId || undefined,
      })
      setResources((prev) => [...prev, resource])
      setTitle('')
      setUrl('')
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo guardar')
    } finally {
      setSaving(false)
    }
  }

  async function onDelete(id: string) {
    try {
      await apiDeleteResource(id)
      setResources((prev) => prev.filter((r) => r.id !== id))
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'No se pudo eliminar')
    }
  }

  return (
    <div className="max-w-5xl mx-auto flex flex-col gap-4">
      <p className="text-slate-500 text-sm m-0">
        Centraliza apuntes, enlaces y materiales de estudio en un solo lugar.
      </p>

      <Card padding="sm">
        <form onSubmit={onCreate} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            name="res-title"
            placeholder="Título del recurso"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as ApiResource['type'])}
            className="w-full rounded-xl border border-white/[0.08] bg-[#111520] px-4 py-3 text-sm text-[#e8edf5]"
            aria-label="Tipo"
          >
            <option value="link">Enlace</option>
            <option value="pdf">PDF / documento</option>
            <option value="note">Nota</option>
            <option value="image">Imagen</option>
          </select>
          <Input
            name="res-url"
            placeholder="URL (opcional)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="w-full rounded-xl border border-white/[0.08] bg-[#111520] px-4 py-3 text-sm text-[#e8edf5]"
            aria-label="Materia"
          >
            <option value="">Sin materia</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <Button type="submit" disabled={saving || !title.trim()} className="sm:col-span-2 sm:w-auto sm:justify-self-start">
            {saving ? 'Guardando…' : 'Añadir recurso'}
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
      ) : resources.length === 0 ? (
        <EmptyState
          icon="🗂️"
          title="Sin recursos"
          description="Guarda enlaces, apuntes o referencias para encontrarlos cuando estudies."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {resources.map((r) => {
            const subjectName = subjects.find((s) => s.id === r.subjectId)?.name
            return (
              <Card key={r.id} padding="sm">
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold text-sky-400 uppercase tracking-wide">
                    {typeLabel[r.type]}
                  </span>
                  <button
                    type="button"
                    onClick={() => void onDelete(r.id)}
                    className="text-xs text-slate-500 hover:text-red-300 border-none bg-transparent cursor-pointer"
                  >
                    Eliminar
                  </button>
                </div>
                <h3 className="text-sm font-semibold m-0 mt-1 mb-1">{r.title}</h3>
                {subjectName && <p className="text-xs text-slate-500 m-0 mb-2">{subjectName}</p>}
                {r.url && (
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-sky-400 no-underline hover:underline break-all"
                  >
                    Abrir enlace
                  </a>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
