import { useEffect, useState } from 'react'
import { Bookmark, Loader2, Play, Tv } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import { fetchEpisodes } from '@/lib/api'
import type { EpisodeData, Title } from '@/lib/types'
import { episodeBookmark, getBookmarks, saveBookmarks } from '@/lib/bookmarks'

export interface EpisodeSelection {
  season: number
  episode: number
  title?: string
  tmdb?: string
}

interface EpisodePanelProps {
  titleObj: Title
  onSelectEpisode: (ep: EpisodeSelection) => void
  current?: EpisodeSelection | null
}

export function EpisodePanel({ titleObj, onSelectEpisode, current }: EpisodePanelProps) {
  const [data, setData] = useState<EpisodeData | null>(null)
  const [season, setSeason] = useState<number>(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({})

  const title = titleObj.title
  const isAnime = !!titleObj.anime

  // Load season list when the title changes
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    setData(null)
    fetchEpisodes(
      {
        alias: titleObj.alias,
        title: titleObj.title,
        anime: isAnime,
        year: titleObj.year,
        tmdbId: titleObj.tmdbId,
      },
      1,
    )
      .then((res) => {
        if (cancelled) return
        if (!res || !res.success) {
          setError(res?.error || 'No episodes found for this title.')
          return
        }
        setData(res)
        setSeason(res.season || 1)
        if (res.episodes.length === 0) setError('No episodes found for this title.')
      })
      .catch(() => {
        if (!cancelled) setError('Could not load episodes. Is the server running?')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, isAnime, titleObj.year, titleObj.tmdbId])

  const loadSeason = (s: number) => {
    setSeason(s)
    setLoading(true)
    setError('')
    fetchEpisodes(
      {
        alias: titleObj.alias,
        title: titleObj.title,
        anime: isAnime,
        year: titleObj.year,
        tmdbId: titleObj.tmdbId,
      },
      s,
    )
      .then((res) => {
        if (!res || !res.success) {
          setError(res?.error || `No episodes found for season ${s}.`)
          return
        }
        setData(res)
        if (res.episodes.length === 0) setError(`No episodes found for season ${s}.`)
      })
      .catch(() => setError('Could not load episodes. Is the server running?'))
      .finally(() => setLoading(false))
  }

  const episodes = data?.episodes ?? []
  const seasons = data?.seasons ?? []

  const toggleEpisodeBookmark = (epNum: number) => {
    const bm = episodeBookmark(titleObj, season, epNum, data)
    const list = getBookmarks()
    const exists = list.some((b) => b.id === bm.id)
    saveBookmarks(exists ? list.filter((b) => b.id !== bm.id) : [...list, bm])
    setBookmarked((prev) => ({ ...prev, [bm.id]: !exists }))
  }

  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-surface-container-low/80 backdrop-blur">
      <div className="flex flex-wrap items-center gap-3 border-b border-white/[0.06] px-4 py-3">
        <div className="flex items-center gap-2">
          <Tv className="h-4 w-4 text-primary" />
          <h3 className="font-display text-sm font-semibold uppercase tracking-[0.08em]">
            Episodes
          </h3>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Season</span>
          <Select
            value={String(season)}
            onValueChange={(v) => loadSeason(Number(v))}
            disabled={seasons.length === 0}
          >
            <SelectTrigger className="h-8 w-28">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {seasons.map((s) => (
                <SelectItem key={s.number} value={String(s.number)}>
                  {s.name || `Season ${s.number}`}
                </SelectItem>
              ))}
              {seasons.length === 0 && (
                <SelectItem value={String(season)}>Season {season}</SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading && episodes.length === 0 ? (
        <div className="flex items-center justify-center gap-2 px-4 py-10 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading episodes…
        </div>
      ) : error && episodes.length === 0 ? (
        <div className="px-4 py-8 text-center text-sm text-muted-foreground">{error}</div>
      ) : (
        <ScrollArea className="h-[320px]">
          <ul className="divide-y divide-white/[0.04]">
            {episodes.map((ep) => {
              const bm = episodeBookmark(titleObj, season, ep.number, data)
              const isCurrent = current?.season === season && current?.episode === ep.number
              const isBm = bookmarked[bm.id] ?? getBookmarks().some((b) => b.id === bm.id)
              return (
                <li key={ep.number}>
                  <div
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 transition-colors',
                      isCurrent ? 'bg-primary/10' : 'hover:bg-white/[0.03]',
                    )}
                  >
                    <button
                      type="button"
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                      onClick={() =>
                        onSelectEpisode({
                          season,
                          episode: ep.number,
                          title: ep.name,
                          tmdb: titleObj.tmdbId,
                        })
                      }
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                        <Play className="ml-0.5 h-4 w-4 fill-current" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium text-foreground">
                          {ep.number}. {ep.name || `Episode ${ep.number}`}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted-foreground">
                          {ep.rating ? `★ ${ep.rating.toFixed(1)}` : ''}
                        </span>
                        {ep.overview && (
                          <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-muted-foreground">
                            {ep.overview}
                          </span>
                        )}
                      </span>
                    </button>
                    {isCurrent && (
                      <Badge variant="secondary" className="shrink-0 text-[10px] uppercase">
                        Playing
                      </Badge>
                    )}
                    <button
                      type="button"
                      aria-label={isBm ? 'Remove episode bookmark' : 'Bookmark episode'}
                      className={cn(
                        'shrink-0 rounded-full p-1.5 transition-colors hover:bg-white/10',
                        isBm ? 'text-primary' : 'text-muted-foreground hover:text-foreground',
                      )}
                      onClick={() => toggleEpisodeBookmark(ep.number)}
                    >
                      <Bookmark className={cn('h-4 w-4', isBm && 'fill-current')} />
                    </button>
                  </div>
                </li>
              )
            })}
          </ul>
        </ScrollArea>
      )}
      {loading && episodes.length > 0 && (
        <div className="flex items-center justify-center gap-2 border-t border-white/[0.06] px-4 py-2 text-xs text-muted-foreground">
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading season {season}…
        </div>
      )}
    </div>
  )
}
