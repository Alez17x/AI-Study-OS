import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'

const SALT = 'nuweltash_v1_'

export function hashPassword(password: string): string {
  return createHash('sha256').update(SALT + password).digest('hex')
}

export function verifyPassword(password: string, hash: string): boolean {
  const next = hashPassword(password)
  try {
    return timingSafeEqual(Buffer.from(next), Buffer.from(hash))
  } catch {
    return false
  }
}

export function createToken(): string {
  return randomBytes(24).toString('hex')
}

export function createId(prefix: string): string {
  return `${prefix}_${randomBytes(8).toString('hex')}`
}
