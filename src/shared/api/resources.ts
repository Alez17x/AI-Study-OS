import { api } from './client'

export type ApiResource = {
  id: string
  userId?: string
  subjectId?: string
  title: string
  type: 'pdf' | 'link' | 'note' | 'image'
  url?: string
  createdAt?: string
}

export function apiListResources() {
  return api<{ resources: ApiResource[] }>('/resources')
}

export function apiCreateResource(body: {
  title: string
  type: ApiResource['type']
  url?: string
  subjectId?: string
}) {
  return api<{ resource: ApiResource }>('/resources', {
    method: 'POST',
    body: JSON.stringify(body),
  })
}

export function apiDeleteResource(id: string) {
  return api<{ ok: boolean }>(`/resources/${id}`, { method: 'DELETE' })
}
