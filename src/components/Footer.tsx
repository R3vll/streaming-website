export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-surface">
      <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-6 xl:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <img src="omnix-logo.png?v=20261213transparent" alt="OMNIX STREAMZ" className="h-8 w-auto" />
            </div>
            <p className="mt-3 max-w-sm text-sm text-muted-foreground">
              Stream movies, TV shows and anime. Search any title and watch instantly.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
            <div>
              <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                Browse
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a className="hover:text-foreground" href="#/movies">Movies</a></li>
                <li><a className="hover:text-foreground" href="#/tv">TV Shows</a></li>
                <li><a className="hover:text-foreground" href="#/anime">Anime</a></li>
                <li><a className="hover:text-foreground" href="#/live-sports">Live Sports</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                Library
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li><a className="hover:text-foreground" href="#/bookmarks">Bookmarks</a></li>
                <li><a className="hover:text-foreground" href="#/genre">Genres</a></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                Status
              </h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  All systems operational
                </li>
                <li>Latency: 12.4ms</li>
                <li>NODE: PACIFIC-09</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-white/[0.06] pt-4 text-center text-xs text-muted-foreground">
          © 2088 AETHERFLIX GLOBAL MESH — OMNIX STREAMZ
        </div>
      </div>
    </footer>
  )
}
