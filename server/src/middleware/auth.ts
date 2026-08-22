import type { Request, Response, NextFunction } from 'express'
import { readDb } from '../lib/db.ts'

export type AuthedRequest = Request & { userId?: string }

export function requireAuth(req: AuthedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  const token = header?.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) {
    res.status(401).json({ error: 'No autenticado' })
    return
  }
  const db = readDb()
  const session = db.sessions.find((s) => s.token === token)
  if (!session) {
    res.status(401).json({ error: 'Sesión inválida o expirada' })
    return
  }
  req.userId = session.userId
  next()
}
