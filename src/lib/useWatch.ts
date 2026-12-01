import { useCallback, useEffect, useRef, useState } from 'react'
import type { WatchSelection } from '@/components/Player'
import type { EpisodeSelection } from '@/components/EpisodePanel'
import type { SearchSelection } from '@/components/SearchPanel'
import type { Title } from '@/lib/types'

export function titleToSelection(t: Title): WatchSelection {
  return {
    title: t.title,
    type: t.anime ? 'anime' : t.type,
    year: t.year || undefined,
    imdb: t.id || t.imdbId,
    tmdb: t.tmdbId,
    source: t,
  }
}

export function useWatch() {
  const [selection, setSelection] = useState<WatchSelection | null>(null)
  const playerRef = useRef<HTMLDivElement>(null)
  const lastTitleRef = useRef<string>('')

  const selectTitle = useCallback((t: Title) => {
    setSelection(titleToSelection(t))
  }, [])

  const selectSearch = useCallback((s: SearchSelection) => {
    setSelection({
      title: s.title,
      type: s.type,
      year: s.year,
      imdb: s.imdb,
      tmdb: s.tmdb,
    })
  }, [])

  const selectEpisode = useCallback((ep: EpisodeSelection) => {
    setSelection((prev) =>
      prev
        ? {
            ...prev,
            season: ep.season,
            episode: ep.episode,
            episodeTitle: ep.title,
            tmdb: ep.tmdb ?? prev.tmdb,
          }
        : prev,
    )
  }, [])

  // Scroll the player into view when a new title is selected (not on episode changes)
  useEffect(() => {
    if (selection && selection.title !== lastTitleRef.current) {
      lastTitleRef.current = selection.title
      playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (!selection) lastTitleRef.current = ''
  }, [selection])

  return { selection, setSelection, playerRef, selectTitle, selectSearch, selectEpisode }
}
