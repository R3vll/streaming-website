/** Bookmarks in localStorage — same key and shape as the old app, so
 *  existing bookmarks carry over. */
import { titleId } from './data'
import type { Bookmark, EpisodeData, Title } from './types'

export const BM_KEY = 'omnix_bookmarks'

export function getBookmarks(): Bookmark[] {
  try {
    const arr = JSON.parse(localStorage.getItem(BM_KEY) || '[]')
    return Array.isArray(arr) ? (arr as Bookmark[]) : []
  } catch {
    return []
  }
}

export function saveBookmarks(list: Bookmark[]) {
  try {
    localStorage.setItem(BM_KEY, JSON.stringify(list))
  } catch {
    /* storage unavailable — bookmarks just don't persist */
  }
}

export function titleBookmark(t: Title): Bookmark {
  return {
    id: 't:' + titleId(t),
    title: t.title || '',
    year: t.year || 0,
    rating: t.rating || 0,
    poster: t.poster || '',
    type: t.anime ? 'anime' : t.type === 'tv' ? 'tv' : 'movie',
    kind: 'title',
    data: t,
    ep: null,
  }
}

export function episodeBookmark(
  t: Title,
  s: number | string,
  e: number | string,
  episodeData: EpisodeData | null,
): Bookmark {
  const ep = ((episodeData && episodeData.episodes) || []).filter(
    (x) => Number(x.number) === Number(e),
  )[0]
  return {
    id: 'e:' + titleId(t) + ':' + s + ':' + e,
    title: (t.title || '') + ' · S' + s + ' E' + e,
    year: t.year || 0,
    rating: t.rating || 0,
    poster: (ep && ep.still) || t.poster || '',
    type: t.anime ? 'anime' : 'tv',
    kind: 'episode',
    data: t,
    ep: { s: Number(s), e: Number(e), name: ep ? ep.name : '' },
  }
}
