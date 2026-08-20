export type Module = {
  id: string
  title: string
  description: string
  content: string
  unlockedFor: (answers: Record<string, string> | null) => boolean
}

// Gating is driven by the onboarding questionnaire answers (lib/session.ts
// user record). Adjust unlockedFor() rules as real curriculum content lands.
export const MODULES: Module[] = [
  {
    id: 'foundations',
    title: '\u{1F331} Trading Foundations',
    description: 'Available to everyone from day one.',
    content: 'Risk management, reading price action, and building a trading journal habit.',
    unlockedFor: () => true,
  },
  {
    id: 'intermediate-strategy',
    title: '\u{1F4C8} Intermediate Strategy',
    description: 'Unlocks once you have some experience under your belt.',
    content: 'Building a repeatable strategy, backtesting, and session-based trading.',
    unlockedFor: (a) => !!a && ['6mo-1yr', '1-3yr', '3yr+'].includes(a.experience),
  },
  {
    id: 'advanced-systems',
    title: '\u{1F451} Advanced Systems',
    description: 'For traders committing serious daily time.',
    content: 'Multi-strategy portfolios, scaling risk, and prop-firm readiness.',
    unlockedFor: (a) => !!a && (a.hours === '4+' || a.experience === '3yr+'),
  },
]
