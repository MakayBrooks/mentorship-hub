import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { markVideoWatched, deleteVideo } from '@/lib/store'

export async function PATCH(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const video = await markVideoWatched(session.discordId, params.id)
  if (!video) return NextResponse.json({ error: 'not found' }, { status: 404 })
  return NextResponse.json({ video })
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  await deleteVideo(session.discordId, params.id)
  return NextResponse.json({ ok: true })
}
