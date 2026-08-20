import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getUser, getProgress } from '@/lib/store'
import { PHASES } from '@/lib/modules'
import { phaseLessonStats, phaseStatus, overallStats } from '@/lib/progress'
import PhaseCard from '@/components/PhaseCard'

export default async function OverviewPage() {
  const session = getSession()
  if (!session) redirect('/')

  const user = await getUser(session.discordId)
  const progress = await getProgress(session.discordId)
  const stats = overallStats(progress)

  const radius = 52
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (stats.percent / 100) * circumference

  return (
    <div className="animate-fade-up">
      <h1 className="text-2xl font-semibold text-ink-100 mb-1">
        Welcome back, {user?.username}
      </h1>
      <p className="text-ink-400 mb-8">
        {stats.completedLessons} of {stats.totalLessons} lessons complete
      </p>

      <div className="rounded-2xl border border-base-700/60 bg-base-850 p-6 mb-10 flex items-center gap-8">
        <div className="relative w-[120px] h-[120px] shrink-0">
          <svg width="120" height="120" viewBox="0 0 120 120" className="-rotate-90">
            <circle cx="60" cy="60" r={radius} fill="none" stroke="#1D2230" strokeWidth="10" />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="url(#ring-grad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="transition-all duration-700 ease-out"
            />
            <defs>
              <linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B93FF" />
                <stop offset="100%" stopColor="#6C74F1" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-ink-100">{stats.percent}%</span>
          </div>
        </div>
        <div>
          <div className="text-sm font-semibold text-ink-300 mb-1">Course Progress</div>
          <div className="text-sm text-ink-500">All phases combined</div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-ink-100 mb-1">Your modules</h2>
      <p className="text-sm text-ink-500 mb-5">Work through them in order.</p>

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
