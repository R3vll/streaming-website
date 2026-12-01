# AetherStream + imdbinfo

OMNIX STREAMZ — a React + Vite + shadcn/ui frontend for the AetherStream
streaming site, served by the local Python backend (`server.py`).

## Run it

Double-click `start.bat`. On first run it builds the frontend automatically
(`npm install` + `npm run build`), then starts the server and opens the app at
`http://127.0.0.1:8765/`. Close the small "IMDb App Server" window to stop it.

Manual steps (same thing, step by step):

```sh
npm install
npm run build     # outputs the static site to dist/
python server.py  # serves dist/ + the /api backend on :8765
```

Development (hot reload, API proxied to the Python server on :8765):

```sh
npm run dev       # Vite dev server on http://127.0.0.1:5173
```

## Pages

All pages share one HLS media player (custom controls, not the browser's):
play/pause, seek bar, volume/mute, speed, theater mode, fullscreen, PiP, CC,
quality, cast, subtitle menu (including HLS tracks and uploaded .vtt/.srt),
dual subtitles, stats and clip panels, keyboard shortcuts (space, arrows ±10s,
M mute, F fullscreen, Esc). Retry finds another server.

- `/` — Home: search, genre chips, Latest Movies, Latest TV Shows, Anime and
  Ready to Watch rails
- `/movies` — full movie catalog, verified stream titles first
- `/tv` — full TV catalog with live episode lists
- `/anime` — 36 top-rated anime with English title aliases for lookup
- `/live-sports` — live channels and sports networks
- `/genre` — browse the catalog by genre
- `/bookmarks` — posters saved with the player's bookmark button
  (localStorage key `omnix_bookmarks`); shows an empty state when nothing is saved
- `/search` — full search results page

The **Episodes** panel appears only for TV shows and anime series. It lists real
seasons and episodes from the stream provider; picking an episode plays that
season and episode. Movies hide the panel.

- `streams.json` holds 86 movie/TV titles verified by @Scraper. Those titles are
  marked **▶ READY** and are tried by their exact TMDB id first.
- Titles outside that set are resolved live by name. Anime uses an English alias
  (for example *Shingeki no kyojin* → *Attack on Titan*) because IMDb stores
  Japanese romanised titles.
- Search is live through **imdbinfo** (no API key): titles, years, ratings and
  posters. Playable streams need the local server (start.bat); browsing the
  catalog works without it.

## Files

- `src/` — React app (Vite + TypeScript + Tailwind + shadcn/ui)
  - `src/components/ui/` — shadcn/ui primitives (button, card, badge, input,
    dialog, select, tabs, skeleton, scroll-area, tooltip, dropdown-menu,
    switch, slider, separator)
  - `src/components/Player.tsx` — the custom HLS player
  - `src/lib/data.ts` — catalog assembly from the JSON data files
  - `src/lib/api.ts` — calls to the Python backend (`/api/search`, `/api/watch`,
    `/api/episodes`, `/api/health`, `/api/clip`, `/api/subtitle`)
- `server.py` — imdbinfo search, stream resolver and episode list API; serves
  `dist/` when built
- `imdb-titles.json`, `anime.json`, `streams.json`, `movie-genres.json`,
  `sports.json` — catalog data
- `add_aliases.py` — adds English anime lookup aliases to `anime.json`
- `start.bat` — one-click launcher (builds first if needed)
- `preview-streams.jpg` — screenshot of live playback
