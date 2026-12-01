/** Backend API wrappers — same endpoints the old frontend called. */
import type { EpisodeData, SearchResult, WatchResult } from './types'

async function getJson<T>(url: string): Promise<T | null> {
  try {
    const r = await fetch(url)
    if (!r.ok) return null
    return (await r.json()) as T
  } catch {
    return null
  }
}

export function episodesUrl(
  t: { alias?: string; title: string; anime?: boolean; year?: number; tmdbId?: string },
  season?: number | string | null,
): string {
  const lookup = t.alias || t.title || ''
  return (
    '/api/episodes?q=' +
    encodeURIComponent(lookup) +
    '&type=' +
    encodeURIComponent(t.anime ? 'anime' : 'tv') +
    '&year=' +
    encodeURIComponent(String(t.year || '')) +
    (t.tmdbId ? '&tmdb=' + encodeURIComponent(t.tmdbId) : '') +
    (season ? '&s=' + encodeURIComponent(String(season)) : '')
  )
}

export function watchUrl(
  t: {
    alias?: string
    title: string
    anime?: boolean
    type?: string
    year?: number
    tmdbId?: string
    id?: string
    imdbId?: string
  },
  season?: number | string | null,
  episode?: number | string | null,
): string {
  const kind = t.anime ? 'anime' : t.type === 'tv' ? 'tv' : 'movie'
  const lookup = t.alias || t.title || ''
  return (
    '/api/watch?q=' +
    encodeURIComponent(lookup) +
    '&type=' +
    encodeURIComponent(kind) +
    '&year=' +
    encodeURIComponent(String(t.year || '')) +
    (t.tmdbId ? '&tmdb=' + encodeURIComponent(t.tmdbId) : '') +
    (t.id ? '&imdb=' + encodeURIComponent(t.id) : '') +
    (t.imdbId ? '&imdb=' + encodeURIComponent(t.imdbId) : '') +
    (season ? '&s=' + encodeURIComponent(String(season)) : '') +
    (episode ? '&e=' + encodeURIComponent(String(episode)) : '')
  )
}

export async function searchApi(
  q: string,
  type: string,
): Promise<{ results: SearchResult[]; error?: string } | null> {
  return getJson<{ results: SearchResult[]; error?: string }>(
    '/api/search?q=' + encodeURIComponent(q) + '&type=' + encodeURIComponent(type),
  )
}

export async function fetchEpisodes(
  t: { alias?: string; title: string; anime?: boolean; year?: number; tmdbId?: string },
  season?: number | string | null,
): Promise<EpisodeData | null> {
  return getJson<EpisodeData>(episodesUrl(t, season))
}

export async function fetchWatch(url: string): Promise<WatchResult | null> {
  return getJson<WatchResult>(url)
}

export async function checkHealth(): Promise<boolean> {
  const d = await getJson<{ source?: string }>('/api/health')
  return !!d && d.source === 'imdbinfo'
}

export async function liveLookup(query: string): Promise<SearchResult[]> {
  const letter = (/[a-z0-9]/.test((query.charAt(0) || 'a').toLowerCase()) ? query.charAt(0) : 'a').toLowerCase()
  const url = `https://v2.sg.media-imdb.com/suggestion/${letter}/${encodeURIComponent(query)}.json`
  try {
    const r = await fetch(url)
    if (!r.ok) return []
    const data = await r.json()
    const items = (data && data.d
      ? (data.d as Array<Record<string, unknown>>).filter(
          (x) =>
            x.l &&
            (x.qid === 'movie' ||
              x.qid === 'tvSeries' ||
              x.q === 'feature' ||
              x.q === 'TV series'),
        )
      : []
    ).slice(0, 24)
    return items.map((x) => ({
      title: String(x.l),
      year: Number(x.y) || 0,
      rating: 0,
      poster: (x.i as { imageUrl?: string } | undefined)?.imageUrl || '',
      type: (x.q === 'TV series' || x.qid === 'tvSeries' ? 'tv' : 'movie') as 'movie' | 'tv',
      live: true,
      url: x.id ? `https://www.imdb.com/title/${x.id}/` : '',
    }))
  } catch {
    return []
  }
}
