import { useState, type FormEvent } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { routes } from '@/shared/config/routes'
import { useAuth } from '../model/auth-context'

export function LoginForm() {
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as { from?: string } | null)?.from ?? routes.app.dashboard
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    try {
      await login({ email, password })
      navigate(from, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo iniciar sesión')
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 w-full" noValidate>
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="tu@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        label="Contraseña"
        name="password"
        type="password"
        autoComplete="current-password"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && (
        <p className="text-sm text-red-400 m-0" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" fullWidth size="lg" disabled={isLoading}>
        {isLoading ? 'Entrando…' : 'Iniciar sesión'}
      </Button>
      <p className="text-sm text-slate-500 text-center m-0">
        ¿No tienes cuenta?{' '}
        <Link to={routes.signup} className="text-sky-400 no-underline hover:underline">
          Regístrate gratis
        </Link>
      </p>
    </form>
  )
}
