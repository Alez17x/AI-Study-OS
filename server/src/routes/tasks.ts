import { Router } from 'express'
import { z } from 'zod'
import { readDb, updateDb } from '../lib/db.ts'
import { createId } from '../lib/crypto.ts'
import { requireAuth, type AuthedRequest } from '../middleware/auth.ts'

export const tasksRouter = Router()
tasksRouter.use(requireAuth)

tasksRouter.get('/', (req: AuthedRequest, res) => {
  const db = readDb()
  const tasks = db.tasks
    .filter((t) => t.userId === req.userId)
    .map((t) => {
      const subject = db.subjects.find((s) => s.id === t.subjectId)
      return { ...t, subjectName: subject?.name ?? 'Sin materia' }
    })
  res.json({ tasks })
})

const createSchema = z.object({
  title: z.string().trim().min(1).max(120),
  subjectId: z.string().min(1),
  dueDate: z.string().min(1),
  status: z.enum(['todo', 'doing', 'done']).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
})

tasksRouter.post('/', (req: AuthedRequest, res) => {
  const parsed = createSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Datos inválidos' })
    return
  }
  const db = readDb()
  const subject = db.subjects.find((s) => s.id === parsed.data.subjectId && s.userId === req.userId)
  if (!subject) {
    res.status(400).json({ error: 'Materia no válida' })
    return
  }
  const task = {
    id: createId('t'),
    userId: req.userId!,
    subjectId: parsed.data.subjectId,
    title: parsed.data.title,
    dueDate: parsed.data.dueDate,
    status: parsed.data.status ?? ('todo' as const),
    priority: parsed.data.priority ?? ('medium' as const),
    createdAt: new Date().toISOString(),
  }
  updateDb((d) => d.tasks.push(task))
  res.status(201).json({ task: { ...task, subjectName: subject.name } })
})

tasksRouter.patch('/:id', (req: AuthedRequest, res) => {
  const parsed = createSchema.partial().safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Datos inválidos' })
    return
  }
  const db = readDb()
  let updated = null as null | (typeof db.tasks)[number]
  let subjectName = 'Sin materia'
  updateDb((d) => {
    const t = d.tasks.find((x) => x.id === req.params.id && x.userId === req.userId)
    if (!t) return
    Object.assign(t, parsed.data)
    updated = t
    subjectName = d.subjects.find((s) => s.id === t.subjectId)?.name ?? 'Sin materia'
  })
  if (!updated) {
    res.status(404).json({ error: 'Tarea no encontrada' })
    return
  }
  res.json({ task: { ...updated, subjectName } })
})

tasksRouter.delete('/:id', (req: AuthedRequest, res) => {
  updateDb((d) => {
    d.tasks = d.tasks.filter((t) => !(t.id === req.params.id && t.userId === req.userId))
  })
  res.json({ ok: true })
})
