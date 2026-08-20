import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getUser } from '@/lib/store'
import OnboardingForm from '@/components/OnboardingForm'

export default async function OnboardingPage() {
  const session = getSession()
  if (!session) redirect('/')

  const user = await getUser(session.discordId)
  if (user?.questionnaireCompletedAt) redirect('/dashboard')

  return (
    <div className="min-h-screen bg-base-950 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full rounded-2xl border border-base-700/60 bg-base-850 p-8 shadow-card animate-fade-up">
        <h1 className="text-2xl font-semibold text-ink-100 mb-2">
          Welcome{user ? `, ${user.username}` : ''} {'\u{1F44B}'}
        </h1>
        <p className="text-ink-400 mb-8">
          Answer a few quick questions so we can unlock the right modules for you.
        </p>
        <OnboardingForm />
      </div>
    </div>
  )
}
