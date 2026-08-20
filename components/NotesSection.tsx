'use client'

import { useEffect, useState } from 'react'

export default function NotesSection() {
  const [notes, setNotes] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    loadNotes()
  }, [])

  const loadNotes = async () => {
    setLoading(true)
    const res = await fetch('/api/notes')
    if (res.ok) {
      const { notes } = await res.json()
      setNotes(notes)
    }
    setLoading(false)
  }

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    })

    if (res.ok) {
      const { note } = await res.json()
      setNotes([note, ...notes])
      setTitle('')
      setContent('')
    }
  }

  const handleUpdateNote = async () => {
    if (!editingId || !title.trim() || !content.trim()) return

    const res = await fetch(`/api/notes/${editingId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    })

    if (res.ok) {
      await loadNotes()
      setTitle('')
      setContent('')
      setEditingId(null)
    }
  }

  const handleDeleteNote = async (noteId: string) => {
    const res = await fetch(`/api/notes/${noteId}`, { method: 'DELETE' })
    if (res.ok) setNotes(notes.filter((n) => n.id !== noteId))
  }

  const startEdit = (note: any) => {
    setEditingId(note.id)
    setTitle(note.title)
    setContent(note.content)
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg bg-base-800 border border-base-700 text-ink-100 placeholder:text-ink-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors'

  return (
    <div>
      <form
        onSubmit={editingId ? (e) => { e.preventDefault(); handleUpdateNote() } : handleAddNote}
        className="mb-8 p-5 rounded-2xl border border-base-700/60 bg-base-850 space-y-3"
      >
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={inputClass}
          required
        />
        <textarea
          placeholder="Note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className={`${inputClass} h-24 resize-none`}
          required
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            {editingId ? 'Update Note' : 'Add Note'}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null)
                setTitle('')
                setContent('')
              }}
              className="bg-base-700 hover:bg-base-600 text-ink-300 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-ink-500 text-sm">Loading notes...</p>
      ) : notes.length === 0 ? (
        <p className="text-ink-500 text-sm">No notes yet. Create your first note!</p>
      ) : (
        <div className="space-y-3">
          {notes.map((note) => (
            <div
              key={note.id}
              className="p-4 rounded-2xl border border-base-700/60 bg-base-850 hover:border-base-600 transition-colors"
            >
              <h4 className="text-base font-semibold text-ink-100">{note.title}</h4>
              <p className="text-ink-400 mt-1.5 text-sm leading-relaxed whitespace-pre-wrap">{note.content}</p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => startEdit(note)}
                  className="bg-base-700 hover:bg-base-600 text-ink-200 px-3 py-1 rounded-md text-xs font-medium transition-colors"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 px-3 py-1 rounded-md text-xs font-medium transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
