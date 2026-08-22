import type { Task } from './types'

export const mockTasks: Task[] = [
  {
    id: 't1',
    title: 'Ejercicios de integrales',
    subjectId: 's1',
    subjectName: 'Cálculo II',
    dueDate: '2026-08-24',
    status: 'todo',
    priority: 'high',
  },
  {
    id: 't2',
    title: 'Informe de laboratorio',
    subjectId: 's2',
    subjectName: 'Física',
    dueDate: '2026-08-25',
    status: 'doing',
    priority: 'high',
  },
  {
    id: 't3',
    title: 'Lectura capítulos 4-5',
    subjectId: 's3',
    subjectName: 'Historia',
    dueDate: '2026-08-27',
    status: 'todo',
    priority: 'medium',
  },
  {
    id: 't4',
    title: 'Proyecto: API REST',
    subjectId: 's4',
    subjectName: 'Programación',
    dueDate: '2026-08-30',
    status: 'doing',
    priority: 'medium',
  },
  {
    id: 't5',
    title: 'Repaso quiz semanal',
    subjectId: 's1',
    subjectName: 'Cálculo II',
    dueDate: '2026-08-23',
    status: 'done',
    priority: 'low',
  },
]
