import { Router } from 'express'
import { z } from 'zod'
import { readDb, updateDb } from '../lib/db.ts'
import { createId } from '../lib/crypto.ts'
import { requireAuth, type AuthedRequest } from '../middleware/auth.ts'

export const subjectsRouter = Router()
subjectsRouter.use(requireAuth)

subjectsRouter.get('/', (req: AuthedRequest, res) => {
  const db = readDb()
  const list = db.subjects.filter((s) => s.userId === req.userId)
  res.json({ subjects: list })
})

const createSchema = z.object({
  name: z.string().trim().min(1).max(80),
  color: z.string().optional(),
  progress: z.number().min(0).max(100).optional(),
  nextExam: z.string().optional(),
})

subjectsRouter.post('/', (req: AuthedRequest, res) => {
  const parsed = createSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Datos inválidos' })
    return
  }
  const colors = ['text-sky-400', 'text-violet-400', 'text-emerald-400', 'text-orange-400', 'text-pink-400']
  const subject = {
    id: createId('s'),
    userId: req.userId!,
    name: parsed.data.name,
    color: parsed.data.color ?? colors[Math.floor(Math.random() * colors.length)],
    progress: parsed.data.progress ?? 0,
    nextExam: parsed.data.nextExam,
    createdAt: new Date().toISOString(),
  }
  updateDb((d) => d.subjects.push(subject))
  res.status(201).json({ subject })
})

subjectsRouter.patch('/:id', (req: AuthedRequest, res) => {
  const parsed = createSchema.partial().safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Datos inválidos' })
    return
  }
  const db = readDb()
  const existing = db.subjects.find((x) => x.id === req.params.id && x.userId === req.userId)
  if (!existing) {
    res.status(404).json({ error: 'Materia no encontrada' })
    return
  }
  updateDb((d) => {
    const s = d.subjects.find((x) => x.id === req.params.id && x.userId === req.userId)
    if (s) Object.assign(s, parsed.data)
  })
  const updated = readDb().subjects.find((x) => x.id === req.params.id)
  res.json({ subject: updated })
})

subjectsRouter.delete('/:id', (req: AuthedRequest, res) => {
  const id = req.params.id
  updateDb((d) => {
    d.subjects = d.subjects.filter((s) => !(s.id === id && s.userId === req.userId))
    d.tasks = d.tasks.filter((t) => !(t.subjectId === id && t.userId === req.userId))
  })
  res.json({ ok: true })
})
