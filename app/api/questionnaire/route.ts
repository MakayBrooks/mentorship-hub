import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { saveQuestionnaire } from '@/lib/store'

export async function POST(req: NextRequest) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { answers } = await req.json()
  if (!answers || typeof answers !== 'object') {
    return NextResponse.json({ error: 'answers required' }, { status: 400 })
  }

  const user = await saveQuestionnaire(session.discordId, answers)
  return NextResponse.json({ user })
}
