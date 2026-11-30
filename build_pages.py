import json
import pathlib

base = pathlib.Path(__file__).resolve().parent
template = (base / 'code.html').read_text(encoding='utf-8')
search_panel = (base / 'search-panel.html').read_text(encoding='utf-8').strip()
catalog = json.loads((base / 'imdb-titles.json').read_text(encoding='utf-8'))
anime = json.loads((base / 'anime.json').read_text(encoding='utf-8'))
streams = json.loads((base / 'streams.json').read_text(encoding='utf-8'))
verified = [{
    'title': t.get('title'), 'type': t.get('type'), 'year': t.get('year'),
    'poster': t.get('poster'), 'rating': t.get('rating'),
    'imdbId': t.get('imdbId'), 'tmdbId': t.get('tmdbId'),
    'provider': t.get('provider'), 'ready': True,
} for t in streams.get('titles', []) if t.get('stream', {}).get('url')]
genres = json.loads((base / 'movie-genres.json').read_text(encoding='utf-8'))
sports = json.loads((base / 'sports.json').read_text(encoding='utf-8'))
site_data = {'catalog': catalog['titles'], 'anime': anime['titles'], 'streams': verified, 'sports': sports.get('titles', []), 'genres': genres}
site_js = (base / 'site.template.js').read_text(encoding='utf-8').replace('__DATA__', json.dumps(site_data, ensure_ascii=False, separators=(',', ':')))
(base / 'site.js').write_text(site_js, encoding='utf-8')

ANCHOR = '<div class="relative w-full overflow-hidden px-margin-lg py-space-md">'
END = '</section>\n</div>\n</div>\n<script src="https://cdn.jsdelivr.net/npm/hls.js'
SCRIPT_ANCHOR = '<!-- PAGE SCRIPT -->'

NAV = [
    ('discover', 'index.html', 'Discover'),
    ('movies', 'movies.html', 'Movies'),
    ('tv-shows', 'tv.html', 'TV Shows'),
    ('anime-sci-fi', 'anime.html', 'Animes'),
    ('bookmarks', 'bookmarks.html', 'Bookmarks'),
    ('live-sports', 'live-sports.html', 'Live Sports'),
]
ACTIVE_CLASSES = 'px-3 py-1.5 transition-colors bg-primary-container text-on-primary-container font-label-lg text-label-lg rounded-lg'
INACTIVE_CLASSES = 'px-3 py-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors font-label-lg text-label-lg'


def nav_link(path, href, text, active):
    aria = ' aria-current="page"' if active else ''
    css = ACTIVE_CLASSES if active else INACTIVE_CLASSES
    return '<a' + aria + ' class="' + css + '" data-path="' + path + '" href="' + href + '">' + text + '</a>'


def page_shell(page):
    html = template.replace('>Animes</a>', '>Animes</a>')
    # Navigation
    for path, href, text in NAV:
        old_active = nav_link(path, '#', text, True)
        old_inactive = nav_link(path, '#', text, False)
        html = html.replace(old_active, nav_link(path, href, text, path == page))
        html = html.replace(old_inactive, nav_link(path, href, text, path == page))
    html = html.replace('data-path="bookmarks" href="#"', 'data-path="bookmarks" href="bookmarks.html"')
    html = html.replace('<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-sm pb-2">',
                        '<div class="flex flex-col gap-space-sm pb-2">')
    html = html.replace('<body class="', '<body data-page="' + page + '" class="', 1)

    start = html.index(ANCHOR)
    end = html.index(END, start)
    middle = html[start:end]

    if page == 'home':
        s1 = middle.index('<!-- CATEGORY FILTERS CHIPS -->')
        e1 = middle.index('</section>\n<!-- DEDICATED TV SHOWS PANEL -->', s1)
        middle = (middle[:s1] +
                  '<div id="genreChips" class="flex items-center gap-2 overflow-x-auto scroll-smooth pb-2 mb-2" style="mask-image:linear-gradient(to right,#000 92%,transparent)"></div>\n'
                  '<div class="font-code-telemetry text-code-telemetry text-secondary mb-space-sm">Movies · newest first · names, ratings and posters</div>\n'
                  '<div id="latestMovies" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter"></div>\n' +
                  middle[e1:])
        s2 = middle.index('<!-- TV FILTERS -->')
        middle = (middle[:s2] +
                  '<div class="font-code-telemetry text-code-telemetry text-secondary mb-space-sm">TV shows · newest first · names, ratings and posters</div>\n'
                  '<div id="latestTv" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter"></div>\n')
        middle = middle.replace('HOLO-THEATER // FEATURED MOVIES', 'LATEST MOVIES // NEWEST FIRST')
        middle = middle.replace('SYNDICATE // BINGEWORTHY SERIES', 'LATEST TV SHOWS // NEWEST FIRST')
        anime_section = (
            '</section>\n'
            '<section class="flex flex-col gap-space-md mb-space-xl">\n'
            '<div class="flex flex-col gap-space-sm pb-2">\n'
            '<div class="flex items-center gap-2">\n'
            '<span class="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_10px_#4cd7f6]"></span>\n'
            '<span class="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">ANIMES // TOP RATED</span>\n'
            '</div>\n'
            '<span class="font-body-sm text-body-sm text-on-surface-variant">Top-rated animes films and series with posters</span>\n'
            '</div>\n'
            '<div id="animeGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter"></div>\n'
        )
        middle = middle + anime_section + '\n'
        verified_section = (
            '</section>\n'
            '<section class="flex flex-col gap-space-md mb-space-xl">\n'
            '<div class="flex items-center gap-2">\n'
            '<span class="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_#ddb7ff]"></span>\n'
            '<span class="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">READY TO WATCH // VERIFIED STREAMS</span>\n'
            '</div>\n'
            '<span class="font-body-sm text-body-sm text-on-surface-variant">Verified streams · click a poster to play</span>\n'
            '<div id="verifiedGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter"></div>\n'
        )
        middle = middle + verified_section
    else:
        titles = {
            'movies': ('MOVIES // FULL CATALOG', 'Movies, ratings and posters · newest first'),
            'tv': ('TV SHOWS // FULL CATALOG', 'Series, ratings and posters · newest first'),
            'anime': ('ANIMES // FULL CATALOG', 'Top-rated animes with ratings and posters'),
            'live-sports': ('LIVE SPORTS // FULL CATALOG', 'Live sports streams · click a poster to play'),
            'genre': ('GENRE // MOVIES', 'Movies in the selected genre · ratings and posters'),
            'bookmarks': ('BOOKMARKS // SAVED', 'Movies, TV episodes and animes you bookmarked'),
        }[page]
        # Keep the real player deck on every page so posters can play there.
        deck_end = middle.index('<!-- DEDICATED MOVIES PANEL -->')
        deck = middle[:deck_end]
        prefix = '' if page == 'genre' else search_panel + '\n'
        middle = (prefix + deck +
                  '<section class="mb-space-xl">\n'
                  '<div class="flex items-center gap-2">\n'
                  '<span class="w-2.5 h-2.5 rounded-full bg-primary shadow-[0_0_10px_#ddb7ff]"></span>\n'
                  '<span class="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">' + titles[0] + '</span>\n'
                  '</div>\n'
                  '<span class="font-body-sm text-body-sm text-on-surface-variant">' + titles[1] + '</span>\n'
                  '</section>\n'
                  '<section>\n'
                  '<div id="pageGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter"></div>\n')
        if page == 'genre':
            middle = middle.replace(
                '<span class="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">GENRE // MOVIES</span>',
                '<span id="genreHeading" class="font-headline-lg text-headline-lg font-bold text-on-surface tracking-tight">GENRE // MOVIES</span>')
            middle = middle.replace(
                '<section>\n<div id="pageGrid"',
                '<div id="genreChips" class="flex items-center gap-2 overflow-x-auto scroll-smooth pb-2 mb-4" style="mask-image:linear-gradient(to right,#000 92%,transparent)"></div>\n<section>\n<div id="pageGrid"')
        if page == 'bookmarks':
            middle = middle.replace(
                '<section>\n<div id="pageGrid"',
                '<div id="bookmarkEmpty" class="mb-space-md rounded-2xl border border-white/10 bg-surface-container-low p-space-lg text-center font-body-md text-on-surface-variant">Nothing is bookmarked</div>\n<section>\n<div id="pageGrid"')

    html = html[:start] + middle + html[end:]

    if page == 'home':
        home_start = html.index(ANCHOR)
        home_end = html.index(END, home_start)
        html = html[:home_start] + search_panel + '\n' + html[home_start:home_end] + html[home_end:]

    assert SCRIPT_ANCHOR in html
    html = html.replace(SCRIPT_ANCHOR, '<script src="site.js?v=20261130g"></script>', 1)
    html = html.replace('id="playerDeck" class="grid grid-cols-1 xl:grid-cols-12 gap-gutter mb-space-xl"',
                        'id="playerDeck" class="grid grid-cols-1 xl:grid-cols-12 gap-gutter mb-space-xl home-idle"', 1)
    return html


for page, filename in [('home', 'index.html'), ('movies', 'movies.html'), ('tv', 'tv.html'), ('anime', 'anime.html'), ('live-sports', 'live-sports.html'), ('genre', 'genre.html'), ('bookmarks', 'bookmarks.html')]:
    out = base / filename
    content = page_shell(page)
    out.write_text(content, encoding='utf-8')
    print(filename, len(content), 'bytes',
          'search=', 'id="imdbSearchInput"' in content,
          'grid=', any(x in content for x in ['id="latestMovies"', 'id="pageGrid"']),
          'nav=', 'href="' + {'home': 'index.html', 'movies': 'movies.html', 'tv': 'tv.html', 'anime': 'anime.html', 'live-sports': 'live-sports.html', 'genre': 'genre.html', 'bookmarks': 'bookmarks.html'}[page] + '"' in content)
