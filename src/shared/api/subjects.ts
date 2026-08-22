import { api } from './client'
import type { Subject } from '@/entities/subject'

export function apiListSubjects() {
  return api<{ subjects: Subject[] }>('/subjects')
}

export function apiCreateSubject(body: { name: string; progress?: number; nextExam?: string }) {
  return api<{ subject: Subject }>('/subjects', { method: 'POST', body: JSON.stringify(body) })
}

export function apiUpdateSubject(id: string, body: Partial<{ name: string; progress: number; nextExam: string }>) {
  return api<{ subject: Subject }>(`/subjects/${id}`, { method: 'PATCH', body: JSON.stringify(body) })
}

export function apiDeleteSubject(id: string) {
  return api<{ ok: boolean }>(`/subjects/${id}`, { method: 'DELETE' })
}
