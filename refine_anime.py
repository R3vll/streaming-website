import json
import pathlib
import re

from imdbinfo import get_movie

FIX_IDS = [
    "tt2560140",  # Attack on Titan
    "tt1355644",  # Fullmetal Alchemist: Brotherhood
    "tt0245429",  # Spirited Away
    "tt0119698",  # Princess Mononoke
    "tt5311514",  # Your Name
    "tt0115273",  # Cowboy Bebop
    "tt0116556",  # Neon Genesis Evangelion
    "tt0095327",  # Grave of the Fireflies
    "tt0347149",  # Howl's Moving Castle
    "tt0558023",  # Monster
    "tt0119874",  # Perfect Blue
    "tt0113568",  # Ghost in the Shell
    "tt0092065",  # Castle in the Sky
    "tt15251688",  # The Boy and the Heron
    "tt9335498",  # Demon Slayer
    "tt5626028",  # My Hero Academia
]

BAD = ("reaction", "behind the microphone", "making of", "creating", "call me by your name",
       "desu n", "redeath", "afro samurai champloo")

base = pathlib.Path(__file__).resolve().parent
data = json.loads((base / "anime.json").read_text(encoding="utf-8"))
items = [t for t in data["titles"] if not any(b in t["title"].lower() for b in BAD) and (t.get("rating") or 0) >= 6]
by_id = {t["id"]: t for t in items}

for imdb_id in FIX_IDS:
    try:
        m = get_movie(imdb_id)
    except Exception as exc:
        print("skip", imdb_id, type(exc).__name__)
        continue
    if not m or not m.title:
        continue
    kind = (m.kind or "").lower()
    ttype = "tv" if any(x in kind for x in ("series", "episode", "tv")) else "movie"
    by_id[m.imdbId] = {
        "title": m.title,
        "year": m.year,
        "rating": m.rating,
        "poster": m.cover_url or "",
        "id": m.imdbId,
        "type": ttype,
        "url": m.url,
        "anime": True,
    }
    print(m.title, m.year, m.rating)

out = sorted(by_id.values(), key=lambda t: -(t.get("rating") or 0))
(base / "anime.json").write_text(json.dumps({"count": len(out), "titles": out}, ensure_ascii=False, indent=1), encoding="utf-8")
print("final", len(out))
