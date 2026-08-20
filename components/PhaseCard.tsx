import Link from 'next/link'
import { Phase, PHASE_ACCENTS } from '@/lib/modules'
import { PhaseStatus } from '@/lib/progress'

export default function PhaseCard({
  phase,
  completedLessons,
  totalLessons,
  percent,
  status,
}: {
  phase: Phase
  completedLessons: number
  totalLessons: number
  percent: number
  status: PhaseStatus
}) {
  const accent = PHASE_ACCENTS[phase.accent]
  const locked = status === 'locked'

  const card = (
    <div
      className={`group relative rounded-2xl border border-base-700/60 bg-base-850 p-5 transition-all duration-300 ease-out ${
        locked
          ? 'opacity-50'
          : `hover:-translate-y-1 hover:scale-[1.02] hover:border-base-600 ${accent.glow} cursor-pointer`
      }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl ${accent.chip}`}>
          {phase.icon}
        </div>
        {status === 'complete' && (
          <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 ring-1 ring-emerald-500/30 rounded-full px-2.5 py-1">
            Complete
          </span>
        )}
        {locked && <span className="text-ink-500 text-lg">{'\u{1F512}'}</span>}
      </div>

      <div className={`text-xs font-semibold uppercase tracking-wide mb-1 ${accent.text}`}>
        Phase {phase.phaseNumber}
      </div>
      <h3 className="text-lg font-semibold text-ink-100 mb-1.5">{phase.title}</h3>
      <p className="text-sm text-ink-400 mb-5 leading-relaxed">{phase.description}</p>

      <div className="flex items-center justify-between text-xs text-ink-400 mb-2">
        <span>
          {completedLessons}/{totalLessons} lessons
        </span>
        <span>{percent}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-base-700 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${accent.bar} transition-all duration-500`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )

  if (locked) return card
  return <Link href={`/dashboard/modules/${phase.id}`}>{card}</Link>
}
