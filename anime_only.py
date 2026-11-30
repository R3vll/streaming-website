import json
import pathlib

from imdbinfo import search_title

base = pathlib.Path(__file__).resolve().parent
data = json.loads((base / "anime.json").read_text(encoding="utf-8"))

# Remove entries that are not anime: reaction videos, live-action remakes, shorts and bad matches.
remove_titles = {
    "blind wave: fullmetal alchemist brotherhood reaction",
    "cowboy bebop",  # 2021 live-action version
    "ghost in the shell",  # 2017 live-action version
    "monster",  # 2022 non-anime series
    "perfect blue",  # 2024 non-anime entry
    "grave of the fireflies",  # 2024 duplicate
    "my hero academia: memories",
    "a silent voice",  # 2017 short; replaced with the 2016 film below
}
items = []
for t in data["titles"]:
    if t["title"].lower() in remove_titles:
        continue
    items.append(t)

# Correct anime replacements, chosen from IMDb exact-match results.
preferred = {
    "Cowboy Bebop": "tt0213338",
    "Ghost in the Shell": "tt0113568",
    "Monster": "tt0434706",
    "Perfect Blue": "tt0156887",
    "Fullmetal Alchemist: Brotherhood": "tt1355642",
    "A Silent Voice": "tt5323662",
    "Weathering with You": "tt6906112",
    "Castle in the Sky": "tt0092065",
}
seen = {t["id"] for t in items}
for query, wanted_id in preferred.items():
    try:
        found = search_title(query, exact_match=True)
    except Exception as exc:
        print("skip", query, type(exc).__name__)
        continue
    chosen = next((x for x in found.titles if x.imdbId == wanted_id and x.rating), None)
    if not chosen:
        chosen = next((x for x in found.titles if x.rating and (x.kind or "").lower() in ("movie", "tvmovie", "tvseries", "tvminiSeries")), None)
    if not chosen or chosen.imdbId in seen:
        continue
    seen.add(chosen.imdbId)
    kind = (chosen.kind or "").lower()
    ttype = "tv" if any(x in kind for x in ("series", "episode", "tv")) else "movie"
    items.append({
        "title": chosen.title, "year": chosen.year, "rating": chosen.rating,
        "poster": chosen.cover_url or "", "id": chosen.imdbId, "type": ttype,
        "url": chosen.url, "anime": True,
    })
    print("added", chosen.title, chosen.year, chosen.rating)

items = sorted(items, key=lambda t: -(t.get("rating") or 0))
out = {"count": len(items), "titles": items}
(base / "anime.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
print("final count:", len(items))
