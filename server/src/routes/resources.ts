import { Router } from 'express'
import { z } from 'zod'
import { readDb, updateDb } from '../lib/db.ts'
import { createId } from '../lib/crypto.ts'
import { requireAuth, type AuthedRequest } from '../middleware/auth.ts'

export const resourcesRouter = Router()
resourcesRouter.use(requireAuth)

resourcesRouter.get('/', (req: AuthedRequest, res) => {
  const db = readDb()
  const resources = db.resources.filter((r) => r.userId === req.userId)
  res.json({ resources })
})

const createSchema = z.object({
  title: z.string().trim().min(1).max(120),
  type: z.enum(['pdf', 'link', 'note', 'image']),
  url: z.string().url().optional().or(z.literal('')),
  subjectId: z.string().optional(),
})

resourcesRouter.post('/', (req: AuthedRequest, res) => {
  const parsed = createSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Datos inválidos' })
    return
  }
  const resource = {
    id: createId('r'),
    userId: req.userId!,
    subjectId: parsed.data.subjectId,
    title: parsed.data.title,
    type: parsed.data.type,
    url: parsed.data.url || undefined,
    createdAt: new Date().toISOString(),
  }
  updateDb((d) => d.resources.push(resource))
  res.status(201).json({ resource })
})

resourcesRouter.delete('/:id', (req: AuthedRequest, res) => {
  updateDb((d) => {
    d.resources = d.resources.filter((r) => !(r.id === req.params.id && r.userId === req.userId))
  })
  res.json({ ok: true })
})
