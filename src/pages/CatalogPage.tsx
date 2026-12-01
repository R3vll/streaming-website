import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { WatchSection } from '@/components/WatchSection'
import { PosterGrid, SectionHead, TitleCard } from '@/components/TitleCard'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { SITE, byGenre, byNewest, byRating, genreList } from '@/lib/data'
import type { Title } from '@/lib/types'
import { useWatch } from '@/lib/useWatch'

export type CatalogKind = 'movie' | 'tv' | 'anime' | 'sports'

function sourceFor(kind: CatalogKind): Title[] {
  switch (kind) {
    case 'movie':
      return SITE.catalog.filter((t) => t.type === 'movie')
    case 'tv':
      return SITE.catalog.filter((t) => t.type === 'tv')
    case 'anime':
      return SITE.anime
    case 'sports':
      return SITE.sports
  }
}

const KIND_META: Record<CatalogKind, { title: string; subtitle: string }> = {
  movie: { title: 'Movies', subtitle: 'The full movie catalog' },
  tv: { title: 'TV Shows', subtitle: 'The full TV catalog' },
  anime: { title: 'Anime', subtitle: 'Top-rated anime, English aliases included' },
  sports: { title: 'Live Sports', subtitle: 'Live channels and sports networks' },
}

type SortKey = 'newest' | 'rating' | 'az'

export function CatalogPage({ kind }: { kind: CatalogKind }) {
  const { selection, setSelection, playerRef, selectTitle, selectEpisode } = useWatch()
  const [q, setQ] = useState('')
  const [sort, setSort] = useState<SortKey>('newest')
  const [genre, setGenre] = useState<string>('all')
  const [readyOnly, setReadyOnly] = useState(false)

  const meta = KIND_META[kind]
  const genres = useMemo(() => genreList(), [])
  const source = useMemo(() => sourceFor(kind), [kind])

  const items = useMemo(() => {
    let list = source
    if (genre !== 'all') list = byGenre(list, genre)
    if (readyOnly) list = list.filter((t) => t.ready)
    if (q.trim()) {
      const needle = q.trim().toLowerCase()
      list = list.filter((t) => t.title.toLowerCase().includes(needle))
    }
    switch (sort) {
      case 'newest':
        return [...list].sort(byNewest)
      case 'rating':
        return [...list].sort(byRating)
      case 'az':
        return [...list].sort((a, b) => a.title.localeCompare(b.title))
    }
  }, [source, genre, readyOnly, q, sort])

  return (
    <div>
      <div ref={playerRef} className="scroll-mt-20">
        <WatchSection
          selection={selection}
          onClose={() => setSelection(null)}
          onSelectEpisode={selectEpisode}
        />
      </div>

      <SectionHead title={meta.title} subtitle={meta.subtitle} />

      {/* Controls */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[220px] flex-1 sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={`Filter ${meta.title.toLowerCase()}…`}
            className="pl-9"
            aria-label="Filter titles"
          />
        </div>
        {kind !== 'sports' && (
          <Select value={genre} onValueChange={setGenre}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Genre" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All genres</SelectItem>
              {genres.map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Sort" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">Newest first</SelectItem>
            <SelectItem value="rating">Highest rated</SelectItem>
            <SelectItem value="az">A – Z</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant={readyOnly ? 'default' : 'outline'}
          size="sm"
          className="rounded-full"
          onClick={() => setReadyOnly((v) => !v)}
        >
          Ready only
        </Button>
        <span className="ml-auto text-sm text-muted-foreground">
          {items.length} title{items.length === 1 ? '' : 's'}
        </span>
      </div>

      {items.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          No titles match your filters.
        </p>
      ) : (
        <PosterGrid>
          {items.map((t: Title) => (
            <TitleCard key={`${t.title}-${t.type}`} title={t} onSelect={selectTitle} />
          ))}
        </PosterGrid>
      )}
    </div>
  )
}
