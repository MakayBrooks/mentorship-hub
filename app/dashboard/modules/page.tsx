import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getProgress } from '@/lib/store'
import { PHASES } from '@/lib/modules'
import { phaseLessonStats, phaseStatus } from '@/lib/progress'
import PhaseCard from '@/components/PhaseCard'

export default async function ModulesPage() {
  const session = getSession()
  if (!session) redirect('/')

  const progress = await getProgress(session.discordId)

  return (
    <div className="animate-fade-up">
      <h1 className="text-2xl font-semibold text-ink-100 mb-1">Modules</h1>
      <p className="text-ink-400 mb-8">
        {PHASES.length} phases. Finish each one to unlock the next.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PHASES.map((phase) => {
          const s = phaseLessonStats(phase, progress)
          const status = phaseStatus(phase, progress)
          return (
            <PhaseCard
              key={phase.id}
              phase={phase}
              completedLessons={s.completedLessons}
              totalLessons={s.totalLessons}
              percent={s.percent}
              status={status}
            />
          )
        })}
      </div>
    </div>
  )
}
