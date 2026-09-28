import type { Resource, Subject, Task } from './types'
import { SUBJECT_COLORS } from './format'

type UserData = {
  subjects: Subject[]
  tasks: Task[]
  resources: Resource[]
}

const empty: UserData = { subjects: [], tasks: [], resources: [] }

function key(userId: string) {
  return `nuweltash_data_${userId}`
}

function load(userId: string): UserData {
  try {
    const raw = localStorage.getItem(key(userId))
    if (!raw) return { ...empty }
    const parsed = JSON.parse(raw) as Partial<UserData>
    return {
      subjects: parsed.subjects ?? [],
      tasks: parsed.tasks ?? [],
      resources: parsed.resources ?? [],
    }
  } catch {
    return { ...empty }
  }
}

function save(userId: string, data: UserData) {
  localStorage.setItem(key(userId), JSON.stringify(data))
}

function id() {
  return crypto.randomUUID()
}

export function listSubjects(userId: string) {
  return load(userId).subjects
}

export function createSubject(userId: string, name: string) {
  const data = load(userId)
  const subject: Subject = {
    id: id(),
    name,
    color: SUBJECT_COLORS[data.subjects.length % SUBJECT_COLORS.length],
    progress: 0,
  }
  data.subjects = [...data.subjects, subject]
  save(userId, data)
  return subject
}

export function updateSubject(userId: string, subjectId: string, patch: Partial<Pick<Subject, 'name' | 'progress' | 'nextExam'>>) {
  const data = load(userId)
  data.subjects = data.subjects.map((s) => (s.id === subjectId ? { ...s, ...patch, nextExam: patch.nextExam || undefined } : s))
  save(userId, data)
  return data.subjects.find((s) => s.id === subjectId)!
}

export function deleteSubject(userId: string, subjectId: string) {
  const data = load(userId)
  data.subjects = data.subjects.filter((s) => s.id !== subjectId)
  data.tasks = data.tasks.filter((t) => t.subjectId !== subjectId)
  data.resources = data.resources.filter((r) => r.subjectId !== subjectId)
  save(userId, data)
}

export function listTasks(userId: string) {
  return load(userId).tasks
}

export function createTask(userId: string, input: { title: string; subjectId: string; dueDate: string }) {
  const data = load(userId)
  const subject = data.subjects.find((s) => s.id === input.subjectId)
  const task: Task = {
    id: id(),
    subjectId: input.subjectId,
    title: input.title,
    subjectName: subject?.name ?? 'Sin materia',
    dueDate: input.dueDate,
    status: 'todo',
    priority: 'medium',
  }
  data.tasks = [...data.tasks, task]
  save(userId, data)
  return task
}

export function updateTask(userId: string, taskId: string, patch: Partial<Pick<Task, 'title' | 'status' | 'priority' | 'dueDate'>>) {
  const data = load(userId)
  data.tasks = data.tasks.map((t) => (t.id === taskId ? { ...t, ...patch } : t))
  save(userId, data)
  return data.tasks.find((t) => t.id === taskId)!
}

export function deleteTask(userId: string, taskId: string) {
  const data = load(userId)
  data.tasks = data.tasks.filter((t) => t.id !== taskId)
  save(userId, data)
}

export function listResources(userId: string) {
  return load(userId).resources
}

export function createResource(userId: string, input: { title: string; type: Resource['type']; url?: string; subjectId?: string }) {
  const data = load(userId)
  const resource: Resource = {
    id: id(),
    title: input.title,
    type: input.type,
    url: input.url,
    subjectId: input.subjectId,
  }
  data.resources = [...data.resources, resource]
  save(userId, data)
  return resource
}

export function deleteResource(userId: string, resourceId: string) {
  const data = load(userId)
  data.resources = data.resources.filter((r) => r.id !== resourceId)
  save(userId, data)
}

export function lyraReply(userId: string, message: string) {
  const { subjects, tasks } = load(userId)
  const pending = tasks.filter((t) => t.status !== 'done')
  const q = message.toLowerCase()

  if (q.includes('xyron')) {
    return 'Xyron es el núcleo premium previsto: más capacidad de IA y análisis avanzado. Por ahora estás en el plan gratuito con Lyra.'
  }
  if (q.includes('tarea') || q.includes('pendiente')) {
    if (pending.length === 0) return 'No tienes tareas pendientes. Buen momento para planificar la próxima sesión.'
    const list = pending.slice(0, 5).map((t) => `• ${t.title} (${t.subjectName})`).join('\n')
    return `Tienes ${pending.length} tarea${pending.length === 1 ? '' : 's'} pendiente${pending.length === 1 ? '' : 's'}:\n${list}`
  }
  if (q.includes('materia') || q.includes('progreso')) {
    if (subjects.length === 0) return 'Aún no tienes materias. Crea una en Materias para que pueda hablar de tu progreso.'
    const list = subjects.map((s) => `• ${s.name}: ${s.progress}%`).join('\n')
    return `Estas son tus materias:\n${list}`
  }
  if (q.includes('examen')) {
    const exams = subjects.filter((s) => s.nextExam)
    if (exams.length === 0) return 'No hay exámenes registrados. Puedes añadir la fecha en cada materia.'
    return exams.map((s) => `• ${s.name}: ${s.nextExam}`).join('\n')
  }

  return `Puedo ayudarte con el contexto de tu cuenta: ${subjects.length} materia${subjects.length === 1 ? '' : 's'} y ${pending.length} tarea${pending.length === 1 ? '' : 's'} abierta${pending.length === 1 ? '' : 's'}. Pregúntame por pendientes, progreso, exámenes o Xyron.`
}
