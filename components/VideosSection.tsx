'use client'

import { useEffect, useState } from 'react'

export default function VideosSection() {
  const [videos, setVideos] = useState<any[]>([])
  const [videoUrl, setVideoUrl] = useState('')
  const [videoTitle, setVideoTitle] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadVideos()
  }, [])

  const loadVideos = async () => {
    setLoading(true)
    const res = await fetch('/api/videos')
    if (res.ok) {
      const { videos } = await res.json()
      setVideos(videos)
    }
    setLoading(false)
  }

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!videoUrl.trim() || !videoTitle.trim()) return

    const res = await fetch('/api/videos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: videoTitle, videoUrl }),
    })

    if (res.ok) {
      const { video } = await res.json()
      setVideos([video, ...videos])
      setVideoUrl('')
      setVideoTitle('')
    }
  }

  const handleMarkWatched = async (videoId: string) => {
    const res = await fetch(`/api/videos/${videoId}`, { method: 'PATCH' })
    if (res.ok) await loadVideos()
  }

  const handleDeleteVideo = async (videoId: string) => {
    const res = await fetch(`/api/videos/${videoId}`, { method: 'DELETE' })
    if (res.ok) setVideos(videos.filter((v) => v.id !== videoId))
  }

  const inputClass =
    'w-full px-4 py-2.5 rounded-lg bg-base-800 border border-base-700 text-ink-100 placeholder:text-ink-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/50 transition-colors'

  return (
    <div>
      <form onSubmit={handleAddVideo} className="mb-8 p-5 rounded-2xl border border-base-700/60 bg-base-850 space-y-3">
        <input
          type="text"
          placeholder="Video title"
          value={videoTitle}
          onChange={(e) => setVideoTitle(e.target.value)}
          className={inputClass}
          required
        />
        <input
          type="url"
          placeholder="Video URL (YouTube, Vimeo, etc.)"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          className={inputClass}
          required
        />
        <button
          type="submit"
          className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
        >
          Add Video
        </button>
      </form>

      {loading ? (
        <p className="text-ink-500 text-sm">Loading videos...</p>
      ) : videos.length === 0 ? (
        <p className="text-ink-500 text-sm">No videos in your watchlist. Add one to get started!</p>
      ) : (
        <div className="space-y-3">
          {videos.map((video) => (
            <div
              key={video.id}
              className={`p-4 rounded-2xl border transition-colors ${
                video.watched
                  ? 'border-emerald-500/25 bg-emerald-500/[0.04]'
                  : 'border-base-700/60 bg-base-850 hover:border-base-600'
              }`}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <h4 className="text-base font-semibold text-ink-100">{video.title}</h4>
                  <p className="text-ink-500 text-xs mt-1 break-all">{video.videoUrl}</p>
                  {video.watched && (
                    <span className="inline-block mt-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 ring-1 ring-emerald-500/30 px-2.5 py-1 rounded-full">
                      Watched
                    </span>
                  )}
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                {!video.watched && (
                  <button
                    onClick={() => handleMarkWatched(video.id)}
                    className="bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-md text-xs font-medium transition-colors"
                  >
                    Mark Watched
                  </button>
                )}
                <button
                  onClick={() => handleDeleteVideo(video.id)}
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
