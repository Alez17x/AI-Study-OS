// src/features/auth/index.ts
export { AuthProvider, useAuth } from './model/auth-context'  // <-- Agregar useAuth
export { LoginForm } from './ui/LoginForm'
export { SignupForm } from './ui/SignupForm'
export type { LoginInput, SignupInput, AuthSession } from './model/types'