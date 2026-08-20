import { redirect, notFound } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getProgress } from '@/lib/store'
import { getPhase } from '@/lib/modules'
import { phaseStatus } from '@/lib/progress'
import ModuleWorkspace from '@/components/ModuleWorkspace'

export default async function ModulePage({ params }: { params: { id: string } }) {
  const session = getSession()
  if (!session) redirect('/')

  const phase = getPhase(params.id)
  if (!phase) notFound()

  const progress = await getProgress(session.discordId)
  if (phaseStatus(phase, progress) === 'locked') redirect('/dashboard/modules')

  return (
    <ModuleWorkspace
      phase={phase}
      initialChecklist={progress.checklist}
      alreadyComplete={progress.completedModules.includes(phase.id)}
    />
  )
}
