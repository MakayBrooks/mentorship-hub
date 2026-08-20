import NotesSection from '@/components/NotesSection'

export default function NotesPage() {
  return (
    <div className="animate-fade-up">
      <h1 className="text-2xl font-semibold text-ink-100 mb-1">My Notes</h1>
      <p className="text-ink-400 mb-8">Personal notes, private to you.</p>
      <NotesSection />
    </div>
  )
}
