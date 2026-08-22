export type UserRecord = {
  id: string
  name: string
  email: string
  passwordHash: string
  plan: 'free' | 'xyron'
  createdAt: string
}

export type SubjectRecord = {
  id: string
  userId: string
  name: string
  color: string
  progress: number
  nextExam?: string
  createdAt: string
}

export type TaskStatus = 'todo' | 'doing' | 'done'
export type TaskPriority = 'low' | 'medium' | 'high'

export type TaskRecord = {
  id: string
  userId: string
  subjectId: string
  title: string
  dueDate: string
  status: TaskStatus
  priority: TaskPriority
  createdAt: string
}

export type ResourceRecord = {
  id: string
  userId: string
  subjectId?: string
  title: string
  type: 'pdf' | 'link' | 'note' | 'image'
  url?: string
  createdAt: string
}

export type Database = {
  users: UserRecord[]
  subjects: SubjectRecord[]
  tasks: TaskRecord[]
  resources: ResourceRecord[]
  sessions: { token: string; userId: string; createdAt: string }[]
}
