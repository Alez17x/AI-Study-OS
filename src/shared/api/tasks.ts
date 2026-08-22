import { api } from './client'
import type { Task } from '@/entities/task'

export type ApiTask = Task & { subjectId: string }

export function apiListTasks() {
  return api<{ tasks: ApiTask[] }>('/tasks')
}

export function apiCreateTask(body: {
  title: string
  subjectId: string
  dueDate: string
  status?: Task['status']
  priority?: Task['priority']
}) {
  return api<{ task: ApiTask }>('/tasks', { method: 'POST', body: JSON.stringify(body) })
}

export function apiUpdateTask(
  id: string,
  body: Partial<{ title: string; subjectId: string; dueDate: string; status: Task['status']; priority: Task['priority'] }>,
) {
  return api<{ task: ApiTask }>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(body) })
}

export function apiDeleteTask(id: string) {
  return api<{ ok: boolean }>(`/tasks/${id}`, { method: 'DELETE' })
}
