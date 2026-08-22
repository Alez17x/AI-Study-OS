import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { User } from '@/entities/user'
import type { LoginInput, SignupInput } from './types'
import { supabase } from '@/shared/lib/supabase'

type AuthContextValue = {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (input: LoginInput) => Promise<void>
  signup: (input: SignupInput) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

async function fetchProfile(userId: string): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id, name, email, plan, created_at')
      .eq('id', userId)
      .single()

    if (error) {
      console.error('Error fetching profile:', error)
      return null
    }

    if (!data) return null

    return {
      id: data.id,
      name: data.name || '',
      email: data.email || '',
      plan: data.plan === 'xyron' ? 'xyron' : 'free',
      createdAt: new Date(data.created_at),
    }
  } catch (error) {
    console.error('Error in fetchProfile:', error)
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const handleAuthStateChange = useCallback(async (session: any) => {
    try {
      if (session?.user) {
        const profile = await fetchProfile(session.user.id)
        setUser(profile)
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Error handling auth state change:', error)
      setUser(null)
    }
  }, [])

  useEffect(() => {
    let subscription: any = null

    const initializeAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        
        if (session?.user) {
          const profile = await fetchProfile(session.user.id)
          setUser(profile)
        }
      } catch (error) {
        console.error('Error initializing auth:', error)
      } finally {
        setIsLoading(false)
      }

      const { data: authData } = supabase.auth.onAuthStateChange(
        (_event, session) => {
          handleAuthStateChange(session)
        }
      )
      
      subscription = authData?.subscription || null
    }

    initializeAuth()

    return () => {
      if (subscription && typeof subscription.unsubscribe === 'function') {
        subscription.unsubscribe()
      }
    }
  }, [handleAuthStateChange])

  const login = useCallback(async ({ email, password }: LoginInput) => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ 
        email, 
        password 
      })
      
      if (error) {
        throw new Error(error.message)
      }
      
      if (data.user) {
        const profile = await fetchProfile(data.user.id)
        setUser(profile)
      }
    } catch (error) {
      console.error('Login error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const signup = useCallback(async ({ name, email, password }: SignupInput) => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { 
          data: { name } 
        },
      })
      
      if (error) {
        throw new Error(error.message)
      }
      
      if (data.user) {
        const profile = await fetchProfile(data.user.id)
        setUser(profile)
      }
    } catch (error) {
      console.error('Signup error:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await supabase.auth.signOut()
      setUser(null)
    } catch (error) {
      console.error('Logout error:', error)
      throw error
    }
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      signup,
      logout,
    }),
    [user, isLoading, login, signup, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider')
  }
  return ctx
}