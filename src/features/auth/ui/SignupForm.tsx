import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/shared/ui/button'
import { Input } from '@/shared/ui/input'
import { routes } from '@/shared/config/routes'
import { useAuth } from '../model/auth-context'

export function SignupForm() {
  const { signup, isLoading } = useAuth()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError(null)
    if (password !== confirm) {
      setError('Las contraseñas no coinciden.')
      return
    }
    try {
      await signup({ name, email, password })
      navigate(routes.app.dashboard)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No se pudo crear la cuenta')
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4 w-full" noValidate>
      <Input
        label="Nombre"
        name="name"
        type="text"
        autoComplete="name"
        placeholder="Tu nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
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
        autoComplete="new-password"
        placeholder="Mínimo 6 caracteres"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        hint="Mínimo 6 caracteres"
      />
      <Input
        label="Confirmar contraseña"
        name="confirm"
        type="password"
        autoComplete="new-password"
        placeholder="Repite la contraseña"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
        required
      />
      {error && (
        <p className="text-sm text-red-400 m-0" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" fullWidth size="lg" disabled={isLoading}>
        {isLoading ? 'Creando cuenta…' : 'Crear cuenta gratis'}
      </Button>
      <p className="text-sm text-slate-500 text-center m-0">
        ¿Ya tienes cuenta?{' '}
        <Link to={routes.login} className="text-sky-400 no-underline hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  )
}
