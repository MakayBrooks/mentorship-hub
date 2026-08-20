'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const LINKS = [
  { href: '/dashboard', label: 'Overview' },
  { href: '/dashboard/modules', label: 'Modules' },
  { href: '/dashboard/notes', label: 'Notes' },
  { href: '/dashboard/videos', label: 'Videos' },
]

export default function DashboardNav({ username }: { username: string }) {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-10 border-b border-base-700/60 bg-base-950/85 backdrop-blur">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <span className="font-semibold text-ink-100 tracking-tight">
            Mentorship Hub
          </span>
          <div className="flex items-center gap-1">
            {LINKS.map((l) => {
              const active = l.href === '/dashboard' ? pathname === l.href : pathname.startsWith(l.href)
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'bg-brand-500/15 text-brand-400'
                      : 'text-ink-400 hover:text-ink-100 hover:bg-base-800'
                  }`}
                >
                  {l.label}
                </Link>
              )
            })}
          </div>
        </div>
        <span className="text-sm text-ink-400">
          Welcome, <span className="text-ink-100 font-medium">{username}</span>
        </span>
      </div>
    </nav>
  )
}
