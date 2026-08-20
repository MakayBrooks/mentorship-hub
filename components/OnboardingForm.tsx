'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const QUESTIONS = [
  {
    key: 'experience',
    label: 'How long have you been trading?',
    options: [
      { value: 'never', label: 'Never traded before' },
      { value: 'lt6mo', label: 'Less than 6 months' },
      { value: '6mo-1yr', label: '6 months – 1 year' },
      { value: '1-3yr', label: '1 – 3 years' },
      { value: '3yr+', label: '3+ years' },
    ],
  },
  {
    key: 'reason',
    label: 'Why do you want to trade?',
    options: [
      { value: 'freedom', label: 'Build financial freedom' },
      { value: 'income', label: 'Extra / second income' },
      { value: 'passion', label: 'Passion for the markets' },
      { value: 'career', label: 'Looking for a career change' },
      { value: 'other', label: 'Other' },
    ],
  },
  {
    key: 'hours',
    label: 'How many hours a day can you commit?',
    options: [
      { value: 'lt1', label: 'Less than 1 hour' },
      { value: '1-2', label: '1 – 2 hours' },
      { value: '2-4', label: '2 – 4 hours' },
      { value: '4+', label: '4+ hours' },
    ],
  },
  {
    key: 'market',
    label: 'What market interests you most?',
    options: [
      { value: 'forex', label: 'Forex' },
      { value: 'futures', label: 'Futures (NQ/ES)' },
      { value: 'stocks', label: 'Stocks' },
      { value: 'crypto', label: 'Crypto' },
      { value: 'unsure', label: 'Not sure yet' },
    ],
  },
]

export default function OnboardingForm() {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  const allAnswered = QUESTIONS.every((q) => answers[q.key])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!allAnswered) return
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch('/api/questionnaire', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers }),
      })
      if (!res.ok) throw new Error('Failed to save your answers. Please try again.')
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message)
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="bg-rose-500/10 border border-rose-500/25 text-rose-300 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {QUESTIONS.map((q) => (
        <div key={q.key}>
          <p className="font-semibold text-ink-100 mb-3">{q.label}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {q.options.map((o) => {
              const selected = answers[q.key] === o.value
              return (
                <button
                  type="button"
                  key={o.value}
                  onClick={() => setAnswers((a) => ({ ...a, [q.key]: o.value }))}
                  className={`text-left px-4 py-2.5 rounded-lg border text-sm transition-all duration-150 ${
                    selected
                      ? 'border-brand-500 bg-brand-500/10 text-brand-300 font-semibold'
                      : 'border-base-700 text-ink-300 hover:border-base-600 hover:bg-base-800'
                  }`}
                >
                  {o.label}
                </button>
              )
            })}
          </div>
        </div>
      ))}

      <button
        type="submit"
        disabled={!allAnswered || submitting}
        className="w-full bg-brand-500 hover:bg-brand-600 text-white py-3 px-4 rounded-lg font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-glow"
      >
        {submitting ? 'Saving...' : 'Unlock My Mentorship Hub'}
      </button>
    </form>
  )
}
