import json
import pathlib
import re
import time

from imdbinfo import search_title

NAMES = [
    "Attack on Titan", "Death Note", "Fullmetal Alchemist Brotherhood", "Naruto",
    "One Piece", "Demon Slayer", "My Hero Academia", "Spirited Away",
    "Princess Mononoke", "Your Name", "A Silent Voice", "Cowboy Bebop",
    "Samurai Champloo", "Trigun", "Neon Genesis Evangelion", "Sailor Moon",
    "Dragon Ball Z", "Steins Gate", "Re Zero Starting Life in Another World",
    "Tokyo Ghoul", "Chainsaw Man", "Jujutsu Kaisen", "Cyberpunk Edgerunners",
    "Vinland Saga", "Monster", "Perfect Blue", "Ghost in the Shell", "Akira",
    "Grave of the Fireflies", "Howl's Moving Castle", "Castle in the Sky",
    "Ponyo", "Weathering With You", "Suzume", "The Boy and the Heron",
    "Bleach", "Gintama", "Hunter x Hunter", "Fate Zero",
]


def norm(s):
    return re.sub(r"[^a-z0-9]+", " ", (s or "").lower()).strip()


out = []
seen = set()
for name in NAMES:
    try:
        found = search_title(name)
    except Exception as exc:
        print("skip", name, type(exc).__name__)
        continue
    picked = None
    for t in (found.titles or []):
        if not t.rating:
            continue
        key = norm(t.title)
        if key == norm(name) or norm(name) in key or key in norm(name):
            picked = t
            break
    if not picked:
        for t in (found.titles or []):
            if t.rating:
                picked = t
                break
    if not picked:
        continue
    key = (picked.imdbId,)
    if key in seen:
        continue
    seen.add(key)
    kind = (picked.kind or "").lower()
    ttype = "tv" if any(x in kind for x in ("series", "episode", "tv")) else "movie"
    out.append({
        "title": picked.title,
        "year": picked.year,
        "rating": picked.rating,
        "poster": picked.cover_url or "",
        "id": picked.imdbId,
        "type": ttype,
        "url": picked.url,
        "anime": True,
    })
    print(f"{picked.title} ({picked.year}) {picked.rating}")
    time.sleep(0.15)

path = pathlib.Path(__file__).resolve().parent / "anime.json"
path.write_text(json.dumps({"count": len(out), "titles": out}, ensure_ascii=False, indent=1), encoding="utf-8")
print("saved", len(out), "anime titles to", path)
