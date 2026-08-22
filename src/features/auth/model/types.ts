import type { User } from '@/entities/user'

export type AuthSession = {
  user: User
  token: string
}

export type LoginInput = {
  email: string
  password: string
}

export type SignupInput = {
  name: string
  email: string
  password: string
}
