# PHP backend (InfinityFree-ready)

A drop-in PHP port of `server.py`, so OMNIX STREAMZ can run on PHP-only
hosting such as **InfinityFree** (no Python, no long-running process).

Endpoints match the Python server:

| Route | Purpose |
|---|---|
| `/api/health`, `/api/ping`, `/api/speedtest` | health checks |
| `/api/search?q=&type=` | IMDb search (find page scrape, suggestion API fallback) |
| `/api/episodes?q=&year=&tmdb=&s=` | season/episode list |
| `/api/watch?q=&type=&year=&imdb=&tmdb=&s=&e=&refresh=` | stream resolver |
| `/api/subtitle?url=` | subtitle proxy (SRT → WebVTT) |
| `/api/clip?url=&start=&duration=&subs=&title=` | ffmpeg clip (needs ffmpeg + exec, usually unavailable on free hosts) |
| `/clips/<name>.mp4` | generated clips |
| everything else | static frontend from `dist/` (or SPA fallback) |

## Local development

```sh
# from the repo root (php server on :8766 while the Python one uses :8765)
APP_ROOT="$PWD" php -S 127.0.0.1:8766 php/index.php
```

`APP_ROOT` tells the router where `dist/` and the JSON data files live when
`index.php` is not in the same folder as the frontend.

## Deploying to InfinityFree

1. Build the frontend: `npm install && npm run build`.
2. Upload the **contents of `dist/`** to `htdocs/`.
3. Upload `php/index.php` and `php/.htaccess` to `htdocs/`.
4. Upload the data files used by the backend: `streams.json` (optional,
   used as a verified-stream fallback), plus any JSON files the frontend
   fetches (`anime.json`, `imdb-titles.json`, `movie-genres.json`, ...).
5. Create a writable `cache/` (and `clips/` if you use the clip endpoint)
   inside `htdocs/` - the app writes its file cache there, falling back to
   the system temp dir when it is not writable.
6. Open your InfinityFree URL. `/api/health` should return
   `{"ok":true,"source":"imdbinfo","streams":"ready"}`.

## Host limitations to know about

- **No `exec`/ffmpeg** on typical free hosts: `/api/clip` returns a JSON
  error; everything else works.
- Requests are short-lived: caches are files in `cache/`, not memory.
- Outbound HTTPS (curl) must be allowed by the host - InfinityFree allows
  it, but some free hosts do not.
- `intl` is optional: without it, title normalisation falls back to
  `iconv`/ASCII.

The Python server (`server.py`) remains the reference implementation and
is still the better option on hosts that support Python (Render, Cloud Run).
