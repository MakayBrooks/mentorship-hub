import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getUser } from '@/lib/store'
import DashboardNav from '@/components/DashboardNav'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = getSession()
  if (!session) redirect('/')

  const user = await getUser(session.discordId)
  if (!user?.questionnaireCompletedAt) redirect('/onboarding')

  return (
    <div className="min-h-screen bg-base-950">
      <DashboardNav username={user.username} />
      <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
    </div>
  )
}
