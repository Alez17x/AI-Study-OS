import { Router } from 'express'
import { z } from 'zod'
import { readDb, updateDb } from '../lib/db.ts'
import { createId, createToken, hashPassword, verifyPassword } from '../lib/crypto.ts'
import { requireAuth, type AuthedRequest } from '../middleware/auth.ts'

export const authRouter = Router()

const signupSchema = z.object({
  name: z.string().trim().min(2),
  email: z.string().trim().email(),
  password: z.string().min(6),
})

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
})

function publicUser(u: { id: string; name: string; email: string; plan: string; createdAt: string }) {
  return { id: u.id, name: u.name, email: u.email, plan: u.plan, createdAt: u.createdAt }
}

authRouter.post('/signup', (req, res) => {
  const parsed = signupSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Datos inválidos', details: parsed.error.flatten() })
    return
  }
  const { name, email, password } = parsed.data
  const normalized = email.toLowerCase()
  const db = readDb()
  if (db.users.some((u) => u.email === normalized)) {
    res.status(409).json({ error: 'Ya existe una cuenta con ese email' })
    return
  }

  const user = {
    id: createId('u'),
    name,
    email: normalized,
    passwordHash: hashPassword(password),
    plan: 'free' as const,
    createdAt: new Date().toISOString(),
  }
  const token = createToken()

  updateDb((d) => {
    d.users.push(user)
    d.sessions.push({ token, userId: user.id, createdAt: new Date().toISOString() })
  })

  res.status(201).json({ token, user: publicUser(user) })
})

authRouter.post('/login', (req, res) => {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Datos inválidos' })
    return
  }
  const { email, password } = parsed.data
  const db = readDb()
  const user = db.users.find((u) => u.email === email.toLowerCase())
  if (!user || !verifyPassword(password, user.passwordHash)) {
    res.status(401).json({ error: 'Email o contraseña incorrectos' })
    return
  }
  const token = createToken()
  updateDb((d) => {
    d.sessions.push({ token, userId: user.id, createdAt: new Date().toISOString() })
  })
  res.json({ token, user: publicUser(user) })
})

authRouter.post('/logout', requireAuth, (req: AuthedRequest, res) => {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : ''
  updateDb((d) => {
    d.sessions = d.sessions.filter((s) => s.token !== token)
  })
  res.json({ ok: true })
})

authRouter.get('/me', requireAuth, (req: AuthedRequest, res) => {
  const db = readDb()
  const user = db.users.find((u) => u.id === req.userId)
  if (!user) {
    res.status(404).json({ error: 'Usuario no encontrado' })
    return
  }
  res.json({ user: publicUser(user) })
})
