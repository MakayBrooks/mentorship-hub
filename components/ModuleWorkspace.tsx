'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Phase, PHASE_ACCENTS } from '@/lib/modules'

export default function ModuleWorkspace({
  phase,
  initialChecklist,
  alreadyComplete,
}: {
  phase: Phase
  initialChecklist: Record<string, boolean>
  alreadyComplete: boolean
}) {
  const [checklist, setChecklist] = useState(initialChecklist)
  const [activeLessonId, setActiveLessonId] = useState(phase.lessons[0]?.id)
  const [completing, setCompleting] = useState(false)
  const [completed, setCompleted] = useState(alreadyComplete)
  const router = useRouter()
  const accent = PHASE_ACCENTS[phase.accent]

  const activeLesson = phase.lessons.find((l) => l.id === activeLessonId) || phase.lessons[0]
  const isLessonDone = (lesson: typeof activeLesson) => lesson.checklist.every((c) => checklist[c.id])
  const doneCount = phase.lessons.filter(isLessonDone).length
  const percent = Math.round((doneCount / phase.lessons.length) * 100)
  const allDone = doneCount === phase.lessons.length

  // Lessons unlock in order — a lesson is reachable once the one before it
  // has every checklist item checked off.
  const isLessonUnlocked = (index: number) => index === 0 || isLessonDone(phase.lessons[index - 1])

  async function toggleItem(itemId: string, checked: boolean) {
    setChecklist((prev) => {
      const next = { ...prev }
      if (checked) next[itemId] = true
      else delete next[itemId]
      return next
    })
    await fetch('/api/progress/checklist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ itemId, checked }),
    })
  }

  async function handleComplete() {
    setCompleting(true)
    const res = await fetch('/api/progress/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ moduleId: phase.id }),
    })
    setCompleting(false)
    if (res.ok) {
      setCompleted(true)
      router.refresh()
    }
  }

  return (
    <div className="animate-fade-up">
      <Link
        href="/dashboard/modules"
        className="inline-flex items-center gap-1.5 text-sm text-ink-400 hover:text-ink-100 transition-colors mb-6"
      >
        <span aria-hidden>&larr;</span> All modules
      </Link>

      <div className={`text-xs font-semibold uppercase tracking-wide mb-1 ${accent.text}`}>
        Phase {phase.phaseNumber}
      </div>
      <h1 className="text-2xl font-semibold text-ink-100 mb-2">{phase.title}</h1>
      <p className="text-ink-400 mb-6 max-w-2xl leading-relaxed">{phase.description}</p>

      <div className="flex items-center gap-3 mb-8">
        <span className="text-sm text-ink-400 shrink-0">
          {doneCount}/{phase.lessons.length} lessons
        </span>
        <div className="flex-1 max-w-xs h-1.5 rounded-full bg-base-700 overflow-hidden">
          <div
            className={`h-full rounded-full bg-gradient-to-r ${accent.bar} transition-all duration-500`}
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="text-sm text-ink-400 shrink-0">{percent}%</span>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <div className="rounded-2xl border border-base-700/60 bg-base-850 overflow-hidden h-fit">
          <div className="px-4 py-3 border-b border-base-700/60 text-sm font-semibold text-ink-300">
            Lessons
          </div>
          <div className="thin-scroll max-h-[560px] overflow-y-auto">
            {phase.lessons.map((lesson, index) => {
              const done = isLessonDone(lesson)
              const active = lesson.id === activeLessonId
              const unlocked = isLessonUnlocked(index)
              return (
                <button
                  key={lesson.id}
                  onClick={() => unlocked && setActiveLessonId(lesson.id)}
                  disabled={!unlocked}
                  className={`w-full text-left px-4 py-3 flex items-center gap-3 border-l-2 transition-colors duration-150 ${
                    !unlocked
                      ? 'border-l-transparent opacity-40 cursor-not-allowed'
                      : active
                      ? 'border-l-brand-500 bg-base-800'
                      : 'border-l-transparent hover:bg-base-800/60'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] shrink-0 ${
                      done
                        ? 'bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/40'
                        : 'bg-base-700 text-ink-500 ring-1 ring-base-600'
                    }`}
                  >
                    {done ? '✓' : !unlocked ? '\u{1F512}' : ''}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span
                      className={`block text-sm font-medium truncate ${
                        active ? 'text-ink-100' : 'text-ink-300'
                      }`}
                    >
                      {lesson.title}
                    </span>
                    <span className="block text-xs text-ink-500">{lesson.durationMinutes}m</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="space-y-5">
          <div className="rounded-2xl border border-base-700/60 bg-gradient-to-br from-base-800 to-base-900 aspect-video flex items-center justify-center relative overflow-hidden">
            {activeLesson.hasVideo ? (
              <video
                key={activeLesson.id}
                controls
                preload="metadata"
                className="w-full h-full"
                src={`/api/lesson-video/${activeLesson.id}`}
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-ink-500">
                <div className="w-14 h-14 rounded-full bg-base-700/80 flex items-center justify-center text-xl">
                  &#9658;
                </div>
                <span className="text-sm">Video coming soon</span>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-base-700/60 bg-base-850 p-5">
            <h3 className="text-sm font-semibold text-ink-100 mb-4">{activeLesson.title}</h3>
            <div className="space-y-2.5">
              {activeLesson.checklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-center gap-3 text-sm text-ink-300 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={!!checklist[item.id]}
                    onChange={(e) => toggleItem(item.id, e.target.checked)}
                    className="w-4 h-4 rounded border-base-600 bg-base-800 text-brand-500 focus:ring-brand-500/50 focus:ring-offset-0"
                  />
                  <span
                    className={
                      checklist[item.id]
                        ? 'line-through text-ink-500'
                        : 'group-hover:text-ink-100 transition-colors'
                    }
                  >
                    {item.label}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl border border-base-700/60 bg-base-850 p-5">
            <div className="text-sm text-ink-400">
              {completed
                ? 'This module is complete.'
                : allDone
                ? 'All lessons checked off — ready to complete.'
                : 'Finish every lesson checklist to unlock Mark Complete.'}
            </div>
            <button
              onClick={handleComplete}
              disabled={!allDone || completing || completed}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shrink-0 ${
                completed
                  ? 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30'
                  : allDone
                  ? 'bg-brand-500 hover:bg-brand-600 text-white shadow-glow'
                  : 'bg-base-700 text-ink-500'
              }`}
            >
              {completed ? 'Completed ✓' : completing ? 'Marking...' : 'Mark Complete'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
