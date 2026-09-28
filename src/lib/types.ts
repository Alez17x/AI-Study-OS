export type PlanId = 'free' | 'xyron'

export type User = {
  id: string
  name: string
  email: string
  plan: PlanId
  createdAt: Date
}

export type Subject = {
  id: string
  name: string
  color: string
  progress: number
  nextExam?: string
}

export type TaskStatus = 'todo' | 'doing' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export type Task = {
  id: string
  subjectId: string
  title: string
  subjectName: string
  dueDate: string
  status: TaskStatus
  priority: TaskPriority
}

export type ResourceType = 'pdf' | 'link' | 'note' | 'image'

export type Resource = {
  id: string
  subjectId?: string
  title: string
  type: ResourceType
  url?: string
}
