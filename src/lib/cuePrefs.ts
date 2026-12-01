/** Subtitle cue preferences (localStorage 'aether-cue-prefs') and the
 *  HSV color-picker helpers — ported from site.template.js. */
import type { CuePrefs } from './types'

const KEY = 'aether-cue-prefs'

export const DEFAULT_CUE_PREFS: CuePrefs = {
  size: 1.05,
  color: '#ffffff',
  bg: 'rgba(0,0,0,0.7)',
  offset: 0,
}

export function loadCuePrefs(): CuePrefs {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (saved && typeof saved === 'object') {
      return {
        size: Number(saved.size) || DEFAULT_CUE_PREFS.size,
        color: saved.color || DEFAULT_CUE_PREFS.color,
        bg: saved.bg || DEFAULT_CUE_PREFS.bg,
        offset: typeof saved.offset === 'number' ? saved.offset : DEFAULT_CUE_PREFS.offset,
      }
    }
  } catch {
    /* ignore corrupt prefs */
  }
  return { ...DEFAULT_CUE_PREFS }
}

export function saveCuePrefs(prefs: CuePrefs) {
  try {
    localStorage.setItem(KEY, JSON.stringify(prefs))
  } catch {
    /* ignore */
  }
}

export const TEXT_COLOR_PRESETS = [
  { c: '#ffffff', label: 'White' },
  { c: '#5b9bd5', label: 'Blue' },
  { c: '#e8d44d', label: 'Yellow' },
  { c: '#10b239', label: 'Green' },
]

export function hexToRgb(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim())
  if (!m) return [255, 255, 255]
  const n = parseInt(m[1], 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function hexToHsv(hex: string): { h: number; s: number; v: number } {
  const [r0, g0, b0] = hexToRgb(hex)
  const r = r0 / 255
  const g = g0 / 255
  const b = b0 / 255
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  let h = 0
  if (d) {
    if (max === r) h = 60 * (((g - b) / d) % 6)
    else if (max === g) h = 60 * ((b - r) / d + 2)
    else h = 60 * ((r - g) / d + 4)
  }
  if (h < 0) h += 360
  return { h, s: max ? d / max : 0, v: max }
}

export function hsvToHex(h: number, s: number, v: number): string {
  const c = v * s
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
  const m = v - c
  let r = 0
  let g = 0
  let b = 0
  if (h < 60) {
    r = c
    g = x
  } else if (h < 120) {
    r = x
    g = c
  } else if (h < 180) {
    g = c
    b = x
  } else if (h < 240) {
    g = x
    b = c
  } else if (h < 300) {
    r = x
    b = c
  } else {
    r = c
    b = x
  }
  return (
    '#' +
    [r, g, b]
      .map((n) => ('0' + Math.round((n + m) * 255).toString(16)).slice(-2))
      .join('')
  )
}

/** CSS for the injected cue style element (native cues + overlay). */
export function cueStyleText(prefs: CuePrefs): string {
  return (
    `video::cue { font-size: ${prefs.size}em; color: ${prefs.color}; background: ${prefs.bg}; }` +
    `\n#subtitleOverlay { transform: translateY(-${prefs.offset}px); }` +
    `\n#subtitleOverlay span { font-size: ${prefs.size}em; color: ${prefs.color}; background: ${prefs.bg}; padding: 2px 8px; border-radius: 6px; }`
  )
}
