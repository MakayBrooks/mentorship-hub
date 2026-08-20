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
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center px-4 py-12">
      <div className="max-w-2xl w-full bg-white rounded-lg shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome{user ? `, ${user.username}` : ''} {'\u{1F44B}'}
        </h1>
        <p className="text-gray-600 mb-8">
          Answer a few quick questions so we can unlock the right modules for you.
        </p>
        <OnboardingForm />
      </div>
    </div>
  )
}
