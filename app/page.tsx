import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getUser } from '@/lib/store'

export default async function Home({
  searchParams,
}: {
  searchParams: { error?: string }
}) {
  const session = getSession()

  if (session) {
    const user = await getUser(session.discordId)
    redirect(user?.questionnaireCompletedAt ? '/dashboard' : '/onboarding')
  }

  return (
    <div className="min-h-screen bg-base-950 flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-2xl border border-base-700/60 bg-base-850 p-8 text-center shadow-card animate-fade-up">
        <h1 className="text-2xl font-semibold text-ink-100 mb-2">Mentorship Hub</h1>
        <p className="text-ink-400 leading-relaxed">
          This is your private mentorship space. Open it from the link inside your
          mentorship ticket in Discord to get started.
        </p>
        {searchParams.error === 'invalid_link' && (
          <p className="mt-5 text-sm text-rose-300 bg-rose-500/10 border border-rose-500/25 rounded-lg px-4 py-3">
            That link has expired or is invalid. Head back to your Discord mentorship
            ticket for a fresh one.
          </p>
        )}
      </div>
    </div>
  )
}
