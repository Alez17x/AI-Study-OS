import { api } from './client'

export type ApiUser = {
  id: string
  name: string
  email: string
  plan: 'free' | 'xyron'
  createdAt: string
}

export type AuthResponse = { token: string; user: ApiUser }

export function apiSignup(body: { name: string; email: string; password: string }) {
  return api<AuthResponse>('/auth/signup', {
    method: 'POST',
    body: JSON.stringify(body),
    auth: false,
  })
}

export function apiLogin(body: { email: string; password: string }) {
  return api<AuthResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(body),
    auth: false,
  })
}

export function apiLogout() {
  return api<{ ok: boolean }>('/auth/logout', { method: 'POST' })
}

export function apiMe() {
  return api<{ user: ApiUser }>('/auth/me')
}
