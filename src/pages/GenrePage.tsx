import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { WatchSection } from '@/components/WatchSection'
import { PosterGrid, SectionHead, TitleCard } from '@/components/TitleCard'
import { Button } from '@/components/ui/button'
import { ALL, byGenre, genreList } from '@/lib/data'
import type { Title } from '@/lib/types'
import { useWatch } from '@/lib/useWatch'
import { cn } from '@/lib/utils'

export function GenrePage() {
  const { selection, setSelection, playerRef, selectTitle, selectEpisode } = useWatch()
  const [params, setParams] = useSearchParams()
  const active = params.get('g') || 'all'
  const [visible, setVisible] = useState(60)

  const genres = useMemo(() => genreList(), [])
  const items = useMemo(() => {
    if (active === 'all') return ALL
    return byGenre(ALL, active)
  }, [active])

  const shown = items.slice(0, visible)

  return (
    <div>
      <div ref={playerRef} className="scroll-mt-20">
        <WatchSection
          selection={selection}
          onClose={() => setSelection(null)}
          onSelectEpisode={selectEpisode}
        />
      </div>

      <SectionHead title="Browse by Genre" subtitle="Pick a genre to filter the catalog" />

      <div className="mb-6 flex flex-wrap gap-2">
        <Button
          variant={active === 'all' ? 'default' : 'outline'}
          size="sm"
          className={cn('rounded-full', active !== 'all' && 'border-white/10 bg-white/[0.03]')}
          onClick={() => {
            setParams({})
            setVisible(60)
          }}
        >
          All
        </Button>
        {genres.map((g) => (
          <Button
            key={g}
            variant={active === g ? 'default' : 'outline'}
            size="sm"
            className={cn('rounded-full', active !== g && 'border-white/10 bg-white/[0.03]')}
            onClick={() => {
              setParams({ g })
              setVisible(60)
            }}
          >
            {g}
          </Button>
        ))}
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        {items.length} title{items.length === 1 ? '' : 's'}
        {active !== 'all' ? ` in ${active}` : ''}
      </p>

      {items.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">No titles in this genre.</p>
      ) : (
        <>
          <PosterGrid>
            {shown.map((t: Title) => (
              <TitleCard key={`${t.title}-${t.type}`} title={t} onSelect={selectTitle} />
            ))}
          </PosterGrid>
          {items.length > shown.length && (
            <div className="mt-6 text-center">
              <Button variant="outline" onClick={() => setVisible((v) => v + 60)}>
                Load more ({items.length - shown.length} remaining)
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
