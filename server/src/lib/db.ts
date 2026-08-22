import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Database } from './types.ts'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_DIR = join(__dirname, '../../data')
const DB_PATH = join(DATA_DIR, 'db.json')

const emptyDb = (): Database => ({
  users: [],
  subjects: [],
  tasks: [],
  resources: [],
  sessions: [],
})

function ensure() {
  if (!existsSync(DATA_DIR)) mkdirSync(DATA_DIR, { recursive: true })
  if (!existsSync(DB_PATH)) {
    writeFileSync(DB_PATH, JSON.stringify(emptyDb(), null, 2), 'utf8')
  }
}

export function readDb(): Database {
  ensure()
  try {
    return JSON.parse(readFileSync(DB_PATH, 'utf8')) as Database
  } catch {
    return emptyDb()
  }
}

export function writeDb(db: Database) {
  ensure()
  writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf8')
}

export function updateDb(mutator: (db: Database) => void): Database {
  const db = readDb()
  mutator(db)
  writeDb(db)
  return db
}
