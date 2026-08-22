import express from 'express'
import cors from 'cors'
import { authRouter } from './routes/auth.ts'
import { subjectsRouter } from './routes/subjects.ts'
import { tasksRouter } from './routes/tasks.ts'
import { resourcesRouter } from './routes/resources.ts'
import { lyraRouter } from './routes/lyra.ts'

const app = express()
const PORT = Number(process.env.API_PORT || 3001)

app.use(cors({ origin: true, credentials: true }))
app.use(express.json({ limit: '1mb' }))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'nuweltash-api', version: '0.1.0' })
})

app.use('/api/auth', authRouter)
app.use('/api/subjects', subjectsRouter)
app.use('/api/tasks', tasksRouter)
app.use('/api/resources', resourcesRouter)
app.use('/api/lyra', lyraRouter)

app.use((_req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' })
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`NuwelTash API → http://localhost:${PORT}`)
})
