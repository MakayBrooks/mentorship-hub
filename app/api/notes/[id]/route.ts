import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { updateNote, deleteNote } from '@/lib/store'

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { title, content } = await req.json()
  const note = await updateNote(session.discordId, params.id, title, content)
  if (!note) return NextResponse.json({ error: 'not found' }, { status: 404 })
  return NextResponse.json({ note })
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  await deleteNote(session.discordId, params.id)
  return NextResponse.json({ ok: true })
}
