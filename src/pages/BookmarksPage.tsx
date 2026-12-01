import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookmarkX } from 'lucide-react'
import { WatchSection } from '@/components/WatchSection'
import { PosterGrid, SectionHead, TitleCard } from '@/components/TitleCard'
import { Button } from '@/components/ui/button'
import type { Bookmark, Title } from '@/lib/types'
import { getBookmarks } from '@/lib/bookmarks'
import { useWatch, titleToSelection } from '@/lib/useWatch'

export function BookmarksPage() {
  const { selection, setSelection, playerRef, selectEpisode } = useWatch()
  const [entries, setEntries] = useState<Bookmark[]>(() => getBookmarks())

  // Re-read bookmarks when returning to the tab (they may change from other pages)
  useEffect(() => {
    const onFocus = () => setEntries(getBookmarks())
    window.addEventListener('focus', onFocus)
    return () => window.removeEventListener('focus', onFocus)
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

      <SectionHead title="Bookmarks" subtitle="Your saved titles and episodes" />

      {entries.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <BookmarkX className="h-12 w-12 text-muted-foreground" />
          <p className="max-w-sm text-muted-foreground">
            No bookmarks yet. Tap the bookmark icon on any title or episode to save it here.
          </p>
          <Link to="/movies">
            <Button>Browse movies</Button>
          </Link>
        </div>
      ) : (
        <PosterGrid>
          {entries.map((b) => {
            const display: Title = { ...b.data, poster: b.poster || b.data.poster }
            return (
              <TitleCard
                key={b.id}
                title={display}
                onBookmarkToggle={() => setEntries(getBookmarks())}
                onSelect={() => {
                  const sel = titleToSelection(b.data)
                  if (b.kind === 'episode' && b.ep) {
                    sel.season = b.ep.s
                    sel.episode = b.ep.e
                    sel.episodeTitle = b.ep.name
                  }
                  setSelection(sel)
                }}
              />
            )
          })}
        </PosterGrid>
      )}
    </div>
  )
}
