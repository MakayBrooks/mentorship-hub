import crypto from 'crypto'
import { cookies } from 'next/headers'

const SECRET = process.env.HUB_AUTH_SECRET!
export const SESSION_COOKIE_NAME = 'hub_session'
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30 // 30 days

function sign(payload: string) {
  return crypto.createHmac('sha256', SECRET).update(payload).digest('hex')
}

function timingSafeEqual(a: string, b: string) {
  const bufA = Buffer.from(a)
  const bufB = Buffer.from(b)
  if (bufA.length !== bufB.length) return false
  return crypto.timingSafeEqual(bufA, bufB)
}

// Verifies the one-time signed link the Discord bot generates.
export function verifyEntryLink(uid: string, exp: string, sig: string) {
  if (!uid || !exp || !sig) return null
  if (Date.now() / 1000 > Number(exp)) return null
  if (!timingSafeEqual(sign(`${uid}.${exp}`), sig)) return null
  return { discordId: uid }
}

export function createSessionCookieValue(discordId: string) {
  const exp = Math.floor(Date.now() / 1000) + SESSION_MAX_AGE
  return `${discordId}.${exp}.${sign(`${discordId}.${exp}`)}`
}

export function verifySessionCookieValue(value: string | undefined) {
  if (!value) return null
  const [discordId, exp, sig] = value.split('.')
  if (!discordId || !exp || !sig) return null
  if (Date.now() / 1000 > Number(exp)) return null
  if (!timingSafeEqual(sign(`${discordId}.${exp}`), sig)) return null
  return { discordId }
}

export function getSession() {
  const store = cookies()
  return verifySessionCookieValue(store.get(SESSION_COOKIE_NAME)?.value)
}
