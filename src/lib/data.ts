/**
 * Catalog data. Assembles the same SITE object build_pages.py used to build:
 *   catalog (imdb-titles.json), anime (anime.json), streams (streams.json,
 *   verified titles only, with ready: true), sports (sports.json),
 *   genres (movie-genres.json, lowercase title -> genre list).
 * JSON files are imported directly; Vite bundles them.
 */
import catalogJson from '../../imdb-titles.json'
import animeJson from '../../anime.json'
import streamsJson from '../../streams.json'
import genresJson from '../../movie-genres.json'
import sportsJson from '../../sports.json'
import type { Title } from './types'

interface RawTitle {
  title: string
  year?: number | string
  rating?: number | string
  poster?: string
  type?: string
  id?: string
  url?: string
  tmdbId?: string
  imdbId?: string
  provider?: string
  anime?: boolean
  alias?: string
  rank?: number
  ready?: boolean
  stream?: { url?: string }
}

function toNum(v: number | string | undefined): number {
  const n = Number(v)
  return Number.isFinite(n) ? n : 0
}

function normalize(t: RawTitle): Title {
  return {
    title: t.title || '',
    year: toNum(t.year),
    rating: toNum(t.rating),
    poster: t.poster || '',
    type: t.type === 'tv' ? 'tv' : 'movie',
    id: t.id,
    url: t.url,
    tmdbId: t.tmdbId,
    imdbId: t.imdbId,
    provider: t.provider,
    anime: t.anime,
    alias: t.alias,
    rank: t.rank,
    ready: t.ready,
  }
}

const catalog: Title[] = (catalogJson as { titles: RawTitle[] }).titles.map(normalize)

const anime: Title[] = (animeJson as { titles: RawTitle[] }).titles.map(normalize)

/** Verified streams only (entries with a stream URL), flagged ready — as in build_pages.py. */
const streams: Title[] = (streamsJson as { titles: RawTitle[] }).titles
  .filter((t) => t.stream && t.stream.url)
  .map((t) => ({ ...normalize(t), ready: true }))

const sports: Title[] = (sportsJson as { titles: RawTitle[] }).titles.map(normalize)

const genres: Record<string, string[]> = genresJson as Record<string, string[]>

export const SITE = { catalog, anime, streams, sports, genres }

/** ALL = catalog + anime + streams + sports, with _i indices (old app order). */
export const ALL: Title[] = [...catalog, ...anime, ...streams, ...sports]
ALL.forEach((t, i) => {
  t._i = i
})

export function byNewest(a: Title, b: Title): number {
  return b.year - a.year || b.rating - a.rating
}

export function byRating(a: Title, b: Title): number {
  return b.rating - a.rating
}

export function thumbUrl(u: string, width = 300): string {
  if (!u) return u
  if (u.indexOf('m.media-amazon.com') < 0) return u
  return String(u).replace(/\._V1_\.(jpg|jpeg|png|webp)/i, `._V1_QL75_UX${width}_.$1`)
}

export const RECENT = (t: Title) => t.year <= 2026 && t.rating >= 7.5

/** Ready-first ordering with dedupe by lowercase title (old withReady). */
export function withReady(list: Title[], first: Title[]): Title[] {
  const seen = new Set<string>()
  return [...first, ...list].filter((t) => {
    const key = (t.title || '').toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function byGenre(list: Title[], genre: string): Title[] {
  if (genre === 'All') return list
  return list.filter((t) => {
    const gs = genres[(t.title || '').toLowerCase()] || []
    return gs.indexOf(genre) !== -1
  })
}

export const PREFERRED_GENRES = [
  'Action',
  'Adventure',
  'Animation',
  'Comedy',
  'Crime',
  'Documentary',
  'Drama',
  'Family',
  'Fantasy',
  'History',
  'Horror',
  'Music',
  'Mystery',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Biography',
  'War',
  'Sport',
  'Western',
  'Musical',
  'Short',
  'Film-Noir',
]

/** Genre list with counts, preferred order first then the rest alphabetically. */
export function genreList(): string[] {
  const counts: Record<string, number> = {}
  Object.keys(genres).forEach((k) => {
    ;(genres[k] || []).forEach((g) => {
      counts[g] = (counts[g] || 0) + 1
    })
  })
  const list = PREFERRED_GENRES.filter((g) => counts[g])
  Object.keys(counts)
    .filter((g) => PREFERRED_GENRES.indexOf(g) === -1)
    .sort()
    .forEach((g) => list.push(g))
  return list
}

export function titleId(t: Title): string {
  return t._i !== undefined
    ? String(t._i)
    : String(t.title || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
}
