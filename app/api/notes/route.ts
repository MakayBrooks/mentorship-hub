import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { listNotes, addNote } from '@/lib/store'

export async function GET() {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const notes = await listNotes(session.discordId)
  return NextResponse.json({ notes })
}

export async function POST(req: NextRequest) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { title, content } = await req.json()
  if (!title?.trim() || !content?.trim()) {
    return NextResponse.json({ error: 'title and content required' }, { status: 400 })
  }

  const note = await addNote(session.discordId, title, content)
  return NextResponse.json({ note })
}
