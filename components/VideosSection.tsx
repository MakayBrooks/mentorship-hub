'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function VideosSection({ userId }: { userId: string }) {
  const [videos, setVideos] = useState<any[]>([])
  const [videoUrl, setVideoUrl] = useState('')
  const [videoTitle, setVideoTitle] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadVideos()
  }, [userId])

  const loadVideos = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('videos')
      .select('*')
      .eq('user_id', userId)
      .order('added_at', { ascending: false })

    if (error) {
      console.error('Error loading videos:', error)
    } else {
      setVideos(data || [])
    }
    setLoading(false)
  }

  const handleAddVideo = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!videoUrl.trim() || !videoTitle.trim()) return

    const { data, error } = await supabase
      .from('videos')
      .insert([{ user_id: userId, video_url: videoUrl, title: videoTitle, watched: false, added_at: new Date().toISOString() }])
      .select()

    if (error) {
      console.error('Error adding video:', error)
    } else {
      setVideos([data[0], ...videos])
      setVideoUrl('')
      setVideoTitle('')
    }
  }

  const handleMarkWatched = async (videoId: string) => {
    const { error } = await supabase
      .from('videos')
      .update({ watched: true, watched_at: new Date().toISOString() })
      .eq('id', videoId)

    if (error) {
      console.error('Error marking video watched:', error)
    } else {
      loadVideos()
    }
  }

  const handleDeleteVideo = async (videoId: string) => {
    const { error } = await supabase.from('videos').delete().eq('id', videoId)

    if (error) {
      console.error('Error deleting video:', error)
    } else {
      setVideos(videos.filter((v) => v.id !== videoId))
    }
  }

  return (
    <div className="p-6">
      <h3 className="text-2xl font-bold mb-6">Video Watchlist</h3>

      <form onSubmit={handleAddVideo} className="mb-8 p-4 bg-gray-50 rounded-lg">
        <input
          type="text"
          placeholder="Video title"
          value={videoTitle}
          onChange={(e) => setVideoTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-600"
          required
        />
        <input
          type="url"
          placeholder="Video URL (YouTube, Vimeo, etc.)"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:outline-none focus:border-blue-600"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Add Video
        </button>
      </form>

      {loading ? (
        <p className="text-gray-600">Loading videos...</p>
      ) : videos.length === 0 ? (
        <p className="text-gray-600">No videos in your watchlist. Add one to get started!</p>
      ) : (
        <div className="space-y-4">
          {videos.map((video) => (
            <div key={video.id} className={`p-4 border rounded-lg hover:shadow-md transition ${
              video.watched ? 'bg-green-50 border-green-200' : 'border-gray-200'
            }`}>
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="text-lg font-semibold text-gray-900">{video.title}</h4>
                  <p className="text-gray-600 text-sm mt-1 break-all">{video.video_url}</p>
                  {video.watched && <span className="inline-block mt-2 bg-green-100 text-green-800 px-3 py-1 rounded text-sm">Watched</span>}
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                {!video.watched && (
                  <button
                    onClick={() => handleMarkWatched(video.id)}
                    className="bg-green-600 text-white px-3 py-1 rounded text-sm hover:bg-green-700 transition"
                  >
                    Mark Watched
                  </button>
                )}
                <button
                  onClick={() => handleDeleteVideo(video.id)}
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
