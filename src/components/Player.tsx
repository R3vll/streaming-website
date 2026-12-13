import { useCallback, useEffect, useRef, useState } from 'react'
import Hls from 'hls.js'
import {
  BarChart3,
  Bookmark,
  Captions,
  Cast,
  Check,
  ChevronDown,
  Clock,
  Download,
  Eye,
  EyeOff,
  Gauge,
  Loader2,
  Maximize,
  Minimize,
  MonitorPlay,
  Palette,
  Pause,
  PictureInPicture2,
  Play,
  RefreshCw,
  RotateCcw,
  Scissors,
  Settings,
  SkipForward,
  Upload,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { fetchEpisodes, fetchWatch, watchUrl } from '@/lib/api'
import type { CuePrefs, Title, WatchResult } from '@/lib/types'
import {
  loadCuePrefs,
  saveCuePrefs,
  TEXT_COLOR_PRESETS,
} from '@/lib/cuePrefs'
import { getBookmarks, saveBookmarks, titleBookmark } from '@/lib/bookmarks'

export interface WatchSelection {
  title: string
  type: 'movie' | 'tv' | 'anime'
  year?: number
  imdb?: string
  tmdb?: string
  season?: number
  episode?: number
  episodeTitle?: string
  stream?: { url: string; provider?: string }
  /** Full catalog title when the selection came from a poster card. */
  source?: Title
}

interface PlayerProps {
  selection: WatchSelection | null
  onClose: () => void
  onSelectEpisode?: (ep: { season: number; episode: number; title?: string; tmdb?: string }) => void
}

interface ExtLink {
  url: string
  provider?: string
}

interface HlsSubTrack {
  id: number
  name: string
  lang?: string
  groupId?: string
}

interface ExtSub {
  label: string
  url: string
  kind: 'local' | 'remote'
  cues: { start: number; end: number; text: string }[]
}

interface Stats {
  throughput: number
  latency: number
  score: number
  buffer: number
  resolution: string
  bitrate: number
  dropped: number
  stalls: number
  fps: number
  errors: number
}

const SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2]
const UP_NEXT_DELAY = 5

const proxySubUrl = (u: string) => '/api/subtitle?url=' + encodeURIComponent(u)

function fmtTime(sec: number): string {
  if (!isFinite(sec) || sec < 0) sec = 0
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = Math.floor(sec % 60)
  return h > 0
    ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
    : `${m}:${String(s).padStart(2, '0')}`
}

function parseVttCues(text: string): { start: number; end: number; text: string }[] {
  const cues: { start: number; end: number; text: string }[] = []
  const toSec = (t: string) => {
    const parts = t.trim().split(':')
    let s = 0
    for (const p of parts) s = s * 60 + parseFloat(p.replace(',', '.'))
    return s
  }
  const blocks = text.replace(/\r/g, '').split(/\n\s*\n/)
  for (const block of blocks) {
    const lines = block.split('\n').filter((l) => l.trim() !== '')
    if (lines.length === 0) continue
    const timeIdx = lines.findIndex((l) => l.includes('-->'))
    if (timeIdx === -1) continue
    const [a, b] = lines[timeIdx].split('-->')
    if (!a || !b) continue
    const start = toSec(a)
    const end = toSec(b.split(' ')[0])
    const cueText = lines
      .slice(timeIdx + 1)
      .join('\n')
      .replace(/<[^>]+>/g, '')
      .trim()
    if (cueText) cues.push({ start, end, text: cueText })
  }
  return cues
}

function srtToVtt(srt: string): string {
  return (
    'WEBVTT\n\n' +
    srt
      .replace(/\r/g, '')
      .trim()
      .split(/\n\s*\n/)
      .map((block) => {
        const lines = block.split('\n')
        const timeIdx = lines.findIndex((l) => l.includes('-->'))
        if (timeIdx === -1) return block
        const time = lines[timeIdx].replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2')
        return [...lines.slice(timeIdx), time].join('\n').replace(lines[timeIdx], time)
      })
      .join('\n\n')
  )
}

/** Minimal Title built from a selection (for bookmarks / episode lookup). */
export function selectionTitle(sel: WatchSelection): Title {
  return (
    sel.source ?? {
      title: sel.title,
      year: sel.year || 0,
      rating: 0,
      poster: '',
      type: sel.type === 'anime' ? 'tv' : sel.type,
      anime: sel.type === 'anime',
      id: sel.imdb,
      tmdbId: sel.tmdb,
    }
  )
}

export function Player({ selection, onClose, onSelectEpisode }: PlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hlsRef = useRef<Hls | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const hideTimerRef = useRef<number | null>(null)
  const upNextTimerRef = useRef<number | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const overlayRef = useRef<string>('')

  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [links, setLinks] = useState<ExtLink[]>([])
  const [linkIdx, setLinkIdx] = useState(0)
  const [streamUrl, setStreamUrl] = useState('')
  const [streamProvider, setStreamProvider] = useState('')
  const [nextTitle, setNextTitle] = useState<{ season: number; episode: number; title?: string; tmdb?: string } | null>(null)

  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [bufferedEnd, setBufferedEnd] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [theater, setTheater] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [rate, setRate] = useState(1)

  const [levels, setLevels] = useState<{ height: number; bitrate: number }[]>([])
  const [levelIdx, setLevelIdx] = useState(-1)

  const [subTracks, setSubTracks] = useState<HlsSubTrack[]>([])
  const [activeSubId, setActiveSubId] = useState(-1)
  const [extSubs, setExtSubs] = useState<ExtSub[]>([])
  const [activeExtSub, setActiveExtSub] = useState(-1)
  const [dualSubs, setDualSubs] = useState(false)
  const [showCues, setShowCues] = useState(true)
  const [overlayCues, setOverlayCues] = useState<string[]>([])
  const [cuePrefs, setCuePrefs] = useState<CuePrefs>(() => loadCuePrefs())

  const [settingsOpen, setSettingsOpen] = useState(false)
  const [settingsView, setSettingsView] = useState<'main' | 'playback' | 'subtitle' | 'party'>('main')
  const [statsOpen, setStatsOpen] = useState(false)
  const [clipOpen, setClipOpen] = useState(false)
  const [stats, setStats] = useState<Stats>({
    throughput: 0,
    latency: 0,
    score: 100,
    buffer: 0,
    resolution: '—',
    bitrate: 0,
    dropped: 0,
    stalls: 0,
    fps: 0,
    errors: 0,
  })
  const [upNext, setUpNext] = useState<{ season: number; episode: number; title?: string; countdown: number } | null>(null)
  const [clipStart, setClipStart] = useState(0)
  const [clipDuration, setClipDuration] = useState(15)
  const [clipBusy, setClipBusy] = useState(false)
  const [clipMsg, setClipMsg] = useState('')
  const [castState, setCastState] = useState<'off' | 'connecting' | 'on'>('off')
  const [bookmarked, setBookmarked] = useState(false)
  const [seeking, setSeeking] = useState(false)
  const [seekValue, setSeekValue] = useState(0)

  const selectionKey = selection
    ? `${selection.title}|${selection.type}|${selection.season ?? ''}|${selection.episode ?? ''}|${selection.stream?.url ?? ''}`
    : ''

  // ---------- helpers ----------

  const destroyHls = useCallback(() => {
    if (hlsRef.current) {
      hlsRef.current.destroy()
      hlsRef.current = null
    }
  }, [])

  const computeOverlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    const lines: string[] = []
    // External subtitle (secondary — shown above primary when dual subs are on)
    if (activeExtSub >= 0 && extSubs[activeExtSub]) {
      const t = video.currentTime
      const cue = extSubs[activeExtSub].cues.find((c) => t >= c.start && t <= c.end)
      if (cue) lines.push(cue.text)
    }
    // Native/HLS text tracks
    for (let i = 0; i < video.textTracks.length; i++) {
      const track = video.textTracks[i]
      if (track.mode === 'hidden' && track.activeCues && track.activeCues.length > 0) {
        for (let j = 0; j < track.activeCues.length; j++) {
          const cue = track.activeCues[j] as VTTCue
          if (cue.text) lines.push(cue.text)
        }
      }
    }
    const joined = lines.join('\n')
    if (joined !== overlayRef.current) {
      overlayRef.current = joined
      setOverlayCues(lines)
    }
  }, [activeExtSub, extSubs])

  const attachStream = useCallback(
    (url: string) => {
      const video = videoRef.current
      if (!video) return
      destroyHls()
      setStatus('loading')
      setErrorMsg('')
      setSubTracks([])
      setActiveSubId(-1)
      setLevels([])
      setLevelIdx(-1)
      overlayRef.current = ''
      setOverlayCues([])

      if (Hls.isSupported() && /\.m3u8(\?|$)/i.test(url)) {
        const hls = new Hls({
          maxBufferLength: 30,
          maxMaxBufferLength: 120,
          enableWorker: true,
        })
        hlsRef.current = hls
        hls.loadSource(url)
        hls.attachMedia(video)
        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setLevels(
            (hls.levels || []).map((l) => ({ height: l.height, bitrate: l.bitrate })),
          )
          video.play().catch(() => {})
        })
        hls.on(Hls.Events.LEVEL_SWITCHED, (_e, data) => {
          setLevelIdx(data.level)
        })
        hls.on(Hls.Events.SUBTITLE_TRACKS_UPDATED, () => {
          setSubTracks(
            (hls.subtitleTracks || []).map((t) => ({
              id: t.id,
              name: t.name || t.lang || `Track ${t.id + 1}`,
              lang: t.lang,
              groupId: t.groupId,
            })),
          )
        })
        hls.on(Hls.Events.ERROR, (_e, data) => {
          if (data.fatal) {
            setStats((s) => ({ ...s, errors: s.errors + 1 }))
            if (data.type === Hls.ErrorTypes.NETWORK_ERROR) {
              hls.startLoad()
            } else if (data.type === Hls.ErrorTypes.MEDIA_ERROR) {
              hls.recoverMediaError()
            } else {
              setStatus('error')
              setErrorMsg('Playback failed. Try another server.')
            }
          }
        })
      } else {
        video.src = url
        video.play().catch(() => {})
      }
      setStreamUrl(url)
    },
    [destroyHls],
  )

  const loadWatch = useCallback(
    async (sel: WatchSelection) => {
      const video = videoRef.current
      if (!video) return
      setStatus('loading')
      setErrorMsg('')
      setUpNext(null)
      setNextTitle(null)
      setExtSubs([])
      setActiveExtSub(-1)
      setDualSubs(false)

      // Direct stream (a READY catalog title carries one in the future)
      if (sel.stream?.url) {
        const direct: ExtLink[] = [{ url: sel.stream.url, provider: sel.stream.provider || 'direct' }]
        setLinks(direct)
        setLinkIdx(0)
        setStreamProvider(sel.stream.provider || 'direct')
        attachStream(sel.stream.url)
        return
      }

      try {
        const url = watchUrl(
          sel.source ?? {
            title: sel.title,
            anime: sel.type === 'anime',
            type: sel.type,
            year: sel.year,
            tmdbId: sel.tmdb,
            id: sel.imdb,
          },
          sel.season,
          sel.episode,
        )
        const res: WatchResult | null = await fetchWatch(url)
        if (!res || !res.success || !res.url) {
          setStatus('error')
          setErrorMsg(res?.error || 'No playable stream found for this title.')
          return
        }
        const list: ExtLink[] = [
          { url: res.url, provider: res.provider || res.server || '' },
          ...(res.alternates || []).map((u) => ({ url: u })),
        ]
        setLinks(list)
        setLinkIdx(0)
        setStreamProvider(res.provider || res.server || '')
        // External subtitles from the API (fetched through the /api/subtitle proxy)
        const subs: ExtSub[] = []
        for (const s of res.subtitles || []) {
          try {
            const r = await fetch(proxySubUrl(s.url))
            if (r.ok) {
              const text = await r.text()
              const cues = parseVttCues(text)
              if (cues.length > 0) subs.push({ label: s.label, url: s.url, kind: 'remote', cues })
            }
          } catch {
            // ignore a subtitle that fails to load
          }
        }
        setExtSubs(subs)
        if (subs.length > 0) setActiveExtSub(0)
        attachStream(res.url)
      } catch {
        setStatus('error')
        setErrorMsg('Could not load a stream. Is the server running?')
      }
    },
    [attachStream],
  )

  // Load whenever the selection changes
  useEffect(() => {
    if (!selection) return
    setBookmarked(
      getBookmarks().some((b) => b.id === titleBookmark(selectionTitle(selection)).id),
    )
    loadWatch(selection)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectionKey])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      destroyHls()
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
      if (upNextTimerRef.current) window.clearInterval(upNextTimerRef.current)
    }
  }, [destroyHls])

  // ---------- video events ----------

  const onVideoPlay = () => {
    setPlaying(true)
    setStatus('idle')
  }
  const onVideoPause = () => setPlaying(false)
  const onVideoTimeUpdate = () => {
    const v = videoRef.current
    if (!v) return
    if (!seeking) setTime(v.currentTime)
    if (v.buffered.length > 0) setBufferedEnd(v.buffered.end(v.buffered.length - 1))
    computeOverlay()
  }
  const onVideoLoadedMetadata = () => {
    const v = videoRef.current
    if (v) setDuration(v.duration || 0)
  }
  const onVideoEnded = () => {
    setPlaying(false)
    if (nextTitle && onSelectEpisode) {
      setUpNext({ ...nextTitle, countdown: UP_NEXT_DELAY })
    }
  }
  const onVideoError = () => {
    setStatus('error')
    setErrorMsg('Playback failed. Try another server.')
  }

  // Up-next countdown
  useEffect(() => {
    if (!upNext) return
    upNextTimerRef.current = window.setInterval(() => {
      setUpNext((prev) => {
        if (!prev) return prev
        if (prev.countdown <= 1) {
          if (upNextTimerRef.current) window.clearInterval(upNextTimerRef.current)
          if (onSelectEpisode) {
            onSelectEpisode({ season: prev.season, episode: prev.episode, title: prev.title })
          }
          return null
        }
        return { ...prev, countdown: prev.countdown - 1 }
      })
    }, 1000)
    return () => {
      if (upNextTimerRef.current) window.clearInterval(upNextTimerRef.current)
    }
  }, [upNext, onSelectEpisode])

  // Next-episode lookup (for up-next): fetch the episode list and pick the next one
  useEffect(() => {
    if (!selection || (selection.type !== 'tv' && selection.type !== 'anime')) return
    if (selection.episode == null) return
    let cancelled = false
    const t = selectionTitle(selection)
    fetchEpisodes(
      {
        alias: t.alias,
        title: t.title,
        anime: !!t.anime,
        year: t.year,
        tmdbId: t.tmdbId,
      },
      selection.season || 1,
    )
      .then((res) => {
        if (cancelled) return
        if (!res || !res.success) {
          setNextTitle(null)
          return
        }
        const eps = res.episodes
        const idx = eps.findIndex((e) => e.number === selection.episode)
        if (idx >= 0 && idx + 1 < eps.length) {
          setNextTitle({
            season: selection.season || 1,
            episode: eps[idx + 1].number,
            title: eps[idx + 1].name,
            tmdb: selection.tmdb,
          })
        } else if (idx >= 0 && res.seasons.some((s) => s.number === (selection.season || 1) + 1)) {
          setNextTitle({ season: (selection.season || 1) + 1, episode: 1, tmdb: selection.tmdb })
        } else {
          setNextTitle(null)
        }
      })
      .catch(() => {
        if (!cancelled) setNextTitle(null)
      })
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectionKey])

  // Stats sampling (1s)
  useEffect(() => {
    const id = window.setInterval(() => {
      const v = videoRef.current
      if (!v || !selection) return
      const hls = hlsRef.current
      const buffer = v.buffered.length > 0 ? v.buffered.end(v.buffered.length - 1) - v.currentTime : 0
      const dropped = v.getVideoPlaybackQuality
        ? v.getVideoPlaybackQuality().droppedVideoFrames
        : 0
      const level = hls && hls.currentLevel >= 0 ? hls.levels[hls.currentLevel] : null
      const bitrate = level ? level.bitrate : 0
      const latency = hls ? Math.round(hls.latency || 0) : 0
      setStats((prev) => {
        const score = Math.max(
          0,
          Math.min(100, Math.round(100 - Math.max(0, 5 - buffer) * 8 - Math.min(30, dropped / 10) - prev.stalls * 5)),
        )
        return {
          throughput: bitrate > 0 ? Math.round(bitrate / 1000) : prev.throughput,
          latency,
          score,
          buffer: Math.round(buffer * 10) / 10,
          resolution: v.videoWidth ? `${v.videoWidth}×${v.videoHeight}` : '—',
          bitrate: Math.round(bitrate / 1000),
          dropped,
          stalls: prev.stalls,
          fps: 0,
          errors: prev.errors,
        }
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [selection])

  // Track textTracks cue changes (HLS subtitle tracks)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onCueChange = () => computeOverlay()
    const tracks = v.textTracks
    const listeners: { track: TextTrack; fn: () => void }[] = []
    for (let i = 0; i < tracks.length; i++) {
      const track = tracks[i]
      track.addEventListener('cuechange', onCueChange)
      listeners.push({ track, fn: onCueChange })
    }
    // Also watch for tracks added later (HLS adds them dynamically)
    const onAddTrack = () => {
      for (let i = 0; i < v.textTracks.length; i++) {
        const track = v.textTracks[i]
        if (!listeners.some((l) => l.track === track)) {
          track.addEventListener('cuechange', onCueChange)
          listeners.push({ track, fn: onCueChange })
        }
      }
    }
    v.textTracks.addEventListener('addtrack', onAddTrack)
    return () => {
      listeners.forEach(({ track, fn }) => track.removeEventListener('cuechange', fn))
      v.textTracks.removeEventListener('addtrack', onAddTrack)
    }
  }, [streamUrl, computeOverlay])

  // Keep native tracks hidden (we render our own overlay) or disabled (subs off)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    for (let i = 0; i < v.textTracks.length; i++) {
      const track = v.textTracks[i]
      if (activeSubId >= 0 || activeExtSub >= 0) {
        if (track.mode === 'disabled') track.mode = 'hidden'
      } else {
        track.mode = 'disabled'
      }
    }
  }, [activeSubId, activeExtSub])

  // ---------- controls ----------

  const pokeControls = useCallback(() => {
    setShowControls(true)
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current)
    hideTimerRef.current = window.setTimeout(() => {
      if (playing) setShowControls(false)
    }, 3500)
  }, [playing])

  useEffect(() => {
    pokeControls()
  }, [playing, pokeControls])

  const togglePlay = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) void v.play().catch(() => {})
    else v.pause()
  }, [])

  const seekBy = useCallback((delta: number) => {
    const v = videoRef.current
    if (!v) return
    v.currentTime = Math.max(0, Math.min(v.duration || 0, v.currentTime + delta))
  }, [])

  const toggleMute = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = !v.muted
    setMuted(v.muted)
  }, [])

  const toggleFullscreen = useCallback(async () => {
    const doc = document as any
    try {
      if (doc.fullscreenElement || doc.webkitFullscreenElement) {
        await (doc.exitFullscreen?.() ?? doc.webkitExitFullscreen?.())
        return
      }
      const el = containerRef.current as any
      if (!el) return
      const request = el.requestFullscreen?.() ?? el.webkitRequestFullscreen?.()
      if (!request) throw new Error('Fullscreen API unavailable')
      await request
      // Best effort: rotate phones to landscape while fullscreen.
      try {
        await (screen.orientation as any)?.lock?.('landscape')
      } catch {
        // Orientation lock unavailable (desktop / iOS) - ignore.
      }
    } catch {
      // iOS Safari has no element fullscreen - use native video fullscreen.
      // Otherwise fall back to theater for in-app browsers / embeds that
      // deny the Fullscreen API.
      const v = videoRef.current as any
      if (v?.webkitEnterFullscreen) v.webkitEnterFullscreen()
      else setTheater((t) => !t)
    }
  }, [])

  useEffect(() => {
    const doc = document as any
    const onFs = () => {
      const fs = !!(doc.fullscreenElement || doc.webkitFullscreenElement)
      setIsFullscreen(fs)
      if (!fs) {
        try {
          screen.orientation?.unlock?.()
        } catch {
          // Nothing to unlock - ignore.
        }
      }
    }
    doc.addEventListener('fullscreenchange', onFs)
    doc.addEventListener('webkitfullscreenchange', onFs)
    return () => {
      doc.removeEventListener('fullscreenchange', onFs)
      doc.removeEventListener('webkitfullscreenchange', onFs)
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('theater-open', theater)
    return () => document.body.classList.remove('theater-open')
  }, [theater])

  const togglePiP = useCallback(async () => {
    const v = videoRef.current
    if (!v || !document.pictureInPictureEnabled) return
    try {
      if (document.pictureInPictureElement) await document.exitPictureInPicture()
      else await v.requestPictureInPicture()
    } catch {
      // PiP unavailable for this stream
    }
  }, [])

  const retryAnother = useCallback(() => {
    if (links.length <= 1) return
    const next = (linkIdx + 1) % links.length
    setLinkIdx(next)
    setStreamProvider(links[next].provider || '')
    attachStream(links[next].url)
  }, [links, linkIdx, attachStream])

  const selectQuality = useCallback((idx: number) => {
    const hls = hlsRef.current
    setLevelIdx(idx)
    if (hls) hls.nextLevel = idx
  }, [])

  const selectSubTrack = useCallback((id: number) => {
    const hls = hlsRef.current
    setActiveSubId(id)
    if (hls) hls.subtitleTrack = id
    if (id >= 0) setActiveExtSub(-1)
  }, [])

  const selectExtSub = useCallback((idx: number) => {
    setActiveExtSub(idx)
    if (idx >= 0) {
      setActiveSubId(-1)
      const hls = hlsRef.current
      if (hls) hls.subtitleTrack = -1
    }
  }, [])

  const uploadSubFile = useCallback(async (file: File) => {
    const text = await file.text()
    const vtt = file.name.toLowerCase().endsWith('.srt') ? srtToVtt(text) : text
    const cues = parseVttCues(vtt)
    if (cues.length === 0) return
    const sub: ExtSub = { label: file.name, url: '', kind: 'local', cues }
    setExtSubs((prev) => {
      const next = [...prev, sub]
      setActiveExtSub(next.length - 1)
      return next
    })
    setActiveSubId(-1)
    const hls = hlsRef.current
    if (hls) hls.subtitleTrack = -1
  }, [])

  const updateCuePrefs = useCallback((patch: Partial<CuePrefs>) => {
    setCuePrefs((prev) => {
      const next = { ...prev, ...patch }
      saveCuePrefs(next)
      return next
    })
  }, [])

  const startCast = useCallback(() => {
    const w = window as unknown as { cast?: { framework?: { CastContext?: { getInstance: () => { requestSession: () => Promise<unknown> } } } } }
    const ctx = w.cast?.framework?.CastContext?.getInstance()
    if (!ctx) {
      setCastState('off')
      return
    }
    setCastState('connecting')
    ctx
      .requestSession()
      .then(() => setCastState('on'))
      .catch(() => setCastState('off'))
  }, [])

  const downloadClip = useCallback(async () => {
    if (!streamUrl) return
    setClipBusy(true)
    setClipMsg('')
    try {
      const start = Math.max(0, Math.floor(clipStart))
      const params = new URLSearchParams({
        url: streamUrl,
        start: String(start),
        duration: String(clipDuration),
        title: selection?.title || 'clip',
      })
      const res = await fetch(`/api/clip?${params.toString()}`)
      const data = await res.json()
      if (!res.ok || !data.success || !data.url) {
        throw new Error(data.error || 'clip failed')
      }
      const a = document.createElement('a')
      a.href = data.url
      a.download = `${(selection?.title || 'clip').replace(/[^\w\-]+/g, '_')}-${start}s.mp4`
      a.click()
      setClipMsg('Clip downloaded.')
    } catch {
      setClipMsg('Could not create the clip. Try a different stream.')
    } finally {
      setClipBusy(false)
    }
  }, [streamUrl, clipStart, clipDuration, selection])

  // Keyboard shortcuts
  const onContainerKeyDown = (e: React.KeyboardEvent) => {
    if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'SELECT') return
    switch (e.key) {
      case ' ':
        e.preventDefault()
        togglePlay()
        break
      case 'ArrowRight':
        e.preventDefault()
        seekBy(10)
        break
      case 'ArrowLeft':
        e.preventDefault()
        seekBy(-10)
        break
      case 'm':
      case 'M':
        toggleMute()
        break
      case 'f':
      case 'F':
        toggleFullscreen()
        break
      case 'Escape':
        if (theater) setTheater(false)
        break
    }
  }

  if (!selection) return null

  const displayTitle = selection.episodeTitle
    ? `${selection.title} — ${selection.episodeTitle}`
    : selection.title
  const episodeLabel =
    selection.season != null && selection.episode != null
      ? `S${selection.season} E${selection.episode}`
      : ''
  const cueStyle: React.CSSProperties = {
    fontSize: `${cuePrefs.size}em`,
    color: cuePrefs.color,
    backgroundColor: cuePrefs.bg,
    textShadow: '0 1px 2px rgba(0,0,0,0.8)',
    lineHeight: 1.35,
    padding: '2px 8px',
    borderRadius: '4px',
  }
  const progress = duration > 0 ? (seeking ? seekValue : time) / duration : 0
  const bufferedProgress = duration > 0 ? bufferedEnd / duration : 0

  return (
    <div
      id="playerChassis"
      ref={containerRef}
      tabIndex={0}
      onKeyDown={onContainerKeyDown}
      onMouseMove={pokeControls}
      onMouseLeave={() => {
        if (playing) setShowControls(false)
      }}
      className={cn(
        'relative w-full overflow-hidden rounded-xl border border-white/[0.06] bg-black outline-none',
        theater && 'theater',
        theater ? 'max-w-none' : 'max-w-[1100px]',
      )}
    >
      {/* Video */}
      <div className="player-screen relative aspect-video w-full bg-black">
        <video
          ref={videoRef}
          className="h-full w-full"
          playsInline
          onPlay={onVideoPlay}
          onPause={onVideoPause}
          onTimeUpdate={onVideoTimeUpdate}
          onLoadedMetadata={onVideoLoadedMetadata}
          onEnded={onVideoEnded}
          onError={onVideoError}
          onClick={togglePlay}
        />

        {/* Cue overlay */}
        {showCues && overlayCues.length > 0 && (
          <div
            className="pointer-events-none absolute inset-x-0 flex flex-col items-center gap-1 px-8 text-center text-base"
            style={{ bottom: `${96 + cuePrefs.offset}px` }}
          >
            {overlayCues.map((line, i) => (
              <span key={i} style={cueStyle} className="inline-block max-w-full whitespace-pre-wrap break-words">
                {line}
              </span>
            ))}
          </div>
        )}

        {/* Loading spinner */}
        {status === 'loading' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/60">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground">Loading stream…</p>
          </div>
        )}

        {/* Big play button */}
        {status !== 'loading' && !playing && (
          <button
            type="button"
            aria-label="Play"
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center bg-black/30"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#06b6d4] to-[#0891b2] text-white shadow-[0_0_40px_rgba(6,182,212,0.7)] transition-transform hover:scale-105">
              <Play className="ml-1 h-9 w-9 fill-current" />
            </span>
          </button>
        )}

        {/* Error state */}
        {status === 'error' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 p-6 text-center">
            <p className="text-base font-medium text-foreground">{errorMsg || 'Playback failed.'}</p>
            <div className="flex flex-wrap justify-center gap-2">
              {links.length > 1 && (
                <Button onClick={retryAnother}>
                  <RefreshCw className="h-4 w-4" /> Try another server
                </Button>
              )}
              <Button
                variant="outline"
                onClick={() => selection && loadWatch(selection)}
              >
                <RotateCcw className="h-4 w-4" /> Retry
              </Button>
            </div>
          </div>
        )}

        {/* Up next toast */}
        {upNext && (
          <div className="absolute right-4 top-4 flex items-center gap-3 rounded-lg border border-white/10 bg-black/80 px-4 py-3 backdrop-blur">
            <Clock className="h-4 w-4 text-primary" />
            <div className="text-sm">
              <p className="text-muted-foreground">Up next</p>
              <p className="font-medium text-foreground">
                S{upNext.season} E{upNext.episode}
                {upNext.title ? ` — ${upNext.title}` : ''}
              </p>
            </div>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {upNext.countdown}
            </span>
            <Button
              size="sm"
              onClick={() => {
                setUpNext(null)
                onSelectEpisode?.({ season: upNext.season, episode: upNext.episode, title: upNext.title })
              }}
            >
              <SkipForward className="h-4 w-4" /> Play now
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setUpNext(null)}>
              Cancel
            </Button>
          </div>
        )}

        {/* Title strip */}
        <div
          className={cn(
            'absolute inset-x-0 top-0 flex items-start justify-between gap-3 bg-gradient-to-b from-black/70 to-transparent px-4 pb-8 pt-3 transition-opacity duration-300',
            showControls ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          <div className="min-w-0">
            <h2 className="truncate font-display text-base font-bold text-white sm:text-lg">
              {displayTitle}
            </h2>
            <p className="mt-0.5 text-xs text-white/70">
              {episodeLabel}
              {episodeLabel && streamProvider ? ' · ' : ''}
              {streamProvider}
              {streamProvider && links.length > 1 ? ` · Server ${linkIdx + 1}/${links.length}` : ''}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10 hover:text-white"
              aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark'}
              onClick={() => {
                const bm = titleBookmark(selectionTitle(selection))
                const list = getBookmarks()
                const exists = list.some((b) => b.id === bm.id)
                saveBookmarks(exists ? list.filter((b) => b.id !== bm.id) : [...list, bm])
                setBookmarked(!exists)
              }}
            >
              <Bookmark className={cn('h-5 w-5', bookmarked && 'fill-current text-primary')} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10 hover:text-white"
              aria-label="Close player"
              onClick={onClose}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Control bar */}
        <div
          className={cn(
            'absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-3 pb-2 pt-10 transition-opacity duration-300',
            showControls ? 'opacity-100' : 'pointer-events-none opacity-0',
          )}
        >
          {/* Seek bar */}
          <div className="group relative mb-1 flex h-4 cursor-pointer items-center">
            <div className="relative h-1 w-full overflow-hidden rounded-full bg-white/20 transition-all group-hover:h-1.5">
              <div className="absolute inset-y-0 left-0 bg-white/30" style={{ width: `${bufferedProgress * 100}%` }} />
              <div className="absolute inset-y-0 left-0 bg-primary" style={{ width: `${progress * 100}%` }} />
            </div>
            <input
              type="range"
              min={0}
              max={duration || 0}
              step={0.1}
              value={seeking ? seekValue : time}
              aria-label="Seek"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              onChange={(e) => {
                const v = Number(e.target.value)
                setSeeking(true)
                setSeekValue(v)
                setTime(v)
              }}
              onMouseUp={() => {
                const v = videoRef.current
                if (v) v.currentTime = seekValue
                setSeeking(false)
              }}
              onTouchEnd={() => {
                const v = videoRef.current
                if (v) v.currentTime = seekValue
                setSeeking(false)
              }}
            />
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
              {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 fill-current" />}
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={() => seekBy(-10)} aria-label="Back 10 seconds">
              <RotateCcw className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={() => seekBy(10)} aria-label="Forward 10 seconds">
              <RefreshCw className="h-5 w-5" />
            </Button>
            <div className="group/vol flex items-center">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
                {muted || volume === 0 ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
              </Button>
              <div className="w-0 overflow-hidden transition-all group-hover/vol:w-20">
                <Slider
                  value={[muted ? 0 : volume * 100]}
                  onValueChange={([v]) => {
                    const vol = v / 100
                    setVolume(vol)
                    const el = videoRef.current
                    if (el) {
                      el.volume = vol
                      el.muted = vol === 0
                      setMuted(vol === 0)
                    }
                  }}
                  className="w-20"
                  aria-label="Volume"
                />
              </div>
            </div>
            <span className="ml-1 text-xs tabular-nums text-white/80">
              {fmtTime(seeking ? seekValue : time)} / {fmtTime(duration)}
            </span>
            <div className="flex-1" />
            {links.length > 1 && (
              <Button
                variant="ghost"
                size="sm"
                className="hidden text-white hover:bg-white/10 hover:text-white sm:inline-flex"
                onClick={retryAnother}
                title="Try another server"
              >
                <RefreshCw className="h-4 w-4" />
                Server {linkIdx + 1}/{links.length}
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className={cn('text-white hover:bg-white/10 hover:text-white', castState === 'on' && 'text-primary')}
              onClick={startCast}
              aria-label="Cast"
              title={castState === 'on' ? 'Casting' : 'Cast to TV'}
            >
              <Cast className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/10 hover:text-white"
              onClick={() => {
                setClipStart(Math.floor(time))
                setClipOpen((v) => !v)
                setStatsOpen(false)
                setSettingsOpen(false)
              }}
              aria-label="Clip"
              title="Make a clip"
            >
              <Scissors className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn('text-white hover:bg-white/10 hover:text-white', statsOpen && 'bg-white/10')}
              onClick={() => {
                setStatsOpen((v) => !v)
                setClipOpen(false)
                setSettingsOpen(false)
              }}
              aria-label="Stats"
              title="Playback stats"
            >
              <BarChart3 className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn('text-white hover:bg-white/10 hover:text-white', settingsOpen && 'bg-white/10')}
              onClick={() => {
                setSettingsOpen((v) => !v)
                setSettingsView('main')
                setStatsOpen(false)
                setClipOpen(false)
              }}
              aria-label="Settings"
              title="Settings"
            >
              <Settings className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={togglePiP} aria-label="Picture in picture">
              <PictureInPicture2 className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn('text-white hover:bg-white/10 hover:text-white', theater && 'bg-white/10')}
              onClick={() => setTheater((v) => !v)}
              aria-label="Theater mode"
              title="Theater mode"
            >
              <MonitorPlay className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white" onClick={toggleFullscreen} aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}>
              {isFullscreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Settings menu */}
        {settingsOpen && (
          <div className="absolute bottom-20 right-3 z-20 w-72 overflow-hidden rounded-xl border border-white/10 bg-[#101a22] text-foreground shadow-[0_16px_48px_rgba(0,0,0,0.6)]">
            {settingsView === 'main' && (
              <div className="p-1.5">
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm hover:bg-white/5"
                  onClick={() => setSettingsView('playback')}
                >
                  <span className="flex items-center gap-2.5"><Gauge className="h-4 w-4 text-muted-foreground" /> Playback speed</span>
                  <span className="flex items-center gap-1 text-muted-foreground">{rate}× <ChevronDown className="h-3.5 w-3.5 -rotate-90" /></span>
                </button>
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm hover:bg-white/5"
                  onClick={() => setSettingsView('subtitle')}
                >
                  <span className="flex items-center gap-2.5"><Captions className="h-4 w-4 text-muted-foreground" /> Subtitles</span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    {activeExtSub >= 0 ? extSubs[activeExtSub]?.label : activeSubId >= 0 ? subTracks.find((t) => t.id === activeSubId)?.name : 'Off'}
                    <ChevronDown className="h-3.5 w-3.5 -rotate-90" />
                  </span>
                </button>
                {levels.length > 1 && (
                  <div className="flex items-center justify-between px-3 py-2.5 text-sm">
                    <span className="flex items-center gap-2.5"><Gauge className="h-4 w-4 text-muted-foreground" /> Quality</span>
                    <Select value={String(levelIdx)} onValueChange={(v) => selectQuality(Number(v))}>
                      <SelectTrigger className="h-8 w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="-1">Auto</SelectItem>
                        {levels.map((l, i) => (
                          <SelectItem key={i} value={String(i)}>
                            {l.height}p ({Math.round(l.bitrate / 1000)} kbps)
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
                <button
                  type="button"
                  className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-sm hover:bg-white/5"
                  onClick={() => setSettingsView('party')}
                >
                  <span className="flex items-center gap-2.5"><Users className="h-4 w-4 text-muted-foreground" /> Watch party</span>
                  <ChevronDown className="h-3.5 w-3.5 -rotate-90 text-muted-foreground" />
                </button>
                <div className="flex items-center justify-between px-3 py-2.5 text-sm">
                  <span className="flex items-center gap-2.5"><Eye className="h-4 w-4 text-muted-foreground" /> Show subtitles</span>
                  <Switch checked={showCues} onCheckedChange={setShowCues} />
                </div>
                <div className="flex items-center justify-between px-3 py-2.5 text-sm">
                  <span className="flex items-center gap-2.5"><Captions className="h-4 w-4 text-muted-foreground" /> Dual subtitles</span>
                  <Switch checked={dualSubs} onCheckedChange={setDualSubs} disabled={extSubs.length === 0 || subTracks.length === 0} />
                </div>
              </div>
            )}

            {settingsView === 'playback' && (
              <div className="p-1.5">
                <button type="button" className="mb-1 flex w-full items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-white/5" onClick={() => setSettingsView('main')}>
                  <ChevronDown className="h-4 w-4 rotate-90" /> Playback speed
                </button>
                {SPEEDS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    className={cn('flex w-full items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-white/5', rate === s && 'text-primary')}
                    onClick={() => {
                      setRate(s)
                      const v = videoRef.current
                      if (v) v.playbackRate = s
                      setSettingsView('main')
                    }}
                  >
                    {s === 1 ? 'Normal' : `${s}×`}
                    {rate === s && <Check className="h-4 w-4" />}
                  </button>
                ))}
              </div>
            )}

            {settingsView === 'subtitle' && (
              <div className="p-1.5">
                <button type="button" className="mb-1 flex w-full items-center gap-1 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-white/5" onClick={() => setSettingsView('main')}>
                  <ChevronDown className="h-4 w-4 rotate-90" /> Subtitles
                </button>
                <button
                  type="button"
                  className={cn('flex w-full items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-white/5', activeSubId === -1 && activeExtSub === -1 && 'text-primary')}
                  onClick={() => {
                    selectExtSub(-1)
                    selectSubTrack(-1)
                  }}
                >
                  Off
                  {activeSubId === -1 && activeExtSub === -1 && <Check className="h-4 w-4" />}
                </button>
                {subTracks.map((t) => (
                  <button
                    key={`hls-${t.id}`}
                    type="button"
                    className={cn('flex w-full items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-white/5', activeSubId === t.id && 'text-primary')}
                    onClick={() => selectSubTrack(t.id)}
                  >
                    {t.name}
                    {activeSubId === t.id && <Check className="h-4 w-4" />}
                  </button>
                ))}
                {extSubs.map((s, i) => (
                  <button
                    key={`ext-${i}`}
                    type="button"
                    className={cn('flex w-full items-center justify-between rounded-md px-3 py-2 text-sm hover:bg-white/5', activeExtSub === i && 'text-primary')}
                    onClick={() => selectExtSub(i)}
                  >
                    {s.label}
                    {activeExtSub === i && <Check className="h-4 w-4" />}
                  </button>
                ))}
                <div className="mt-2 border-t border-white/[0.06] px-3 py-2.5">
                  <p className="mb-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">Subtitle style</p>
                  <div className="mb-2 flex items-center gap-2">
                    <Palette className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <div className="flex flex-wrap gap-1.5">
                      {TEXT_COLOR_PRESETS.map((c) => (
                        <button
                          key={c.c}
                          type="button"
                          aria-label={`Text color ${c.label}`}
                          className={cn('h-6 w-6 rounded-full border-2', cuePrefs.color === c.c ? 'border-primary' : 'border-transparent')}
                          style={{ backgroundColor: c.c }}
                          onClick={() => updateCuePrefs({ color: c.c })}
                        />
                      ))}
                      <label className="relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-[10px] text-muted-foreground" title="Custom color">
                        +
                        <input
                          type="color"
                          value={cuePrefs.color}
                          onChange={(e) => updateCuePrefs({ color: e.target.value })}
                          className="absolute h-0 w-0 opacity-0"
                          aria-label="Custom subtitle color"
                        />
                      </label>
                    </div>
                  </div>
                  <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="w-12 shrink-0">Size</span>
                    <Slider
                      value={[cuePrefs.size]}
                      min={0.7}
                      max={2}
                      step={0.05}
                      onValueChange={([v]) => updateCuePrefs({ size: v })}
                      className="flex-1"
                    />
                    <span className="w-12 text-right tabular-nums">{cuePrefs.size.toFixed(2)}em</span>
                  </div>
                  <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="w-12 shrink-0">Offset</span>
                    <Slider
                      value={[cuePrefs.offset]}
                      min={-100}
                      max={100}
                      step={5}
                      onValueChange={([v]) => updateCuePrefs({ offset: v })}
                      className="flex-1"
                    />
                    <span className="w-8 text-right tabular-nums">{cuePrefs.offset}px</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5"><EyeOff className="h-3.5 w-3.5" /> Background</span>
                    <Switch
                      checked={cuePrefs.bg !== 'transparent'}
                      onCheckedChange={(v) => updateCuePrefs({ bg: v ? 'rgba(0,0,0,0.6)' : 'transparent' })}
                    />
                  </div>
                  <Button variant="outline" size="sm" className="mt-3 w-full" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="h-4 w-4" /> Upload .vtt / .srt
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".vtt,.srt"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0]
                      if (f) void uploadSubFile(f)
                      e.target.value = ''
                    }}
                  />
                </div>
              </div>
            )}

            {settingsView === 'party' && (
              <div className="p-4">
                <button type="button" className="mb-2 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground" onClick={() => setSettingsView('main')}>
                  <ChevronDown className="h-4 w-4 rotate-90" /> Watch party
                </button>
                <p className="text-sm text-muted-foreground">
                  Watch party sync is not available in this build. Share the title with a friend and press play together.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Stats panel */}
        {statsOpen && (
          <div className="absolute bottom-20 left-3 z-20 w-72 rounded-xl border border-white/10 bg-[#101a22]/95 p-4 text-sm shadow-[0_16px_48px_rgba(0,0,0,0.6)] backdrop-blur">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.08em]">Stats for nerds</h3>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setStatsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
              <dt className="text-muted-foreground">Connection</dt>
              <dd className="text-right font-medium">
                <Badge variant={stats.score >= 80 ? 'default' : stats.score >= 50 ? 'secondary' : 'destructive'} className="text-[10px]">
                  {stats.score} / 100
                </Badge>
              </dd>
              <dt className="text-muted-foreground">Throughput</dt>
              <dd className="text-right tabular-nums">{stats.throughput} kbps</dd>
              <dt className="text-muted-foreground">Latency</dt>
              <dd className="text-right tabular-nums">{stats.latency} ms</dd>
              <dt className="text-muted-foreground">Buffer health</dt>
              <dd className="text-right tabular-nums">{stats.buffer.toFixed(1)}s</dd>
              <dt className="text-muted-foreground">Resolution</dt>
              <dd className="text-right tabular-nums">{stats.resolution}</dd>
              <dt className="text-muted-foreground">Bitrate</dt>
              <dd className="text-right tabular-nums">{stats.bitrate} kbps</dd>
              <dt className="text-muted-foreground">Dropped frames</dt>
              <dd className="text-right tabular-nums">{stats.dropped}</dd>
              <dt className="text-muted-foreground">Stalls</dt>
              <dd className="text-right tabular-nums">{stats.stalls}</dd>
              <dt className="text-muted-foreground">Errors</dt>
              <dd className="text-right tabular-nums">{stats.errors}</dd>
            </dl>
          </div>
        )}

        {/* Clip panel */}
        {clipOpen && (
          <div className="absolute bottom-20 left-3 z-20 w-80 rounded-xl border border-white/10 bg-[#101a22]/95 p-4 text-sm shadow-[0_16px_48px_rgba(0,0,0,0.6)] backdrop-blur">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.08em]">Make a clip</h3>
              <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setClipOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-14 shrink-0">Start</span>
              <Slider
                value={[clipStart]}
                min={0}
                max={Math.max(0, Math.floor(duration) - 5)}
                step={1}
                onValueChange={([v]) => setClipStart(v)}
                className="flex-1"
              />
              <span className="w-12 text-right tabular-nums">{fmtTime(clipStart)}</span>
            </div>
            <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
              <span className="w-14 shrink-0">Length</span>
              <Slider
                value={[clipDuration]}
                min={5}
                max={30}
                step={5}
                onValueChange={([v]) => setClipDuration(v)}
                className="flex-1"
              />
              <span className="w-12 text-right tabular-nums">{clipDuration}s</span>
            </div>
            <Button className="w-full" onClick={() => void downloadClip()} disabled={clipBusy}>
              {clipBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
              Download clip
            </Button>
            {clipMsg && <p className="mt-2 text-xs text-muted-foreground">{clipMsg}</p>}
          </div>
        )}
      </div>
    </div>
  )
}
