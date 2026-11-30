# AetherStream + imdbinfo

Double-click `start.bat`. It starts the local server and opens the app at
`http://127.0.0.1:8765/index.html`. Close the small "IMDb App Server" window to stop it.

Pages (all five have a real HLS media player):
- `index.html` — Home: Ready to Watch, Latest Movies, Latest TV Shows and Anime rails
- `movies.html` — full movie catalog, verified stream titles first
- `tv.html` — full TV catalog with live episode lists
- `anime.html` — 36 top-rated anime with English title aliases for lookup
- `bookmarks.html` — posters saved with the player's "Add to Bookmarks" button (localStorage); shows "Nothing is bookmarked" when empty

Player:
- Click any poster to play in the hero. The player is a custom media player (not the
  browser's embedded controls): play/pause, seek bar, volume/mute, speed, theater mode
  and fullscreen, plus keyboard shortcuts (space, arrows, M, Esc). Retry finds another server.
- The placeholder theatre HUD and fake episode cards were removed.
- The **Episodes** panel appears only for TV shows and anime series. It lists real
  seasons and episodes from the stream provider; picking an episode plays that season
  and episode. Movies hide the panel and use the full width.
- `streams.json` holds 86 movie/TV titles verified by @Scraper. Those titles are
  marked **▶ READY** and are tried by their exact TMDB id first.
- Titles outside that set are resolved live by name. Anime uses an English alias
  (for example *Shingeki no kyojin* → *Attack on Titan*) because IMDb stores
  Japanese romanised titles.
- Search is live through **imdbinfo** (no API key): titles, years, ratings and posters.
  Opening a page directly as a local file still works for browsing the embedded catalog;
  playable streams need the local server (start.bat).

Files:
- `server.py` — imdbinfo search, stream resolver and episode list API
- `site.template.js` / `build_pages.py` / `code.html` / `search-panel.html` — page sources
- `imdb-titles.json`, `anime.json`, `streams.json` — catalog data
- `add_aliases.py` — adds English anime lookup aliases to `anime.json`
- `start.bat` — one-click launcher
- `preview-streams.jpg` — screenshot of live playback
