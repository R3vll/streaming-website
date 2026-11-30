import json
import pathlib

base = pathlib.Path(__file__).resolve().parent
path = base / "anime.json"
data = json.loads(path.read_text(encoding="utf-8"))

ALIASES = {
    "Shingeki no kyojin": "Attack on Titan",
    "Hagane no renkinjutsushi": "Fullmetal Alchemist: Brotherhood",
    "One Piece": "ONE PIECE",
    "Hunter x Hunter": "Hunter x Hunter",
    "Vinland Saga": "Vinland Saga",
    "Kaubôi bibappu": "Cowboy Bebop",
    "Dragon Ball Z": "Dragon Ball Z",
    "Steins;Gate": "Steins;Gate",
    "Monster": "Monster",
    "Gintama": "Gintama",
    "Sen to Chihiro no kamikakushi": "Spirited Away",
    "Jujutsu Kaisen": "Jujutsu Kaisen",
    "Hotaru no haka": "Grave of the Fireflies",
    "Kimetsu no Yaiba": "Demon Slayer: Kimetsu no Yaiba",
    "Naruto": "Naruto",
    "Kimi no na wa.": "Your Name",
    "Chainsaw Man": "Chainsaw Man",
    "Cyberpunk: Edgerunners": "Cyberpunk: Edgerunners",
    "Bleach": "Bleach",
    "Mononoke-hime": "Princess Mononoke",
    "Trigun": "Trigun",
    "Fate/Zero": "Fate/Zero",
    "Hauru no ugoku shiro": "Howl's Moving Castle",
    "Boku no Hîrô Akademia": "My Hero Academia",
    "Koe no katachi": "A Silent Voice",
    "Akira": "Akira",
    "Pafekuto burû": "Perfect Blue",
    "Tenkû no shiro Rapyuta": "Castle in the Sky",
    "Kôkaku kidôtai": "Ghost in the Shell",
    "Tokyo Ghoul": "Tokyo Ghoul",
    "Sailor Moon": "Sailor Moon",
    "Gake no ue no Ponyo": "Ponyo",
    "Suzume no Tojimari": "Suzume",
    "Tenki no ko": "Weathering with You",
    "Kimi-tachi wa dô ikiru ka": "The Boy and the Heron",
    "Re: ZERO -Starting Life in Another World- The Prophecy of the Throne": "Re:Zero Starting Life in Another World",
}


def alias_for(title):
    key = title.strip()
    if key in ALIASES:
        return ALIASES[key]
    # tolerate mojibake / punctuation differences from IMDb romanisation
    normalized = "".join(ch for ch in key if ch.isalnum()).lower()
    for source, target in ALIASES.items():
        if "".join(ch for ch in source if ch.isalnum()).lower() == normalized:
            return target
    if key.startswith("One Piece"):
        return "ONE PIECE"
    if "fekuto" in normalized:
        return "Perfect Blue"
    if key.startswith("Re: ZERO"):
        return "Re:Zero Starting Life in Another World"
    return key


changed = 0
for item in data["titles"]:
    new = alias_for(item.get("title", ""))
    if new and new != item.get("title"):
        item["alias"] = new
        changed += 1
    else:
        item.pop("alias", None)

path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
print("aliases added:", changed, "of", len(data["titles"]))
for item in data["titles"][:5]:
    print(item["title"], "->", item.get("alias"))
