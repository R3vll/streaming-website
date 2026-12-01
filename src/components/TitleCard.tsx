import { useState } from 'react'
import { Bookmark, Play, Star } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { thumbUrl } from '@/lib/data'
import type { Title } from '@/lib/types'
import { getBookmarks, saveBookmarks, titleBookmark } from '@/lib/bookmarks'

export function useBookmarkToggle(t: Title) {
  const [bookmarked, setBookmarked] = useState(() => {
    const id = titleBookmark(t).id
    return getBookmarks().some((b) => b.id === id)
  })
  const toggle = () => {
    const bm = titleBookmark(t)
    const list = getBookmarks()
    const exists = list.some((b) => b.id === bm.id)
    saveBookmarks(exists ? list.filter((b) => b.id !== bm.id) : [...list, bm])
    setBookmarked(!exists)
    return !exists
  }
  return { bookmarked, toggle }
}

interface TitleCardProps {
  title: Title
  onSelect?: (t: Title) => void
  showReady?: boolean
  onBookmarkToggle?: () => void
}

export function TitleCard({ title, onSelect, showReady = true, onBookmarkToggle }: TitleCardProps) {
  const [failed, setFailed] = useState(false)
  const { bookmarked, toggle } = useBookmarkToggle(title)
  const img = failed ? '/placeholder.svg' : thumbUrl(title.poster) || '/placeholder.svg'
  const isReady = !!title.ready
  const year = title.year || 0
  const typeLabel = title.anime ? 'Anime' : title.type === 'tv' ? 'TV' : 'Movie'

  return (
    <Card
      className="group relative cursor-pointer overflow-hidden rounded-xl border border-[rgba(168,85,247,0.2)] bg-surface-container-low/80 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_8px_32px_rgba(168,85,247,0.35)]"
      onClick={() => onSelect?.(title)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect?.(title)
        }
      }}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-surface-container">
        <img
          src={img}
          alt={title.title}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Hover play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#a855f7] to-[#9333ea] text-white shadow-[0_0_24px_rgba(168,85,247,0.6)]">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>
        {showReady && isReady && (
          <Badge className="absolute left-2 top-2 border-0 bg-secondary/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#062a30] shadow">
            <span className="mr-1.5 h-1.5 w-1.5 animate-pulse rounded-full bg-[#062a30]" />
            Ready
          </Badge>
        )}
        {title.rating > 0 && (
          <span className="absolute right-2 top-2 flex items-center gap-1 rounded-md bg-black/70 px-1.5 py-0.5 text-[11px] font-semibold text-amber-300">
            <Star className="h-3 w-3 fill-current" />
            {title.rating.toFixed(1)}
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="line-clamp-2 font-display text-sm font-semibold leading-snug text-foreground">
          {title.title}
        </h3>
        <div className="mt-1.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            {year ? `${year} · ` : ''}
            {typeLabel}
          </span>
          <button
            type="button"
            aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark'}
            className={cn(
              'rounded-full p-1 transition-colors hover:bg-white/10',
              bookmarked ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
            )}
            onClick={(e) => {
              e.stopPropagation()
              toggle()
              onBookmarkToggle?.()
            }}
          >
            <Bookmark className={cn('h-4 w-4', bookmarked && 'fill-current')} />
          </button>
        </div>
      </div>
    </Card>
  )
}

export function SectionHead({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_#ddb7ff]" />
      <div>
        <h2 className="font-display text-lg font-bold uppercase tracking-[0.08em] text-foreground sm:text-xl">
          {title}
        </h2>
        {subtitle && <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
    </div>
  )
}

export function PosterGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {children}
    </div>
  )
}
