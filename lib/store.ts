import fs from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'

// Flat-file JSON store on a persistent Railway volume — no external DB
// required, and no auth provider needed since identity comes from the
// Discord-signed session (see lib/session.ts).
const DATA_PATH = process.env.DATA_PATH || path.join(process.cwd(), 'data', 'hub.json')

type Note = { id: string; discordId: string; title: string; content: string; createdAt: string; updatedAt: string }
type Video = { id: string; discordId: string; title: string; videoUrl: string; watched: boolean; addedAt: string; watchedAt: string | null }
type UserRecord = {
  discordId: string
  username: string
  createdAt: string
  questionnaire: Record<string, string> | null
  questionnaireCompletedAt: string | null
}
type ProgressRecord = {
  checklist: Record<string, boolean>
  completedModules: string[]
  lastActivityAt: string | null
}
type DB = { users: Record<string, UserRecord>; notes: Note[]; videos: Video[]; progress: Record<string, ProgressRecord> }

let writeQueue: Promise<unknown> = Promise.resolve()

function ensureDir() {
  const dir = path.dirname(DATA_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
}

function load(): DB {
  ensureDir()
  if (!fs.existsSync(DATA_PATH)) return { users: {}, notes: [], videos: [], progress: {} }
  try {
    const db = JSON.parse(fs.readFileSync(DATA_PATH, 'utf8'))
    if (!db.progress) db.progress = {}
    return db
  } catch {
    return { users: {}, notes: [], videos: [], progress: {} }
  }
}

function persist(db: DB) {
  ensureDir()
  fs.writeFileSync(DATA_PATH, JSON.stringify(db, null, 2))
}

// Serializes writes so concurrent requests can't clobber each other.
function mutate<T>(fn: (db: DB) => T): Promise<T> {
  const result = writeQueue.then(() => {
    const db = load()
    const out = fn(db)
    persist(db)
    return out
  })
  writeQueue = result.catch(() => {})
  return result
}

export async function upsertUser(discordId: string, username: string) {
  return mutate(db => {
    if (!db.users[discordId]) {
      db.users[discordId] = {
        discordId,
        username,
        createdAt: new Date().toISOString(),
        questionnaire: null,
        questionnaireCompletedAt: null,
      }
    } else {
      db.users[discordId].username = username
    }
    return db.users[discordId]
  })
}

export async function getUser(discordId: string) {
  return load().users[discordId] || null
}

export async function saveQuestionnaire(discordId: string, answers: Record<string, string>) {
  return mutate(db => {
    if (!db.users[discordId]) return null
    db.users[discordId].questionnaire = answers
    db.users[discordId].questionnaireCompletedAt = new Date().toISOString()
    return db.users[discordId]
  })
}

export async function listNotes(discordId: string) {
  return load().notes
    .filter(n => n.discordId === discordId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function addNote(discordId: string, title: string, content: string) {
  return mutate(db => {
    const note: Note = { id: randomUUID(), discordId, title, content, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    db.notes.unshift(note)
    return note
  })
}

export async function updateNote(discordId: string, id: string, title: string, content: string) {
  return mutate(db => {
    const note = db.notes.find(n => n.id === id && n.discordId === discordId)
    if (!note) return null
    note.title = title
    note.content = content
    note.updatedAt = new Date().toISOString()
    return note
  })
}

export async function deleteNote(discordId: string, id: string) {
  return mutate(db => {
    db.notes = db.notes.filter(n => !(n.id === id && n.discordId === discordId))
  })
}

export async function listVideos(discordId: string) {
  return load().videos
    .filter(v => v.discordId === discordId)
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
}

export async function addVideo(discordId: string, title: string, videoUrl: string) {
  return mutate(db => {
    const video: Video = { id: randomUUID(), discordId, title, videoUrl, watched: false, addedAt: new Date().toISOString(), watchedAt: null }
    db.videos.unshift(video)
    return video
  })
}

export async function markVideoWatched(discordId: string, id: string) {
  return mutate(db => {
    const video = db.videos.find(v => v.id === id && v.discordId === discordId)
    if (!video) return null
    video.watched = true
    video.watchedAt = new Date().toISOString()
    return video
  })
}

export async function deleteVideo(discordId: string, id: string) {
  return mutate(db => {
    db.videos = db.videos.filter(v => !(v.id === id && v.discordId === discordId))
  })
}

function emptyProgress(): ProgressRecord {
  return { checklist: {}, completedModules: [], lastActivityAt: null }
}

export async function getProgress(discordId: string): Promise<ProgressRecord> {
  const db = load()
  return db.progress[discordId] || emptyProgress()
}

export async function setChecklistItem(discordId: string, itemId: string, checked: boolean) {
  return mutate(db => {
    if (!db.progress[discordId]) db.progress[discordId] = emptyProgress()
    const p = db.progress[discordId]
    if (checked) p.checklist[itemId] = true
    else delete p.checklist[itemId]
    p.lastActivityAt = new Date().toISOString()
    return p
  })
}

export async function completeModule(discordId: string, moduleId: string) {
  return mutate(db => {
    if (!db.progress[discordId]) db.progress[discordId] = emptyProgress()
    const p = db.progress[discordId]
    if (!p.completedModules.includes(moduleId)) p.completedModules.push(moduleId)
    p.lastActivityAt = new Date().toISOString()
    return p
  })
}
