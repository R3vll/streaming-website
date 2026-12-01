import { useRef } from 'react'
import { Player, selectionTitle, type WatchSelection } from '@/components/Player'
import { EpisodePanel, type EpisodeSelection } from '@/components/EpisodePanel'

interface WatchSectionProps {
  selection: WatchSelection | null
  onClose: () => void
  onSelectEpisode: (ep: EpisodeSelection) => void
}

/**
 * The player deck: the HLS player plus, for TV/anime, the episode panel below it.
 * Pages render this at the top when a title is selected.
 */
export function WatchSection({ selection, onClose, onSelectEpisode }: WatchSectionProps) {
  const ref = useRef<HTMLDivElement>(null)

  if (!selection) return null

  const isSeries = selection.type === 'tv' || selection.type === 'anime'

  return (
    <div ref={ref} className="mb-8 space-y-4">
      <Player
        selection={selection}
        onClose={onClose}
        onSelectEpisode={(ep) =>
          onSelectEpisode({
            season: ep.season,
            episode: ep.episode,
            title: ep.title,
            tmdb: ep.tmdb,
          })
        }
      />
      {isSeries && (
        <EpisodePanel
          titleObj={selectionTitle(selection)}
          current={
            selection.season != null && selection.episode != null
              ? { season: selection.season, episode: selection.episode, title: selection.episodeTitle, tmdb: selection.tmdb }
              : null
          }
          onSelectEpisode={onSelectEpisode}
        />
      )}
    </div>
  )
}
