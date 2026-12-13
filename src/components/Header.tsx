import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Bell, Bookmark, Menu, Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export const NAV_LINKS = [
  { to: '/', label: 'Discover' },
  { to: '/movies', label: 'Movies' },
  { to: '/tv', label: 'TV Shows' },
  { to: '/anime', label: 'Anime' },
  { to: '/live-sports', label: 'Live Sports' },
  { to: '/bookmarks', label: 'Bookmarks' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [q, setQ] = useState('')
  const [mobileQ, setMobileQ] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const desktopInputRef = useRef<HTMLInputElement>(null)
  const mobileInputRef = useRef<HTMLInputElement>(null)

  // Close the mobile menu on navigation
  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const submitSearch = (value: string) => {
    const query = value.trim()
    if (!query) return
    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 h-16 border-b border-white/[0.06] bg-[#0a0f14]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-3 px-4 sm:px-6 xl:px-10">
        {/* Mobile hamburger */}
        <Button
          variant="ghost"
          size="icon"
          className="xl:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>

        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2">
          <img src="omnix-logo.png?v=20261213transparent" alt="OMNIX STREAMZ" className="h-10 w-auto" />
        </Link>

        {/* Desktop nav */}
        <nav className="ml-2 hidden items-center gap-1 xl:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-primary-container text-primary-foreground'
                    : 'text-muted-foreground hover:bg-white/5 hover:text-foreground',
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex-1" />

        {/* Desktop search */}
        <form
          className="hidden w-64 items-center md:flex lg:w-80"
          onSubmit={(e) => {
            e.preventDefault()
            submitSearch(q)
          }}
        >
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              ref={desktopInputRef}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search titles, people, genres…"
              className="h-9 rounded-full border-white/10 bg-white/[0.04] pl-9 pr-9"
              aria-label="Search"
            />
            {q && (
              <button
                type="button"
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                onClick={() => {
                  setQ('')
                  desktopInputRef.current?.focus()
                }}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>

        {/* Bell (decorative, as in the original) */}
        <Button variant="ghost" size="icon" className="relative hidden sm:inline-flex" aria-label="Notifications">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary" />
        </Button>

        {/* Avatar (decorative, as in the original) */}
        <div
          className="hidden h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-xs font-bold text-white sm:flex"
          aria-hidden
        >
          U
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-b border-white/[0.06] bg-[#0a0f14]/95 px-4 pb-4 pt-2 backdrop-blur-xl xl:hidden">
          <form
            className="mb-3"
            onSubmit={(e) => {
              e.preventDefault()
              submitSearch(mobileQ)
            }}
          >
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                ref={mobileInputRef}
                value={mobileQ}
                onChange={(e) => setMobileQ(e.target.value)}
                placeholder="Search titles, people, genres…"
                className="h-10 rounded-full border-white/10 bg-white/[0.04] pl-9 pr-9"
                aria-label="Search"
              />
              {mobileQ && (
                <button
                  type="button"
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground"
                  onClick={() => {
                    setMobileQ('')
                    mobileInputRef.current?.focus()
                  }}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </form>
          <nav className="flex flex-col" aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium',
                    isActive ? 'bg-primary-container text-primary-foreground' : 'text-muted-foreground hover:bg-white/5 hover:text-foreground',
                  )
                }
              >
                {l.to === '/bookmarks' && <Bookmark className="h-4 w-4" />}
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
