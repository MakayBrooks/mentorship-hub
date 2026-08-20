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
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Mentorship Hub</h1>
        <p className="text-gray-600">
          This is your private mentorship space. Open it from the link inside your
          mentorship ticket in Discord to get started.
        </p>
        {searchParams.error === 'invalid_link' && (
          <p className="mt-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
            That link has expired or is invalid. Head back to your Discord mentorship
            ticket for a fresh one.
          </p>
        )}
      </div>
    </div>
  )
}
