import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Loader2, Search } from 'lucide-react'
import { WatchSection } from '@/components/WatchSection'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { thumbUrl } from '@/lib/data'
import type { SearchResult } from '@/lib/types'
import { checkHealth } from '@/lib/api'
import { runSearch } from '@/components/SearchPanel'
import { useWatch } from '@/lib/useWatch'

const TYPE_OPTIONS = [
  { value: 'movie', label: 'Movies' },
  { value: 'tv', label: 'TV Shows' },
  { value: 'anime', label: 'Anime' },
] as const

export function SearchPage() {
  const { selection, setSelection, playerRef, selectSearch, selectEpisode } = useWatch()
  const [params, setParams] = useSearchParams()
  const initialQ = params.get('q') || ''
  const [q, setQ] = useState(initialQ)
  const [type, setType] = useState<'movie' | 'tv' | 'anime'>('movie')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])
  const [error, setError] = useState('')
  const [apiLive, setApiLive] = useState(false)
  const seqRef = useRef(0)

  // Keep the input in sync with the URL (header search navigates here)
  useEffect(() => {
    const urlQ = params.get('q') || ''
    if (urlQ !== q) setQ(urlQ)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params])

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
      const seq = ++seqRef.current
      try {
        const res = await runSearch(query, type)
        if (seq !== seqRef.current) return
        setResults(res)
        setError(res.length === 0 ? 'No results found.' : '')
      } catch {
        if (seq !== seqRef.current) return
        setResults([])
        setError('Search failed. Is the server running?')
      } finally {
        if (seq === seqRef.current) setLoading(false)
      }
    }, 250)
    return () => window.clearTimeout(id)
  }, [q, type])

  useEffect(() => {
    let cancelled = false
    checkHealth().then((ok) => {
      if (!cancelled) setApiLive(ok)
    })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div>
      <div ref={playerRef} className="scroll-mt-20">
        <WatchSection
          selection={selection}
          onClose={() => setSelection(null)}
          onSelectEpisode={selectEpisode}
        />
      </div>

      <h1 className="mb-1 font-display text-2xl font-bold uppercase tracking-[0.08em]">
        Search
      </h1>
      <p className="mb-6 text-sm text-muted-foreground">
        {apiLive ? 'Live search is on' : 'Offline catalog — start the server for live search'}
      </p>

      <form
        className="mb-6 flex flex-wrap items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault()
          setParams({ q: q.trim() })
        }}
      >
        <div className="relative min-w-[240px] flex-1 sm:max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search titles, people, genres…"
            className="h-11 rounded-full pl-10"
            aria-label="Search"
          />
        </div>
        <div className="flex gap-1" role="group" aria-label="Search type">
          {TYPE_OPTIONS.map((opt) => (
            <Button
              key={opt.value}
              type="button"
              variant={type === opt.value ? 'default' : 'outline'}
              size="sm"
              className="rounded-full"
              onClick={() => setType(opt.value)}
            >
              {opt.label}
            </Button>
          ))}
        </div>
      </form>

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-16 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" /> Searching…
        </div>
      ) : error ? (
        <p className="py-16 text-center text-muted-foreground">{error}</p>
      ) : (
        <>
          {q.trim().length >= 2 && (
            <p className="mb-4 text-sm text-muted-foreground">
              {results.length} result{results.length === 1 ? '' : 's'} for “{q.trim()}”
            </p>
          )}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
            {results.map((r) => (
              <button
                key={`${r.id || r.title}-${r.year || ''}`}
                type="button"
                className="group overflow-hidden rounded-xl border border-[rgba(168,85,247,0.2)] bg-surface-container-low/80 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_8px_32px_rgba(168,85,247,0.35)]"
                onClick={() =>
                  selectSearch({
                    title: r.title,
                    type,
                    year: r.year || undefined,
                    imdb: r.id,
                  })
                }
              >
                <div className="relative aspect-[2/3] overflow-hidden bg-surface-container">
                  <img
                    src={r.poster ? thumbUrl(r.poster) : '/placeholder.svg'}
                    alt={r.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => {
                      ;(e.target as HTMLImageElement).src = '/placeholder.svg'
                    }}
                  />
                  {r.live && (
                    <Badge className="absolute left-2 top-2 border-0 bg-secondary/90 px-2 py-0.5 text-[10px] font-bold uppercase text-[#062a30]">
                      Live
                    </Badge>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="line-clamp-2 font-display text-sm font-semibold leading-snug">
                    {r.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {r.year || ''}
                    {r.year ? ' · ' : ''}
                    {type === 'tv' ? 'TV' : type === 'anime' ? 'Anime' : 'Movie'}
                    {r.rating ? ` · ★ ${r.rating.toFixed(1)}` : ''}
                  </p>
                  <p className="mt-2 text-xs font-medium text-primary">View details →</p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
