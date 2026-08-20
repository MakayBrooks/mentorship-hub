import VideosSection from '@/components/VideosSection'

export default function VideosPage() {
  return (
    <div className="animate-fade-up">
      <h1 className="text-2xl font-semibold text-ink-100 mb-1">Video Watchlist</h1>
      <p className="text-ink-400 mb-8">Track videos to watch as you learn.</p>
      <VideosSection />
    </div>
  )
}
