// src/entities/user/model/types.ts
export type User = {
  id: string
  name: string
  email: string
  plan: 'free' | 'xyron'  
  createdAt: Date          
}