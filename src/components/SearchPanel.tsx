import { useEffect, useMemo, useRef, useState } from 'react'
import { Loader2, Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { SITE, thumbUrl } from '@/lib/data'
import type { SearchResult } from '@/lib/types'
import { checkHealth, liveLookup, searchApi } from '@/lib/api'

export interface SearchSelection {
  title: string
  type: 'movie' | 'tv' | 'anime'
  year?: number
  imdb?: string
  tmdb?: string
}

interface SearchPanelProps {
  onSelect: (sel: SearchSelection) => void
}

const TYPE_OPTIONS = [
  { value: 'movie', label: 'Movies' },
  { value: 'tv', label: 'TV Shows' },
  { value: 'anime', label: 'Anime' },
] as const

/** Live search with the same fallbacks as the old frontend:
 *  /api/search first, then the IMDb suggestion API, and for anime the local
 *  anime catalog (the backend only resolves movie/tv kinds). */
export async function runSearch(
  query: string,
  type: 'movie' | 'tv' | 'anime',
): Promise<SearchResult[]> {
  if (type === 'anime') {
    const needle = query.toLowerCase()
    return SITE.anime
      .filter(
        (t) =>
          t.title.toLowerCase().includes(needle) ||
          (t.alias || '').toLowerCase().includes(needle),
      )
      .slice(0, 24)
      .map((t) => ({
        title: t.title,
        year: t.year,
        rating: t.rating,
        poster: t.poster,
        id: t.id,
        type: 'tv' as const,
        live: false,
      }))
  }
  const res = await searchApi(query, type)
  let list = res?.results ?? []
  if (list.length === 0) {
    const live = await liveLookup(query)
    list = live.filter((r) => r.type === type)
  }
  return list
}

export function SearchPanel({ onSelect }: SearchPanelProps) {
  const [q, setQ] = useState('')
  const [type, setType] = useState<'movie' | 'tv' | 'anime'>('movie')
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])
  const [error, setError] = useState('')
  const [apiLive, setApiLive] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const searchSeq = useRef(0)

  // Close dropdown when clicking outside
  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  // Debounced search (250ms, min 2 chars)
  useEffect(() => {
    const query = q.trim()
    if (query.length < 2) {
      setResults([])
      setLoading(false)
      setError('')
      return
    }
    setLoading(true)
    const id = window.setTimeout(async () => {
      const seq = ++searchSeq.current
      try {
        const res = await runSearch(query, type)
        if (seq !== searchSeq.current) return
        setResults(res)
        setError(res.length === 0 ? 'No results found.' : '')
      } catch {
        if (seq !== searchSeq.current) return
        setResults([])
        setError('Search failed. Is the server running?')
      } finally {
        if (seq === searchSeq.current) setLoading(false)
      }
    }, 250)
    return () => window.clearTimeout(id)
  }, [q, type])

  // API health check for the "live" indicator
  useEffect(() => {
    let cancelled = false
    checkHealth().then((ok) => {
      if (!cancelled) setApiLive(ok)
    })
    return () => {
      cancelled = true
    }
  }, [])

  const visible = useMemo(
    () => (open && q.trim().length >= 2 ? results.slice(0, 8) : []),
    [open, q, results],
  )

  return (
    <div ref={boxRef} className="relative w-full">
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={q}
            onChange={(e) => {
              setQ(e.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setOpen(false)
            }}
            placeholder="Search titles, people, genres…"
            className="h-11 rounded-full border-white/10 bg-white/[0.04] pl-10 pr-9"
            aria-label="Search"
            role="combobox"
            aria-expanded={open}
          />
          {q && (
            <button
              type="button"
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
              onClick={() => {
                setQ('')
                inputRef.current?.focus()
              }}
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <div className="hidden gap-1 sm:flex" role="group" aria-label="Search type">
          {TYPE_OPTIONS.map((opt) => (
            <Button
              key={opt.value}
              variant={type === opt.value ? 'default' : 'outline'}
              size="sm"
              className="rounded-full"
              onClick={() => setType(opt.value)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Type pills (mobile) */}
      <div className="mt-2 flex gap-1 sm:hidden" role="group" aria-label="Search type">
        {TYPE_OPTIONS.map((opt) => (
          <Button
            key={opt.value}
            variant={type === opt.value ? 'default' : 'outline'}
            size="sm"
            className="rounded-full"
            onClick={() => setType(opt.value)}
          >
            {opt.label}
          </Button>
        ))}
      </div>

      {open && q.trim().length >= 2 && (
        <div className="absolute inset-x-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-white/10 bg-[#131224] shadow-[0_16px_48px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2 text-xs text-muted-foreground">
            <span>
              {loading ? (
                <span className="inline-flex items-center gap-1.5">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Searching…
                </span>
              ) : (
                `${results.length} result${results.length === 1 ? '' : 's'}`
              )}
            </span>
            <span className="flex items-center gap-1.5">
              <span className={`h-1.5 w-1.5 rounded-full ${apiLive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
              {apiLive ? 'Live search' : 'Offline catalog'}
            </span>
          </div>
          {error && !loading && (
            <div className="px-4 py-3 text-sm text-muted-foreground">{error}</div>
          )}
          <ul className="max-h-96 overflow-y-auto">
            {visible.map((r) => (
              <li key={`${r.id || r.title}-${r.year || ''}`}>
                <button
                  type="button"
                  className="flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors hover:bg-white/5"
                  onClick={() => {
                    setOpen(false)
                    onSelect({
                      title: r.title,
                      type,
                      year: r.year || undefined,
                      imdb: r.id,
                    })
                  }}
                >
                  <img
                    src={r.poster ? thumbUrl(r.poster) : '/placeholder.svg'}
                    alt=""
                    loading="lazy"
                    className="h-14 w-10 shrink-0 rounded object-cover"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src = '/placeholder.svg'
                    }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {r.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {r.year || ''}
                      {r.year ? ' · ' : ''}
                      {type === 'tv' ? 'TV' : type === 'anime' ? 'Anime' : 'Movie'}
                      {r.rating ? ` · ★ ${r.rating.toFixed(1)}` : ''}
                    </span>
                  </span>
                  {r.live && (
                    <Badge className="shrink-0 border-0 bg-secondary/90 text-[10px] font-bold uppercase text-[#062a30]">
                      Live
                    </Badge>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
