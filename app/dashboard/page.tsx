import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getUser } from '@/lib/store'
import { MODULES } from '@/lib/modules'
import DashboardClient from '@/components/DashboardClient'

export default async function DashboardPage() {
  const session = getSession()
  if (!session) redirect('/')

  const user = await getUser(session.discordId)
  if (!user?.questionnaireCompletedAt) redirect('/onboarding')

  const modules = MODULES.map((m) => ({
    id: m.id,
    title: m.title,
    description: m.description,
    content: m.content,
    unlocked: m.unlockedFor(user.questionnaire),
  }))

  return <DashboardClient username={user.username} modules={modules} />
}
