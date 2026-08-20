import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { setChecklistItem } from '@/lib/store'

export async function POST(req: NextRequest) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { itemId, checked } = await req.json()
  if (!itemId || typeof checked !== 'boolean') {
    return NextResponse.json({ error: 'itemId and checked required' }, { status: 400 })
  }

  const progress = await setChecklistItem(session.discordId, itemId, checked)
  return NextResponse.json({ progress })
}
