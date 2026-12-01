/** Shared data shapes. Mirrors the catalog JSONs and the old SITE object. */

export interface Title {
  title: string
  year: number
  rating: number
  poster: string
  /** 'movie' | 'tv' — anime entries carry type 'tv' plus anime: true. */
  type: 'movie' | 'tv'
  id?: string
  url?: string
  tmdbId?: string
  imdbId?: string
  provider?: string
  /** Verified stream available (SITE.streams / sports entries). */
  ready?: boolean
  anime?: boolean
  alias?: string
  rank?: number
  /** Live search result (from /api/search or the IMDb suggestion API). */
  live?: boolean
  /** Index inside ALL (catalog + anime + streams + sports), as in the old app. */
  _i?: number
}

export interface Episode {
  number: number
  name: string
  still: string
  overview: string
  rating: number | null
}

export interface SeasonInfo {
  number: number
  name: string
}

export interface EpisodeData {
  success: boolean
  title: string
  id: string
  season: number
  poster: string
  seasons: SeasonInfo[]
  episodes: Episode[]
  source: string
  error?: string
}

export interface WatchResult {
  success: boolean
  url?: string
  alternates?: string[]
  provider?: string | null
  matchedTitle?: string
  matchedType?: string
  subtitles?: Array<{ url: string; label: string; lang: string }>
  source?: string
  server?: string
  error?: string
  tried?: number
}

export interface SearchResult {
  title: string
  year: number
  rating: number
  poster: string
  id?: string
  type: 'movie' | 'tv'
  url?: string
  live: boolean
}

export interface Bookmark {
  id: string
  title: string
  year: number
  rating: number
  poster: string
  type: 'tv' | 'movie' | 'anime'
  kind: 'title' | 'episode'
  data: Title
  ep: { s: number; e: number; name: string } | null
}

export interface CuePrefs {
  size: number
  color: string
  bg: string
  offset: number
}

export type ImdbFilter = 'all' | 'movie' | 'tv' | 'anime'
