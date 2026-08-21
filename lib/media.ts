import fs from 'fs'
import path from 'path'

const DATA_PATH = process.env.DATA_PATH || path.join(process.cwd(), 'data', 'hub.json')
export const MEDIA_DIR = path.join(path.dirname(DATA_PATH), 'media')

export function ensureMediaDir() {
  if (!fs.existsSync(MEDIA_DIR)) fs.mkdirSync(MEDIA_DIR, { recursive: true })
}

export function mediaPathFor(lessonId: string) {
  // lessonId comes from our own fixed lesson list (lib/modules.ts), never
  // user input, but keep this defensive against path traversal regardless.
  const safe = lessonId.replace(/[^a-zA-Z0-9-_]/g, '')
  return path.join(MEDIA_DIR, `${safe}.mp4`)
}

export function hasVideoFile(lessonId: string) {
  return fs.existsSync(mediaPathFor(lessonId))
}
