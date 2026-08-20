'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function NotesSection({ userId }: { userId: string }) {
  const [notes, setNotes] = useState<any[]>([])
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [editingId, setEditingId] = useState<string | null>(null)

  useEffect(() => {
    loadNotes()
  }, [userId])

  const loadNotes = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('notes')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error loading notes:', error)
    } else {
      setNotes(data || [])
    }
    setLoading(false)
  }

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    const { data, error } = await supabase
      .from('notes')
      .insert([{ user_id: userId, title, content, created_at: new Date().toISOString() }])
      .select()

    if (error) {
      console.error('Error adding note:', error)
    } else {
      setNotes([data[0], ...notes])
      setTitle('')
      setContent('')
    }
  }

  const handleUpdateNote = async () => {
    if (!editingId || !title.trim() || !content.trim()) return

    const { error } = await supabase
      .from('notes')
      .update({ title, content, updated_at: new Date().toISOString() })
      .eq('id', editingId)

    if (error) {
      console.error('Error updating note:', error)
    } else {
      loadNotes()
      setTitle('')
      setContent('')
      setEditingId(null)
    }
  }

  const handleDeleteNote = async (noteId: string) => {
    const { error } = await supabase.from('notes').delete().eq('id', noteId)

    if (error) {
      console.error('Error deleting note:', error)
    } else {
      setNotes(notes.filter((n) => n.id !== noteId))
    }
  }

  const startEdit = (note: any) => {
    setEditingId(note.id)
    setTitle(note.title)
    setContent(note.content)
  }

  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-6">My Notes</h3>

      <form onSubmit={editingId ? (e) => { e.preventDefault(); handleUpdateNote() } : handleAddNote} className="mb-8 p-4 bg-gray-50 rounded-lg">
        <input
          type="text"
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-600"
          required
        />
        <textarea
          placeholder="Note content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-600 h-24"
          required
        />
        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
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
              className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {loading ? (
        <p className="text-gray-600">Loading notes...</p>
      ) : notes.length === 0 ? (
        <p className="text-gray-600">No notes yet. Create your first note!</p>
      ) : (
        <div className="space-y-4">
          {notes.map((note) => (
            <div key={note.id} className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition">
              <h4 className="text-lg font-semibold text-gray-900">{note.title}</h4>
              <p className="text-gray-600 mt-2">{note.content}</p>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => startEdit(note)}
                  className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDeleteNote(note.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition"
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
