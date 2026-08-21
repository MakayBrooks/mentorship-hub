export type ChecklistItem = { id: string; label: string }
export type Lesson = {
  id: string
  title: string
  durationMinutes: number
  checklist: ChecklistItem[]
  hasVideo?: boolean
}
export type Phase = {
  id: string
  phaseNumber: number
  title: string
  description: string
  icon: string
  accent: keyof typeof PHASE_ACCENTS
  lessons: Lesson[]
}

// Full Tailwind class strings (not template-built) so the JIT scanner picks
// them up — see tailwind.config.js content globs.
export const PHASE_ACCENTS = {
  rose: {
    chip: 'bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/25',
    bar: 'from-rose-500 to-rose-400',
    ring: 'ring-rose-500/40',
    text: 'text-rose-300',
    glow: 'hover:shadow-[0_0_40px_-14px_rgba(244,63,94,0.45)]',
  },
  violet: {
    chip: 'bg-violet-500/15 text-violet-300 ring-1 ring-violet-500/25',
    bar: 'from-violet-500 to-violet-400',
    ring: 'ring-violet-500/40',
    text: 'text-violet-300',
    glow: 'hover:shadow-[0_0_40px_-14px_rgba(139,92,246,0.45)]',
  },
  blue: {
    chip: 'bg-blue-500/15 text-blue-300 ring-1 ring-blue-500/25',
    bar: 'from-blue-500 to-blue-400',
    ring: 'ring-blue-500/40',
    text: 'text-blue-300',
    glow: 'hover:shadow-[0_0_40px_-14px_rgba(59,130,246,0.45)]',
  },
  amber: {
    chip: 'bg-amber-500/15 text-amber-300 ring-1 ring-amber-500/25',
    bar: 'from-amber-500 to-amber-400',
    ring: 'ring-amber-500/40',
    text: 'text-amber-300',
    glow: 'hover:shadow-[0_0_40px_-14px_rgba(245,158,11,0.45)]',
  },
  emerald: {
    chip: 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/25',
    bar: 'from-emerald-500 to-emerald-400',
    ring: 'ring-emerald-500/40',
    text: 'text-emerald-300',
    glow: 'hover:shadow-[0_0_40px_-14px_rgba(16,185,129,0.45)]',
  },
} as const

function lessons(count: number, prefix: string, checklistCount = 2): Lesson[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    title: `Lesson ${i + 1}`,
    durationMinutes: 8,
    checklist: Array.from({ length: checklistCount }, (_, j) => ({
      id: `${prefix}-${i + 1}-c${j + 1}`,
      label: j === 0 ? 'Watch the full lesson' : `Complete step ${j + 1}`,
    })),
  }))
}

// Real lesson titles/videos land later — this is the skeleton so the portal
// itself (progress, locking, checklist, mark-complete) is fully working now.
export const PHASES: Phase[] = [
  {
    id: 'introduction',
    phaseNumber: 1,
    title: 'Introduction',
    description: 'Welcome to Elevate. Learn how the hub works and set yourself up for the mentorship ahead.',
    icon: '\u{1F44B}',
    accent: 'rose',
    lessons: [
      { id: 'intro-1', title: 'Lesson 1', durationMinutes: 1, hasVideo: true, checklist: [{ id: 'intro-1-c1', label: 'Watch the full lesson' }] },
      { id: 'intro-2', title: 'Lesson 2', durationMinutes: 1, hasVideo: true, checklist: [{ id: 'intro-2-c1', label: 'Watch the full lesson' }] },
      { id: 'intro-3', title: 'Lesson 3', durationMinutes: 1, hasVideo: true, checklist: [{ id: 'intro-3-c1', label: 'Watch the full lesson' }] },
    ],
  },
  {
    id: 'mindset',
    phaseNumber: 2,
    title: 'Mindset',
    description: 'Short videos to lock in the mindset before you touch the real work.',
    icon: '\u{1F9E0}',
    accent: 'violet',
    lessons: lessons(5, 'mindset'),
  },
  {
    id: 'foundations',
    phaseNumber: 3,
    title: 'Trading Foundations',
    description: 'Risk management, reading price action, and building a trading journal habit.',
    icon: '\u{1F331}',
    accent: 'blue',
    lessons: lessons(4, 'foundations'),
  },
  {
    id: 'strategy',
    phaseNumber: 4,
    title: 'Strategy Building',
    description: 'Building a repeatable strategy, backtesting, and session-based trading.',
    icon: '\u{1F4C8}',
    accent: 'amber',
    lessons: lessons(4, 'strategy'),
  },
  {
    id: 'advanced',
    phaseNumber: 5,
    title: 'Advanced Systems',
    description: 'Multi-strategy portfolios, scaling risk, and prop-firm readiness.',
    icon: '\u{1F451}',
    accent: 'emerald',
    lessons: lessons(3, 'advanced'),
  },
]

export function getPhase(id: string) {
  return PHASES.find((p) => p.id === id) || null
}

export function totalChecklistItems(phase: Phase) {
  return phase.lessons.reduce((sum, l) => sum + l.checklist.length, 0)
}
