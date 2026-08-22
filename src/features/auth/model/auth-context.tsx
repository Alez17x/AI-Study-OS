import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { User } from '@/entities/user'
import type { AuthSession, LoginInput, SignupInput } from './types'
import { clearSession, loadSession, saveSession } from './auth-storage'
import { apiLogin, apiLogout, apiSignup, ApiError } from '@/shared/api'

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (input: LoginInput) => Promise<void>
  signup: (input: SignupInput) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => loadSession())
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async ({ email, password }: LoginInput) => {
    setIsLoading(true)
    try {
      const data = await apiLogin({ email, password })
      const next: AuthSession = { token: data.token, user: data.user }
      saveSession(next)
      setSession(next)
    } catch (err) {
      if (err instanceof ApiError) throw new Error(err.message)
      throw new Error('No se pudo conectar con el servidor. ¿Está la API en marcha?')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const signup = useCallback(async ({ name, email, password }: SignupInput) => {
    setIsLoading(true)
    try {
      const data = await apiSignup({ name, email, password })
      const next: AuthSession = { token: data.token, user: data.user }
      saveSession(next)
      setSession(next)
    } catch (err) {
      if (err instanceof ApiError) throw new Error(err.message)
      throw new Error('No se pudo conectar con el servidor. ¿Está la API en marcha?')
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(() => {
    void apiLogout().catch(() => undefined)
    clearSession()
    setSession(null)
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user: session?.user ?? null,
      isAuthenticated: Boolean(session),
      isLoading,
      login,
      signup,
      logout,
    }),
    [session, isLoading, login, signup, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider')
  return ctx
}
