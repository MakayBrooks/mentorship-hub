import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { getProgress, completeModule } from '@/lib/store'
import { getPhase } from '@/lib/modules'
import { phaseLessonStats, phaseStatus } from '@/lib/progress'

export async function POST(req: NextRequest) {
  const session = getSession()
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 })

  const { moduleId } = await req.json()
  const phase = moduleId ? getPhase(moduleId) : null
  if (!phase) return NextResponse.json({ error: 'unknown module' }, { status: 400 })

  const progress = await getProgress(session.discordId)

  if (phaseStatus(phase, progress) === 'locked') {
    return NextResponse.json({ error: 'module is locked' }, { status: 400 })
  }
  if (!phaseLessonStats(phase, progress).allLessonsDone) {
    return NextResponse.json({ error: 'finish every lesson checklist first' }, { status: 400 })
  }

  const updated = await completeModule(session.discordId, moduleId)
  return NextResponse.json({ progress: updated })
}
