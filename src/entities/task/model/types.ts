export type TaskStatus = 'todo' | 'doing' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: string
  userId?: string
  subjectId: string
  title: string
  subjectName: string
  dueDate: string
  status: TaskStatus
  priority: TaskPriority
  createdAt?: string
}
