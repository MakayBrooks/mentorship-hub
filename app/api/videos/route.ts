import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { listVideos, addVideo } from '@/lib/store'

export async function GET() {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  const videos = await listVideos(session.discordId)
  return NextResponse.json({ videos })
}

export async function POST(req: NextRequest) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { title, videoUrl } = await req.json()
  if (!title?.trim() || !videoUrl?.trim()) {
    return NextResponse.json({ error: 'title and videoUrl required' }, { status: 400 })
  }

  const video = await addVideo(session.discordId, title, videoUrl)
  return NextResponse.json({ video })
}
