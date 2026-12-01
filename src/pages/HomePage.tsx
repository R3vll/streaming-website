import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Play, Sparkles } from 'lucide-react'
import { SearchPanel } from '@/components/SearchPanel'
import { WatchSection } from '@/components/WatchSection'
import { PosterGrid, SectionHead, TitleCard } from '@/components/TitleCard'
import { Button } from '@/components/ui/button'
import { SITE, byNewest, byRating, genreList, RECENT, withReady } from '@/lib/data'
import type { Title } from '@/lib/types'
import { useWatch } from '@/lib/useWatch'

const RAIL_COUNT = 12

export function HomePage() {
  const { selection, setSelection, playerRef, selectTitle, selectSearch, selectEpisode } = useWatch()

  const latestMovies = useMemo(
    () =>
      SITE.catalog
        .filter((t) => t.type === 'movie' && RECENT(t))
        .sort(byNewest)
        .slice(0, RAIL_COUNT),
    [],
  )
  const latestTv = useMemo(
    () =>
      SITE.catalog
        .filter((t) => t.type === 'tv' && RECENT(t))
        .sort(byNewest)
        .slice(0, RAIL_COUNT),
    [],
  )
  const topAnime = useMemo(() => [...SITE.anime].sort(byRating).slice(0, RAIL_COUNT), [])
  const ready = useMemo(() => withReady(SITE.catalog, SITE.streams).slice(0, RAIL_COUNT), [])
  const genres = useMemo(() => genreList().slice(0, 12), [])

  return (
    <div>
      <div ref={playerRef} className="scroll-mt-20">
        <WatchSection
          selection={selection}
          onClose={() => setSelection(null)}
          onSelectEpisode={selectEpisode}
        />
      </div>

      {/* Hero */}
      <section className="mb-10 rounded-2xl border border-[rgba(168,85,247,0.2)] bg-gradient-to-br from-surface-container-low via-surface to-surface-container px-6 py-10 sm:px-10">
        <div className="max-w-2xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            <Sparkles className="h-3.5 w-3.5" /> OMNIX STREAMZ
          </p>
          <h1 className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
            Watch anything.
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Instantly.
            </span>
          </h1>
          <p className="mt-3 text-base text-muted-foreground">
            Movies, TV shows and anime — search any title and start streaming. No account, no waiting.
          </p>
          <div className="mt-6">
            <SearchPanel onSelect={selectSearch} />
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {genres.map((g) => (
              <Link key={g} to={`/genre?g=${encodeURIComponent(g)}`}>
                <Button variant="outline" size="sm" className="rounded-full border-white/10 bg-white/[0.03] hover:border-primary/50 hover:bg-primary/10 hover:text-foreground">
                  {g}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Rails */}
      <section className="mb-10">
        <SectionHead title="Latest Movies" subtitle="Newest first" />
        <PosterGrid>
          {latestMovies.map((t: Title) => (
            <TitleCard key={t.title} title={t} onSelect={selectTitle} />
          ))}
        </PosterGrid>
        <div className="mt-4 text-right">
          <Link to="/movies">
            <Button variant="ghost" size="sm">
              <Play className="h-4 w-4" /> Browse all movies
            </Button>
          </Link>
        </div>
      </section>

      <section className="mb-10">
        <SectionHead title="Latest TV Shows" subtitle="Newest first" />
        <PosterGrid>
          {latestTv.map((t: Title) => (
            <TitleCard key={t.title} title={t} onSelect={selectTitle} />
          ))}
        </PosterGrid>
        <div className="mt-4 text-right">
          <Link to="/tv">
            <Button variant="ghost" size="sm">
              <Play className="h-4 w-4" /> Browse all TV shows
            </Button>
          </Link>
        </div>
      </section>

      <section className="mb-10">
        <SectionHead title="Animes" subtitle="Top rated" />
        <PosterGrid>
          {topAnime.map((t: Title) => (
            <TitleCard key={t.title} title={t} onSelect={selectTitle} />
          ))}
        </PosterGrid>
        <div className="mt-4 text-right">
          <Link to="/anime">
            <Button variant="ghost" size="sm">
              <Play className="h-4 w-4" /> Browse all anime
            </Button>
          </Link>
        </div>
      </section>

      <section className="mb-4">
        <SectionHead title="Ready to Watch" subtitle="Verified streams" />
        <PosterGrid>
          {ready.map((t: Title) => (
            <TitleCard key={t.title} title={t} onSelect={selectTitle} />
          ))}
        </PosterGrid>
      </section>
    </div>
  )
}
