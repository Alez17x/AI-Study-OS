import { api } from './client'

export function apiLyraChat(message: string) {
  return api<{ reply: string; meta: { subjects: number; openTasks: number; plan: string; engine: string } }>(
    '/lyra/chat',
    { method: 'POST', body: JSON.stringify({ message }) },
  )
}
