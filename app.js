/* IMDb catalog wiring for AetherStream. Data is fetched from IMDb charts and embedded at build time. */
const IMDB_DATA = __DATA__;
IMDB_DATA.titles.forEach(function (t, i) { t._i = i; });

var imdbFilter = 'all';
var liveResults = [];
var searchTimer = null;
var apiLive = false;
var latestSearch = 0;

var input = document.getElementById('imdbSearchInput');
var resultsBox = document.getElementById('imdbResults');
var statusEl = document.getElementById('imdbStatus');
var clearBtn = document.getElementById('imdbClear');
var externalLink = document.getElementById('imdbExternal');
var heroTitle = document.getElementById('heroTitle');
var heroMeta = document.getElementById('heroMeta');
var heroRating = document.getElementById('heroRating');
var heroBackdrop = document.getElementById('heroBackdrop');

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function posterBlock(t) {
  if (!t.poster) return '<div class="w-full h-full flex items-center justify-center text-outline material-symbols-outlined">movie</div>';
  return '<img src="' + esc(t.poster) + '" alt="' + esc(t.title) + ' poster" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.style.opacity=0"/>';
}

function resultCard(t) {
  var key = t._i !== undefined ? String(t._i) : 'live:' + encodeURIComponent(t.title);
  var rating = t.rating ? '★ ' + Number(t.rating).toFixed(1) : 'IMDb';
  var href = t.live ? 'https://www.imdb.com/find/?q=' + encodeURIComponent(t.title) : null;
  return '<div class="imdb-card group relative rounded-xl bg-surface-container-low p-2 hover:bg-surface-container-high hover:shadow-[0_0_18px_-4px_rgba(183,109,255,0.6)] transition-all cursor-pointer" data-key="' + esc(key) + '">' +
    '<div class="aspect-[2/3] rounded-lg overflow-hidden bg-surface-container-lowest">' + posterBlock(t) +
      '<div class="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary font-code-telemetry text-[10px]">' + rating + '</div>' +
    '</div>' +
    '<div class="mt-2 font-label-md text-on-surface truncate">' + esc(t.title) + '</div>' +
    '<div class="flex items-center justify-between font-code-telemetry text-[10px] text-on-surface-variant"><span>' + esc(t.year || '—') + '</span><span class="text-secondary">' + (t.type === 'tv' ? 'TV' : 'MOVIE') + '</span></div>' +
    (href ? '<a href="' + href + '" target="_blank" rel="noopener" class="block mt-1 font-code-telemetry text-[10px] text-primary hover:underline" onclick="event.stopPropagation()">View on IMDb ↗</a>' : '') +
  '</div>';
}

function featuredCard(t) {
  var key = String(t._i);
  return '<div class="imdb-card group flex flex-col rounded-2xl bg-surface-container-low p-space-sm shadow-xl hover:shadow-2xl transition-all cursor-pointer" data-key="' + esc(key) + '">' +
    '<div class="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-surface-container-lowest mb-space-sm">' + posterBlock(t) +
      '<div class="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-80"></div>' +
      '<div class="absolute top-2 left-2 px-2 py-0.5 rounded bg-surface-container-lowest/80 backdrop-blur-md text-secondary font-code-telemetry text-code-telemetry">' + (t.type === 'tv' ? 'SERIES' : 'FEATURE') + '</div>' +
      '<div class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary font-code-telemetry text-[11px] flex items-center gap-1"><span class="material-symbols-outlined text-[13px]" style="font-variation-settings: \'FILL\' 1;">star</span>' + Number(t.rating).toFixed(1) + '</div>' +
    '</div>' +
    '<div class="flex flex-col gap-1 px-1">' +
      '<span class="font-headline-sm text-headline-sm font-bold text-on-surface truncate group-hover:text-primary transition-colors">' + esc(t.title) + '</span>' +
      '<div class="flex items-center gap-2 font-code-telemetry text-code-telemetry text-on-surface-variant"><span>' + esc(t.year) + '</span><span>•</span><span>IMDb</span></div>' +
    '</div>' +
  '</div>';
}

function renderFeatured() {
  var movieGrid = document.getElementById('movieGrid');
  var tvGrid = document.getElementById('tvGrid');
  if (movieGrid) movieGrid.innerHTML = IMDB_DATA.titles.filter(function (t) { return t.type === 'movie'; }).slice(0, 8).map(featuredCard).join('');
  if (tvGrid) tvGrid.innerHTML = IMDB_DATA.titles.filter(function (t) { return t.type === 'tv'; }).slice(0, 8).map(featuredCard).join('');
}

function defaultStatus() {
  return apiLive
    ? 'LIVE IMDb via imdbinfo · ' + IMDB_DATA.count + ' catalog titles · type to search'
    : 'IMDb chart feed · ' + IMDB_DATA.count + ' titles with names, ratings and posters · type to search';
}

function setExternal(query) {
  if (!externalLink) return;
  var q = (query || '').trim();
  externalLink.classList.toggle('hidden', !q);
  if (q) externalLink.href = 'https://www.imdb.com/find/?q=' + encodeURIComponent(q);
}

function renderResults(list, label, query) {
  liveResults = list.filter(function (t) { return t.live; });
  resultsBox.innerHTML = list.length ? list.map(resultCard).join('') : '<div class="col-span-full py-8 text-center font-body-md text-on-surface-variant">No match in the catalog. Checking IMDb live…</div>';
  resultsBox.classList.toggle('hidden', !list.length && !label);
  clearBtn.classList.toggle('hidden', !label);
  setExternal(query);
  statusEl.textContent = label ? label : defaultStatus();
}

function runSearch() {
  var display = (input.value || '').trim();
  var q = display.toLowerCase();
  var token = ++latestSearch;
  if (!q) { renderResults([], null, ''); return; }
  setExternal(display);
  if (apiLive) {
    statusEl.textContent = 'Searching IMDb via imdbinfo…';
    fetch('/api/search?q=' + encodeURIComponent(display) + '&type=' + encodeURIComponent(imdbFilter))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (token !== latestSearch) return;
        if (!data) { apiLive = false; runSearch(); return; }
        var list = data.results || [];
        var label = data.error ? ('IMDb error: ' + data.error) :
          (list.length ? list.length + ' live IMDb result' + (list.length === 1 ? '' : 's') + ' for “' + display + '” · imdbinfo' : 'No IMDb match for “' + display + '”');
        renderResults(list, label, display);
      })
      .catch(function () { if (token !== latestSearch) return; apiLive = false; runSearch(); });
    return;
  }
  var list = IMDB_DATA.titles.filter(function (t) {
    return t.title.toLowerCase().indexOf(q) !== -1 && (imdbFilter === 'all' || t.type === imdbFilter);
  }).sort(function (a, b) { return b.rating - a.rating; }).slice(0, 48);
  renderResults(list, list.length ? list.length + ' result' + (list.length === 1 ? '' : 's') + ' in catalog for “' + display + '”' : 'No catalog match for “' + display + '” — checking IMDb live…', display);
  if (!list.length) liveLookup(display);
}

function liveLookup(query) {
  var letter = (query.charAt(0) || 'a').toLowerCase();
  if (!/[a-z0-9]/.test(letter)) letter = 'a';
  var url = 'https://v2.sg.media-imdb.com/suggestion/' + letter + '/' + encodeURIComponent(query) + '.json';
  fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
    var items = (data && data.d) ? data.d.filter(function (x) { return x.l && (x.qid === 'movie' || x.qid === 'tvSeries' || x.q === 'feature' || x.q === 'TV series'); }).slice(0, 24) : [];
    if (!items.length) { statusEl.textContent = 'No match found for “' + query + '” in IMDb live lookup.'; return; }
    var list = items.map(function (x) {
      return { title: x.l, year: x.y || (x.tl ? parseInt(x.tl, 10) : null), rating: null,
        poster: x.i ? x.i.imageUrl : '', type: (x.q === 'TV series' || x.qid === 'tvSeries') ? 'tv' : 'movie', live: true };
    }).filter(function (t) { return imdbFilter === 'all' || t.type === imdbFilter; });
    liveResults = list;
    resultsBox.innerHTML = list.map(resultCard).join('');
    resultsBox.classList.remove('hidden');
    statusEl.textContent = list.length + ' live IMDb match' + (list.length === 1 ? '' : 'es') + ' for “' + query + '” · posters from IMDb';
  }).catch(function () {
    statusEl.textContent = 'No catalog match for “' + query + '”. Use “Search all of IMDb ↗” for any other title.';
  });
}

function selectTitle(t) {
  if (!t) return;
  if (heroTitle) heroTitle.textContent = t.title.toUpperCase();
  if (heroMeta) heroMeta.textContent = (t.type === 'tv' ? 'TV SERIES' : 'FEATURE FILM') + ' • ' + (t.year || '—') + ' // IMDb CATALOG LINK';
  if (heroRating) heroRating.textContent = t.rating ? 'IMDb ★ ' + Number(t.rating).toFixed(1) : 'IMDb';
  if (heroBackdrop && t.poster) heroBackdrop.style.backgroundImage = "url('" + t.poster + "')";
  statusEl.textContent = 'Now featuring ' + t.title + (t.rating ? ' — IMDb ' + Number(t.rating).toFixed(1) : '') + '.';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener('click', function (e) {
  var filterBtn = e.target.closest('.imdb-filter');
  if (filterBtn) {
    document.querySelectorAll('.imdb-filter').forEach(function (b) {
      b.className = 'imdb-filter px-4 py-2 rounded-full font-label-md text-label-md transition-colors ' +
        (b === filterBtn ? 'bg-primary text-on-primary shadow-md' : 'bg-surface-container-high text-on-surface hover:text-secondary');
    });
    imdbFilter = filterBtn.getAttribute('data-filter');
    runSearch();
    return;
  }
  var card = e.target.closest('.imdb-card');
  if (card) {
    var key = card.getAttribute('data-key');
    if (key.indexOf('live:') === 0) {
      var name = decodeURIComponent(key.slice(5));
      var found = liveResults.filter(function (x) { return x.title === name; })[0];
      if (found) selectTitle(found);
    } else {
      selectTitle(IMDB_DATA.titles[Number(key)]);
    }
  }
});

if (input) {
  input.addEventListener('input', function () {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runSearch, 120);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { input.value = ''; runSearch(); }
  });
}
if (clearBtn) clearBtn.addEventListener('click', function () { input.value = ''; runSearch(); input.focus(); });

if (statusEl) statusEl.textContent = defaultStatus();
renderFeatured();

fetch('/api/health')
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (d) {
    if (d && d.source === 'imdbinfo') {
      apiLive = true;
      if (statusEl) statusEl.textContent = defaultStatus();
    }
  })
  .catch(function () { /* opened as a local file — embedded catalog remains available */ });
