import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs/promises'
import { ensureMediaDir, mediaPathFor } from '@/lib/media'

export const runtime = 'nodejs'

// One-off admin upload used to seed lesson videos onto the persistent
// volume — not linked from any UI. Authenticated with the same shared
// secret the Discord bot uses (HUB_AUTH_SECRET), not a mentee session.
export async function POST(req: NextRequest) {
  const secret = process.env.HUB_AUTH_SECRET
  const auth = req.headers.get('authorization') || ''
  if (!secret || auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  const form = await req.formData()
  const lessonId = form.get('lessonId')
  const file = form.get('file')

  if (typeof lessonId !== 'string' || !lessonId || !(file instanceof File)) {
    return NextResponse.json({ error: 'lessonId and file required' }, { status: 400 })
  }

  ensureMediaDir()
  const buf = Buffer.from(await file.arrayBuffer())
  await fs.writeFile(mediaPathFor(lessonId), buf)

  return NextResponse.json({ ok: true, lessonId, bytes: buf.length })
}
