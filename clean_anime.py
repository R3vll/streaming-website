import json
import pathlib

from imdbinfo import search_title

p = pathlib.Path(__file__).resolve().parent / "anime.json"
d = json.loads(p.read_text(encoding="utf-8"))
bad_ids = {"tt1355644", "tt0115273", "tt0558023", "tt0119874", "tt0092065"}
bad_words = ("honest vision", "atari", "teater", "mit einem", "peacemaker", "episode #")
d["titles"] = [t for t in d["titles"]
               if t["id"] not in bad_ids
               and (t.get("rating") or 0) >= 6
               and not any(w in t["title"].lower() for w in bad_words)]
seen = {t["id"] for t in d["titles"]}

found = search_title("Fullmetal Alchemist Brotherhood")
candidates = [x for x in found.titles if "fullmetal" in x.title.lower() and (x.rating or 0) > 8]
print("FMA candidates:", [(x.title, x.year, x.rating, x.imdbId) for x in candidates[:4]])
if candidates:
    t = candidates[0]
    if t.imdbId not in seen:
        d["titles"].append({
            "title": t.title, "year": t.year, "rating": t.rating,
            "poster": t.cover_url or "", "id": t.imdbId,
            "type": "tv", "url": t.url, "anime": True,
        })

d["titles"] = sorted(d["titles"], key=lambda x: -(x.get("rating") or 0))
d["count"] = len(d["titles"])
p.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")
print("count:", d["count"])
print("top:", [x["title"] for x in d["titles"][:10]])
