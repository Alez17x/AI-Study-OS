import { Router } from 'express'
import { z } from 'zod'
import { readDb } from '../lib/db.ts'
import { requireAuth, type AuthedRequest } from '../middleware/auth.ts'

export const lyraRouter = Router()
lyraRouter.use(requireAuth)

const msgSchema = z.object({
  message: z.string().trim().min(1).max(2000),
})

/**
 * Lyra mock con contexto académico del usuario.
 * Más adelante: modelo real + Xyron premium.
 */
lyraRouter.post('/chat', (req: AuthedRequest, res) => {
  const parsed = msgSchema.safeParse(req.body)
  if (!parsed.success) {
    res.status(400).json({ error: 'Mensaje inválido' })
    return
  }
  const db = readDb()
  const user = db.users.find((u) => u.id === req.userId)
  const subjects = db.subjects.filter((s) => s.userId === req.userId)
  const tasks = db.tasks.filter((t) => t.userId === req.userId && t.status !== 'done')
  const msg = parsed.data.message.toLowerCase()

  let reply = ''
  if (msg.includes('tarea') || msg.includes('pendiente')) {
    if (tasks.length === 0) {
      reply = 'No tienes tareas pendientes registradas. Cuando agregues alguna en Materias/Tareas, podré ayudarte a priorizarlas.'
    } else {
      const list = tasks
        .slice(0, 5)
        .map((t) => `• ${t.title} (vence ${t.dueDate})`)
        .join('\n')
      reply = `Tienes ${tasks.length} tarea(s) pendiente(s):\n${list}\n\n¿Quieres que te sugiera por cuál empezar?`
    }
  } else if (msg.includes('materia') || msg.includes('progreso')) {
    if (subjects.length === 0) {
      reply = 'Aún no tienes materias. Crea una en la sección Materias y podré hablar de tu progreso.'
    } else {
      const list = subjects.map((s) => `• ${s.name}: ${s.progress}%`).join('\n')
      reply = `Tu progreso por materia:\n${list}`
    }
  } else if (msg.includes('xyron') || msg.includes('premium')) {
    reply =
      user?.plan === 'xyron'
        ? 'Tu plan incluye el núcleo Xyron. Las capacidades avanzadas de análisis se activarán cuando conectemos el modelo premium.'
        : 'Xyron es el núcleo premium de Lyra (análisis profundo, automatización y planificación avanzada). Tu plan actual es gratuito; Xyron llegará con la membresía.'
  } else {
    const name = user?.name?.split(' ')[0] ?? 'estudiante'
    reply = `Hola ${name}. Soy Lyra. Por ahora uso el contexto de tu cuenta en NuwelTash (materias y tareas) con respuestas guiadas — aún no un modelo de IA completo.\n\nPrueba preguntarme por tus tareas pendientes o el progreso de tus materias.`
  }

  res.json({
    reply,
    meta: {
      subjects: subjects.length,
      openTasks: tasks.length,
      plan: user?.plan ?? 'free',
      engine: 'lyra-context-v1',
    },
  })
})
