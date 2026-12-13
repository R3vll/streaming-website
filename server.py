"""Local server for the AetherStream IMDb UI.

Serves the React + Vite frontend (the `dist/` build output, when present)
plus the imdbinfo search API and a live stream resolver so every movie,
TV show and anime poster can be played.
Start with start.bat (or: python server.py), then open
http://127.0.0.1:8765/
Build the frontend first with `npm install && npm run build`
(start.bat does this automatically on first run).
"""
import base64
import glob
import json
import os
import re
import shutil
import subprocess
import time
import unicodedata
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import parse_qs, urlparse

from imdbinfo import search_title

HOST = os.environ.get("HOST", "0.0.0.0")
PORT = int(os.environ.get("PORT", "8765"))
ROOT = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(ROOT, "dist")
# Serve the Vite build when it exists; otherwise fall back to the repo root
# (useful before the first `npm run build`).
STATIC_DIR = DIST if os.path.isfile(os.path.join(DIST, "index.html")) else ROOT
CACHE = {}
CACHE_SECONDS = 600

# Stream provider host is encoded so the brand is never written in the site files.
_STREAM_HOST = base64.b64decode("ZnJhbWV4dHY=").decode()
STREAM_BASE = "https://api." + _STREAM_HOST + ".cc"
WATCH_CACHE = {}
WATCH_SECONDS = 300
EPISODE_CACHE = {}
EPISODE_SECONDS = 3600
SUB_CACHE = {}
SUB_SECONDS = 1800
ANIME_CATALOG = {"at": 0, "items": []}
CLIPS_DIR = os.path.join(ROOT, "clips")
SPEEDTEST_BODY = b'\0' * (256 * 1024)
FFMPEG = shutil.which("ffmpeg") or ""
if not FFMPEG:
    found = glob.glob(os.path.join(os.path.expanduser("~"), "AppData", "Local", "hermes", "tools", "ffmpeg-*", "bin", "ffmpeg.exe"))
    FFMPEG = found[0] if found else ""

# Saved, verified stream links collected by the scraping bot. They are kept as
# a fallback for titles the live resolver cannot serve at the moment.
VERIFIED_BY_ID = {}
VERIFIED_BY_NAME = {}


def load_verified_streams():
    by_id, by_name = {}, {}
    try:
        with open(os.path.join(ROOT, "streams.json"), encoding="utf-8") as handle:
            rows = json.load(handle).get("titles", []) or []
    except Exception:
        return by_id, by_name
    for row in rows:
        url = (row.get("stream") or {}).get("url")
        if not url:
            continue
        entry = {
            "url": url,
            "title": row.get("title"),
            "type": row.get("type"),
            "year": row.get("year"),
            "server": (row.get("stream") or {}).get("server") or "Saved stream",
        }
        for key in (row.get("tmdbId"), row.get("imdbId")):
            if key:
                by_id[str(key)] = entry
        name = norm(row.get("title"))
        if name:
            by_name.setdefault((name, str(row.get("year") or "")), entry)
            by_name.setdefault((name, ""), entry)
    return by_id, by_name


STREAM_HEADERS = {
    "User-Agent": "Mozilla/5.0",
    "Origin": "https://" + _STREAM_HOST + ".cc",
    "Referer": "https://" + _STREAM_HOST + ".cc/",
}


def frame_get(path, **params):
    url = STREAM_BASE + path
    if params:
        url += "?" + urllib.parse.urlencode(params)
    req = urllib.request.Request(url, headers=STREAM_HEADERS)
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.loads(response.read().decode("utf-8", "replace"))


def fetch_subtitle(url):
    """Fetch a remote subtitle and return it as WebVTT for the local player."""
    if not str(url).lower().startswith(("http://", "https://")):
        raise ValueError("Invalid subtitle URL")
    cached = SUB_CACHE.get(url)
    if cached and time.time() - cached[0] < SUB_SECONDS:
        return cached[1]
    req = urllib.request.Request(url, headers=dict(STREAM_HEADERS, Accept="*/*"))
    with urllib.request.urlopen(req, timeout=25) as response:
        raw = response.read(4 * 1024 * 1024).decode("utf-8", "replace")
    text = raw.replace("\ufeff", "").replace("\r\n", "\n").replace("\r", "\n")
    if not text.lstrip().upper().startswith("WEBVTT"):
        text = re.sub(r"(\d{2}:\d{2}:\d{2}),(\d{3})", r"\1.\2", text)
        text = "WEBVTT\n\n" + text.lstrip()
    body = text.encode("utf-8")
    SUB_CACHE[url] = (time.time(), body)
    return body


def norm(value):
    text = unicodedata.normalize("NFKD", str(value or "")).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", text).strip()


def suggestion_search(q):
    """Fallback search via IMDb's public suggestion API.

    The imdbinfo scraper reads imdb.com/find, which bot-blocks (HTTP 202)
    Python TLS fingerprints on some networks. The suggestion endpoint
    returns the same titles/posters without a rating; it is only used
    when the scraper returns nothing.
    """
    letter = (q.strip()[:1].lower() or "a")
    url = "https://v3.sg.media-imdb.com/suggestion/%s/%s.json" % (
        urllib.parse.quote(letter, safe=""),
        urllib.parse.quote(q.strip(), safe=""),
    )
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0", "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        data = json.loads(resp.read().decode("utf-8", "replace"))
    items = []
    for row in data.get("d") or []:
        tid = row.get("id") or ""
        if not tid.startswith("tt"):
            continue
        qtype = str(row.get("q") or "").lower()
        items.append({
            "title": row.get("l") or "",
            "year": row.get("y"),
            "rating": None,
            "poster": (row.get("i") or {}).get("imageUrl") or "",
            "id": tid,
            "type": "tv" if ("tv" in qtype or "series" in qtype) else "movie",
            "url": "https://www.imdb.com/title/%s/" % tid,
            "live": True,
        })
    return items


VERIFIED_BY_ID, VERIFIED_BY_NAME = load_verified_streams()


def match_score(candidate, title, year):
    candidate_title = norm(candidate.get("title"))
    wanted = norm(title)
    if not wanted or not candidate_title:
        return 0
    if candidate_title == wanted:
        score = 100
    elif candidate_title.startswith(wanted) or wanted.startswith(candidate_title):
        score = 75
    elif wanted in candidate_title or candidate_title in wanted:
        score = 55
    else:
        wanted_words = set(wanted.split())
        candidate_words = set(candidate_title.split())
        score = int(45 * len(wanted_words & candidate_words) / max(1, len(wanted_words)))
    if score >= 50 and year and candidate.get("year"):
        if str(candidate["year"])[:4] == str(year)[:4]:
            score += 12
    return score


def anime_catalog():
    if ANIME_CATALOG["items"] and time.time() - ANIME_CATALOG["at"] < 6 * 3600:
        return ANIME_CATALOG["items"]
    items = []
    try:
        home = frame_get("/api/home")
        rails = (home or {}).get("rails", {})
        for key in ("popular_anime", "airing_anime"):
            for row in (rails.get(key, {}) or {}).get("results", []) or []:
                items.append({
                    "id": row.get("id"),
                    "title": row.get("title"),
                    "year": row.get("year"),
                    "type": "anime",
                })
    except Exception:
        pass
    seen = set()
    unique = []
    for item in items:
        key = (item["type"], str(item["id"]))
        if key not in seen:
            seen.add(key)
            unique.append(item)
    ANIME_CATALOG.update({"at": time.time(), "items": unique})
    return unique


def find_candidates(title, kind, year):
    pool = []
    if kind == "anime":
        pool.extend(anime_catalog())
    query_types = [kind] if kind in ("movie", "tv") else ["movie", "tv"]
    for query_type in query_types:
        try:
            data = frame_get("/api/search", q=title, type=query_type, page=1, per_page=20)
        except Exception:
            continue
        for row in (data or {}).get("results", []) or []:
            row_type = str(row.get("type") or query_type).lower()
            pool.append({
                "id": row.get("id"),
                "title": row.get("title"),
                "year": row.get("year"),
                "type": "anime" if kind == "anime" and row_type == "anime" else ("tv" if row_type in ("tv", "tvseries", "tvseries") else "movie"),
            })
    scored = []
    seen = set()
    for row in pool:
        if not row.get("id"):
            continue
        key = (row["type"], str(row["id"]))
        if key in seen:
            continue
        seen.add(key)
        score = match_score(row, title, year)
        if score >= 40:
            row["score"] = score
            scored.append(row)
    scored.sort(key=lambda x: -x["score"])
    return scored[:6]


def pick_subtitles(rows):
    def rank(s):
        lang = str(s.get("lang") or s.get("language") or "").lower()
        name = str(s.get("label") or s.get("language") or "").lower()
        english = lang in ("en", "eng", "english") or "english" in name
        return (0 if english else 1, name)

    picked = []
    seen = set()
    for s in sorted(rows or [], key=rank):
        label = str(s.get("label") or s.get("language") or s.get("lang") or "").strip() or "Unknown"
        key = re.sub(r"\s*\(\d+\)\s*$", "", label, flags=re.I).lower()
        if key in seen or not s.get("url"):
            continue
        seen.add(key)
        picked.append({"url": s["url"], "label": label,
                       "lang": s.get("lang") or s.get("language") or ""})
        if len(picked) >= 24:
            break
    return picked


def try_stream(params, label):
    try:
        data = frame_get("/api/stream", **params)
    except Exception as exc:
        return None, str(exc)[:120]
    sources = [s.get("url") for s in (data or {}).get("sources", []) or [] if s.get("url")]
    if (data or {}).get("success") and sources:
        direct = [u for u in sources if ".m3u8" in u]
        result = {
            "success": True,
            "url": (direct or sources)[0],
            "alternates": [u for u in sources if u != (direct or sources)[0]][:4],
            "provider": data.get("provider"),
            "matchedTitle": label,
            "matchedType": params.get("type"),
            "subtitles": pick_subtitles(data.get("subtitles")),
            "source": "stream",
        }
        return result, None
    return None, (data or {}).get("error") or (data or {}).get("code") or "no sources"


def verified_fallback(tmdb_id, imdb_id, title, year):
    """Return a previously saved, verified stream when the live source fails."""
    entry = None
    for key in (tmdb_id, imdb_id):
        if key and str(key) in VERIFIED_BY_ID:
            entry = VERIFIED_BY_ID[str(key)]
            break
    if not entry:
        entry = (VERIFIED_BY_NAME.get((norm(title), str(year or "")))
                 or VERIFIED_BY_NAME.get((norm(title), "")))
    if not entry:
        return None
    return {
        "success": True,
        "url": entry["url"],
        "alternates": [],
        "provider": None,
        "matchedTitle": entry["title"],
        "matchedType": entry["type"],
        "subtitles": [],
        "source": "saved",
        "server": entry["server"],
    }


def resolve_stream(title, kind, year, imdb_id, season, episode, refresh, tmdb_id=None):
    key = (norm(title), kind, str(year or ""), str(season or ""), str(episode or ""), str(tmdb_id or ""))
    if not refresh and key in WATCH_CACHE and time.time() - WATCH_CACHE[key][0] < WATCH_SECONDS:
        return WATCH_CACHE[key][1]

    errors = []
    if tmdb_id:
        params = {
            "type": kind, "id": tmdb_id, "tmdb_id": tmdb_id,
            "title": title, "year": year or "",
        }
        if imdb_id:
            params["imdb_id"] = imdb_id
        if season:
            params["s"] = season
        if episode:
            params["e"] = episode
        result, error = try_stream(params, title)
        if result:
            WATCH_CACHE[key] = (time.time(), result)
            return result
        errors.append("verified id: " + str(error)[:80])

    candidates = find_candidates(title, kind, year)
    for candidate in candidates:
        params = {
            "type": candidate["type"],
            "id": candidate["id"],
            "tmdb_id": candidate["id"],
            "title": candidate["title"],
            "year": candidate.get("year") or year or "",
        }
        if imdb_id:
            params["imdb_id"] = imdb_id
        if season:
            params["s"] = season
        if episode:
            params["e"] = episode
        result, error = try_stream(params, candidate.get("title"))
        if result:
            WATCH_CACHE[key] = (time.time(), result)
            return result
        errors.append(str(error)[:120])
    saved = verified_fallback(tmdb_id, imdb_id, title, year)
    if saved:
        WATCH_CACHE[key] = (time.time(), saved)
        return saved
    result = {
        "success": False,
        "error": errors[-1] if errors else "No matching stream for this title",
        "tried": len(candidates),
        "source": "stream",
    }
    WATCH_CACHE[key] = (time.time(), result)
    return result


def get_episodes(title, year, tmdb_id, season):
    key = (norm(title), str(tmdb_id or ""), str(season or ""))
    if key in EPISODE_CACHE and time.time() - EPISODE_CACHE[key][0] < EPISODE_SECONDS:
        return EPISODE_CACHE[key][1]

    candidates = []
    if tmdb_id:
        candidates.append({"id": tmdb_id, "title": title, "type": "tv"})
    candidates.extend(find_candidates(title, "tv", year))

    seen = set()
    for candidate in candidates[:5]:
        cid = str(candidate.get("id") or "")
        if not cid or cid in seen:
            continue
        seen.add(cid)
        try:
            detail = frame_get("/api/details", id=cid, type="tv")
        except Exception:
            continue
        seasons = (detail or {}).get("seasons") or []
        numbers = [s.get("season_number") for s in seasons if s.get("season_number")]
        if not numbers:
            continue
        chosen = int(season) if season and str(season).isdigit() else numbers[0]
        try:
            data = frame_get("/api/season", id=cid, type="tv", s=chosen)
        except Exception:
            continue
        episodes = (data or {}).get("episodes") or []
        if not episodes:
            continue
        result = {
            "success": True,
            "title": detail.get("title") or candidate.get("title") or title,
            "id": cid,
            "season": chosen,
            "poster": detail.get("poster") or "",
            "seasons": [{"number": s.get("season_number"), "name": s.get("name") or ("Season " + str(s.get("season_number")))} for s in seasons if s.get("season_number")],
            "episodes": [{
                "number": e.get("episode_number") or e.get("number"),
                "name": e.get("name") or ("Episode " + str(e.get("episode_number") or e.get("number"))),
                "still": e.get("still") or "",
                "overview": e.get("overview") or "",
                "rating": e.get("vote_average"),
            } for e in episodes],
            "source": "stream",
        }
        EPISODE_CACHE[key] = (time.time(), result)
        return result
    result = {"success": False, "error": "No episode list available for this title", "source": "stream"}
    EPISODE_CACHE[key] = (time.time(), result)
    return result


def shift_vtt(data, offset):
    """Move WebVTT cue times back by `offset` so a trimmed clip keeps its cues."""
    text = data.decode("utf-8", "replace")

    def repl(m):
        parts = m.group(0).split(":")
        h = int(parts[0]) if len(parts) == 3 else 0
        mi = int(parts[-2])
        sec = float(parts[-1])
        t = max(0.0, h * 3600 + mi * 60 + sec - offset)
        return "%02d:%02d:%06.3f" % (int(t // 3600), int((t % 3600) // 60), t % 60)

    return re.sub(r"\d+(?::\d+){1,2}\.\d{3}", repl, text).encode("utf-8")


def create_clip(url, start, duration, subtitle_url, title):
    if not FFMPEG:
        raise RuntimeError("ffmpeg is not available")
    if not url or not re.match(r"^https?://", url):
        raise RuntimeError("No stream URL available")
    os.makedirs(CLIPS_DIR, exist_ok=True)
    slug = re.sub(r"[^a-z0-9]+", "-", (title or "clip").lower()).strip("-")[:40] or "clip"
    name = "%s-%d.mp4" % (slug, int(time.time() * 1000))
    out = os.path.join(CLIPS_DIR, name)
    cmd = [FFMPEG, "-y", "-loglevel", "error", "-extension_picky", "0",
           "-allowed_extensions", "ALL", "-allowed_segment_extensions", "ALL",
           "-ss", "%.3f" % start, "-i", url, "-t", "%.3f" % duration]
    temp_sub = None
    if subtitle_url:
        try:
            raw = fetch_subtitle(subtitle_url)
            if raw:
                temp_sub = os.path.join(CLIPS_DIR, "subs-%d.vtt" % int(time.time() * 1000))
                with open(temp_sub, "wb") as fh:
                    fh.write(shift_vtt(raw, start))
                rel_sub = "clips/" + os.path.basename(temp_sub).replace("\\", "/")
                cmd += ["-vf", "subtitles=" + rel_sub]
        except Exception:
            temp_sub = None
    cmd += ["-c:v", "libx264", "-preset", "veryfast", "-crf", "22",
            "-c:a", "aac", "-movflags", "+faststart", out]
    try:
        done = subprocess.run(cmd, cwd=ROOT, capture_output=True, timeout=180)
        if done.returncode or not os.path.exists(out):
            raise RuntimeError((done.stderr or b"clip failed").decode("utf-8", "replace")[-200:])
    finally:
        if temp_sub:
            try:
                os.remove(temp_sub)
            except OSError:
                pass
    return "/clips/" + name


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=STATIC_DIR, **kwargs)

    def send_json(self, obj, status=200):
        body = json.dumps(obj, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        parsed = urlparse(self.path)
        query = parse_qs(parsed.query)
        if parsed.path == "/api/health":
            return self.send_json({"ok": True, "source": "imdbinfo", "streams": "ready"})
        if parsed.path == "/api/ping":
            return self.send_json({"ok": True, "t": time.time()})
        if parsed.path == "/api/speedtest":
            body = SPEEDTEST_BODY
            self.send_response(200)
            self.send_header("Content-Type", "application/octet-stream")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
            return
        if parsed.path == "/api/search":
            q = (query.get("q", [""])[0] or "").strip()
            kind = query.get("type", ["all"])[0]
            if not q:
                return self.send_json({"results": [], "count": 0, "source": "imdbinfo"})
            key = (q.lower(), kind)
            cached = CACHE.get(key)
            if cached and time.time() - cached[0] < CACHE_SECONDS:
                return self.send_json(cached[1])
            try:
                found = search_title(q)
                if found is None or not getattr(found, "titles", None):
                    raise RuntimeError("imdbinfo returned no results")
                items = []
                for t in (found.titles or []):
                    label = (t.kind or "").lower()
                    ttype = "tv" if any(x in label for x in ("series", "episode", "tv")) else "movie"
                    if kind != "all" and ttype != kind:
                        continue
                    items.append({
                        "title": t.title,
                        "year": t.year,
                        "rating": t.rating,
                        "poster": t.cover_url or "",
                        "id": t.imdbId,
                        "type": ttype,
                        "url": t.url,
                        "live": True,
                    })

                def rank(item):
                    title = (item["title"] or "").lower()
                    if title == q.lower():
                        tier = 0
                    elif title.startswith(q.lower()):
                        tier = 1
                    elif (" " + q.lower()) in (" " + title):
                        tier = 2
                    else:
                        tier = 3
                    return (tier, -(item["rating"] or 0), -(item["year"] or 0))

                items.sort(key=rank)
                data = {"results": items[:60], "count": len(items), "source": "imdbinfo"}
                CACHE[key] = (time.time(), data)
                return self.send_json(data)
            except Exception:
                try:
                    items = [it for it in suggestion_search(q) if kind == "all" or it["type"] == kind]
                    items.sort(key=lambda it: (0 if (it["title"] or "").lower() == q.lower() else 1,
                                               -(it["year"] or 0)))
                    data = {"results": items[:60], "count": len(items), "source": "imdb-suggestion"}
                    CACHE[key] = (time.time(), data)
                    return self.send_json(data)
                except Exception as exc:
                    return self.send_json({"results": [], "count": 0, "error": str(exc)[:200]}, 502)
        if parsed.path == "/api/episodes":
            title = (query.get("q", [""])[0] or "").strip()
            year = (query.get("year", [""])[0] or "").strip()
            tmdb_id = (query.get("tmdb", [""])[0] or "").strip()
            season = (query.get("s", [""])[0] or "").strip()
            if not title:
                return self.send_json({"success": False, "error": "Missing title"}, 400)
            try:
                return self.send_json(get_episodes(title, year, tmdb_id, season))
            except Exception as exc:
                return self.send_json({"success": False, "error": str(exc)[:200], "source": "stream"}, 502)
        if parsed.path == "/api/subtitle":
            url = (query.get("url", [""])[0] or "").strip()
            try:
                body = fetch_subtitle(url)
                self.send_response(200)
                self.send_header("Content-Type", "text/vtt; charset=utf-8")
                self.send_header("Access-Control-Allow-Origin", "*")
                self.send_header("Cache-Control", "public, max-age=1800")
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                self.wfile.write(body)
            except Exception as exc:
                self.send_json({"success": False, "error": str(exc)[:120]}, 502)
            return
        if parsed.path == "/api/watch":
            title = (query.get("q", [""])[0] or "").strip()
            kind = query.get("type", ["movie"])[0]
            if kind not in ("movie", "tv", "anime"):
                kind = "movie"
            year = (query.get("year", [""])[0] or "").strip()
            imdb_id = (query.get("imdb", [""])[0] or "").strip()
            tmdb_id = (query.get("tmdb", [""])[0] or "").strip()
            season = (query.get("s", [""])[0] or "").strip()
            episode = (query.get("e", [""])[0] or "").strip()
            refresh = query.get("refresh", [""])[0] == "1"
            if not title:
                return self.send_json({"success": False, "error": "Missing title"}, 400)
            try:
                return self.send_json(resolve_stream(title, kind, year, imdb_id, season, episode, refresh, tmdb_id))
            except Exception as exc:
                saved = verified_fallback(tmdb_id, imdb_id, title, year)
                if saved:
                    return self.send_json(saved)
                return self.send_json({"success": False, "error": str(exc)[:200], "source": "stream"}, 502)
        if parsed.path == "/api/clip":
            url = (query.get("url", [""])[0] or "").strip()
            sub_url = (query.get("subs", [""])[0] or "").strip()
            title = (query.get("title", [""])[0] or "clip").strip()
            try:
                start = max(0.0, float(query.get("start", ["0"])[0]))
                duration = min(30.0, max(5.0, float(query.get("duration", ["15"])[0])))
            except ValueError:
                return self.send_json({"success": False, "error": "Invalid clip range"}, 400)
            try:
                path = create_clip(url, start, duration, sub_url, title)
                return self.send_json({"success": True, "url": path, "duration": duration})
            except Exception as exc:
                return self.send_json({"success": False, "error": str(exc)[:200]}, 502)
        if parsed.path.startswith("/clips/"):
            # Clips are written under ROOT/clips, which is outside dist/.
            name = os.path.basename(parsed.path)
            path = os.path.join(CLIPS_DIR, name)
            if os.path.isfile(path) and name.endswith(".mp4"):
                self.send_response(200)
                self.send_header("Content-Type", "video/mp4")
                self.send_header("Content-Length", str(os.path.getsize(path)))
                self.send_header("Content-Disposition", 'attachment; filename="%s"' % name)
                self.end_headers()
                with open(path, "rb") as fh:
                    shutil.copyfileobj(fh, self.wfile)
                return
            return self.send_json({"success": False, "error": "Clip not found"}, 404)
        return super().do_GET()

    def log_message(self, fmt, *args):
        pass


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), Handler)
    print(f"IMDb app ready at http://{HOST}:{PORT}/ (serving {STATIC_DIR})")
    server.serve_forever()
