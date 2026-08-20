'use client'

import { useState } from 'react'
import NotesSection from './NotesSection'
import VideosSection from './VideosSection'

type ModuleView = { id: string; title: string; description: string; content: string; unlocked: boolean }

export default function DashboardClient({
  username,
  modules,
}: {
  username: string
  modules: ModuleView[]
}) {
  const [activeTab, setActiveTab] = useState<'modules' | 'notes' | 'videos'>('modules')

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-600">Mentorship Hub</h1>
          <span className="text-gray-600">Welcome, {username}</span>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          {(['modules', 'notes', 'videos'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-semibold capitalize transition ${
                activeTab === tab
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow">
          {activeTab === 'modules' && (
            <div className="p-6 space-y-4">
              {modules.map((m) => (
                <div
                  key={m.id}
                  className={`p-4 border rounded-lg ${
                    m.unlocked ? 'border-gray-200' : 'border-gray-100 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-gray-900">{m.title}</h4>
                    {!m.unlocked && (
                      <span className="text-xs font-semibold text-gray-500 bg-gray-200 px-2 py-1 rounded">
                        {'\u{1F512}'} Locked
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 mt-1 text-sm">{m.description}</p>
                  {m.unlocked && <p className="text-gray-800 mt-3">{m.content}</p>}
                </div>
              ))}
            </div>
          )}
          {activeTab === 'notes' && <NotesSection />}
          {activeTab === 'videos' && <VideosSection />}
        </div>
      </div>
    </div>
  )
}
