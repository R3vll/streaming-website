import json
import pathlib

base = pathlib.Path(__file__).resolve().parent
html = (base / 'code.html').read_text(encoding='utf-8')
data = (base / 'imdb-titles.json').read_text(encoding='utf-8').strip()
search_panel = (base / 'search-panel.html').read_text(encoding='utf-8').strip()
app = (base / 'app.js').read_text(encoding='utf-8').replace('__DATA__', data)

# Hero hooks
old_title = '<span class="font-headline-sm text-headline-sm font-bold text-on-surface">NEO-GENESIS: CHRONO ECLIPSE</span>'
new_title = ('<span id="heroTitle" class="font-headline-sm text-headline-sm font-bold text-on-surface">NEO-GENESIS: CHRONO ECLIPSE</span>'
             '<span id="heroRating" class="px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-label-sm text-label-sm uppercase">IMDb ★ —</span>')
assert old_title in html
html = html.replace(old_title, new_title, 1)

old_meta = '<span class="font-code-telemetry text-code-telemetry text-secondary tracking-wider">S2 : E08 • THE SINGULARITY PARADOX // ATMOS 7.1.4</span>'
new_meta = '<span id="heroMeta" class="font-code-telemetry text-code-telemetry text-secondary tracking-wider">S2 : E08 • THE SINGULARITY PARADOX // ATMOS 7.1.4</span>'
assert old_meta in html
html = html.replace(old_meta, new_meta, 1)

old_backdrop = 'class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"'
new_backdrop = 'id="heroBackdrop" class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"'
assert old_backdrop in html
html = html.replace(old_backdrop, new_backdrop, 1)

# Section headers no longer need the two-column chip layout
html = html.replace('<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-sm pb-2">',
                    '<div class="flex flex-col gap-space-sm pb-2">')

# Search console above the media deck
anchor = '<div class="relative w-full overflow-hidden px-margin-lg py-space-md">'
assert anchor in html
html = html.replace(anchor, search_panel + '\n' + anchor, 1)

# Replace the fake movie cards with the IMDb grid
start = html.index('<!-- CATEGORY FILTERS CHIPS -->')
end = html.index('</section>\n<!-- DEDICATED TV SHOWS PANEL -->', start)
movie_block = ('<div class="font-code-telemetry text-code-telemetry text-secondary mb-space-sm">IMDb top-rated features · names, ratings and posters</div>\n'
               '<div id="movieGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">Top rated movies load here.</div>\n')
html = html[:start] + movie_block + html[end:]

# Replace the fake TV cards with the IMDb grid
start = html.index('<!-- TV FILTERS -->')
end = html.index('</section>\n</div>\n</div>\n<script>', start)
tv_block = ('<div class="font-code-telemetry text-code-telemetry text-secondary mb-space-sm">IMDb top-rated TV shows · names, ratings and posters</div>\n'
            '<div id="tvGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">Top rated TV shows load here.</div>\n')
html = html[:start] + tv_block + html[end:]

# Inject catalog logic at the start of the existing script
script_anchor = '<script>\n  (function initPlayer() {'
assert script_anchor in html
html = html.replace(script_anchor, '<script>\n' + app + '\n  (function initPlayer() {', 1)

out = base / 'index.html'
out.write_text(html, encoding='utf-8')
print('wrote', out, len(html), 'bytes')
print('checks:', all(x in html for x in ['id="imdbSearchInput"', 'id="movieGrid"', 'id="tvGrid"', 'const IMDB_DATA']))
