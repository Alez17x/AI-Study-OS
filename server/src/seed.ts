import { writeDb } from './lib/db.ts'
import { createId, hashPassword } from './lib/crypto.ts'

const userId = createId('u')
const s1 = createId('s')
const s2 = createId('s')

writeDb({
  users: [
    {
      id: userId,
      name: 'Demo Estudiante',
      email: 'demo@nuweltash.app',
      passwordHash: hashPassword('demo123'),
      plan: 'free',
      createdAt: new Date().toISOString(),
    },
  ],
  subjects: [
    {
      id: s1,
      userId,
      name: 'Cálculo II',
      color: 'text-sky-400',
      progress: 72,
      nextExam: '2026-09-05',
      createdAt: new Date().toISOString(),
    },
    {
      id: s2,
      userId,
      name: 'Programación',
      color: 'text-orange-400',
      progress: 55,
      createdAt: new Date().toISOString(),
    },
  ],
  tasks: [
    {
      id: createId('t'),
      userId,
      subjectId: s1,
      title: 'Ejercicios de integrales',
      dueDate: '2026-08-25',
      status: 'todo',
      priority: 'high',
      createdAt: new Date().toISOString(),
    },
    {
      id: createId('t'),
      userId,
      subjectId: s2,
      title: 'Proyecto API REST',
      dueDate: '2026-08-30',
      status: 'doing',
      priority: 'medium',
      createdAt: new Date().toISOString(),
    },
  ],
  resources: [],
  sessions: [],
})

console.log('Seed OK — demo@nuweltash.app / demo123')
