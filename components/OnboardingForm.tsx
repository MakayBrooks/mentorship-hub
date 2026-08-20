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
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">{error}</div>
      )}

      {QUESTIONS.map((q) => (
        <div key={q.key}>
          <p className="font-semibold text-gray-900 mb-3">{q.label}</p>
          <div className="grid sm:grid-cols-2 gap-2">
            {q.options.map((o) => (
              <button
                type="button"
                key={o.value}
                onClick={() => setAnswers((a) => ({ ...a, [q.key]: o.value }))}
                className={`text-left px-4 py-2 rounded-lg border transition ${
                  answers[q.key] === o.value
                    ? 'border-blue-600 bg-blue-50 text-blue-700 font-semibold'
                    : 'border-gray-300 hover:border-blue-400'
                }`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ))}

      <button
        type="submit"
        disabled={!allAnswered || submitting}
        className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
      >
        {submitting ? 'Saving...' : 'Unlock My Mentorship Hub'}
      </button>
    </form>
  )
}
