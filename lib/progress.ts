import { PHASES, Phase, Lesson } from './modules'

export type ProgressRecord = {
  checklist: Record<string, boolean>
  completedModules: string[]
  lastActivityAt: string | null
}

export function isLessonComplete(lesson: Lesson, progress: ProgressRecord) {
  return lesson.checklist.every((c) => progress.checklist[c.id])
}

export function phaseLessonStats(phase: Phase, progress: ProgressRecord) {
  const completedLessons = phase.lessons.filter((l) => isLessonComplete(l, progress)).length
  const totalLessons = phase.lessons.length
  const percent = totalLessons === 0 ? 100 : Math.round((completedLessons / totalLessons) * 100)
  const allLessonsDone = completedLessons === totalLessons
  return { completedLessons, totalLessons, percent, allLessonsDone }
}

export type PhaseStatus = 'locked' | 'available' | 'complete'

export function phaseStatus(phase: Phase, progress: ProgressRecord): PhaseStatus {
  if (progress.completedModules.includes(phase.id)) return 'complete'
  const index = PHASES.findIndex((p) => p.id === phase.id)
  if (index <= 0) return 'available'
  const prev = PHASES[index - 1]
  return progress.completedModules.includes(prev.id) ? 'available' : 'locked'
}

export function overallStats(progress: ProgressRecord) {
  const totalLessons = PHASES.reduce((sum, p) => sum + p.lessons.length, 0)
  const completedLessons = PHASES.reduce(
    (sum, p) => sum + p.lessons.filter((l) => isLessonComplete(l, progress)).length,
    0
  )
  const percent = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100)
  return { totalLessons, completedLessons, percent }
}
