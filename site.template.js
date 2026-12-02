/* AetherStream multi-page catalog with a live search service and an embedded fallback. */
const SITE = __DATA__;
const ALL = SITE.catalog.concat(SITE.anime).concat(SITE.streams || []).concat(SITE.sports || []);
ALL.forEach(function (t, i) { t._i = i; });

var PAGE = document.body.getAttribute('data-page') || 'home';
var imdbFilter = 'all';
var movieGenre = 'All';
var liveResults = [];
var searchTimer = null;
var apiLive = false;
var latestSearch = 0;

var input = document.getElementById('imdbSearchInput');
var searchBtn = document.getElementById('imdbSearchBtn');
var headerInput = document.getElementById('headerSearchInput');
var headerSearchBtn = document.getElementById('headerSearchBtn');
var resultsBox = document.getElementById('imdbResults');
var statusEl = document.getElementById('imdbStatus');
var clearBtn = document.getElementById('imdbClear');
var externalLink = document.getElementById('imdbExternal');
var playerTitle = document.getElementById('playerTitle');
var playerMeta = document.getElementById('playerMeta');
var heroBackdrop = document.getElementById('heroBackdrop');
var episodePanel = document.getElementById('episodePanel');
var seasonSelect = document.getElementById('seasonSelect');
var episodeList = document.getElementById('episodeList');
var currentTitle = null;
var currentBookmark = null;
var video = document.getElementById('realVideo');
var streamStatus = document.getElementById('streamStatus');
var hls = null;
var streamReady = false;
var externalSubs = [];
var currentStreamSrc = '';
var selectedTrack = 'off';
var secondaryTrack = 'off';   // second subtitle when Dual Subs is on
var dualSubs = false;
var localSubUrl = null;
var castReady = false;
var manualQuality = false;
var episodeData = null;      // seasons + episodes for the season currently shown
var currentSeason = null;    // season of the episode actually playing
var currentEpisode = null;   // episode number actually playing
var upNextTimer = null;

window.__onGCastApiAvailable = function (isAvailable) {
  castReady = false;
  if (!isAvailable || !window.cast || !window.cast.framework || !window.chrome || !window.chrome.cast) return;
  try {
    var ctx = window.cast.framework.CastContext.getInstance();
    ctx.setOptions({
      receiverApplicationId: window.chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID,
      autoJoinPolicy: window.chrome.cast.AutoJoinPolicy.ORIGIN_SCOPED
    });
    castReady = true;
  } catch (e) {}
};
if (window.cast && window.cast.framework) window.__onGCastApiAvailable(true);

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

function byNewest(a, b) {
  return ((b.year || 0) - (a.year || 0)) || ((b.rating || 0) - (a.rating || 0));
}
function byRating(a, b) {
  return (b.rating || 0) - (a.rating || 0);
}

function posterPlaceholder(title) {
  return '<div class="w-full h-full flex flex-col items-center justify-center gap-2 p-3 text-center bg-surface-container-high">' +
    '<span class="material-symbols-outlined text-outline">movie</span>' +
    '<span class="font-code-telemetry text-[10px] leading-tight text-on-surface-variant break-words">' + esc(title || 'Untitled') + '</span></div>';
}
function posterFail(img) {
  var box = document.createElement('div');
  box.className = 'w-full h-full';
  box.innerHTML = posterPlaceholder((img.alt || '').replace(/ poster$/, ''));
  if (img.parentNode) img.parentNode.replaceChild(box, img);
}
function thumbUrl(u, width) {
  if (!u) return u;
  if (u.indexOf('m.media-amazon.com') < 0) return u;
  var w = width || 300;
  return String(u).replace(/\._V1_\.(jpg|jpeg|png|webp)/i, '._V1_QL75_UX' + w + '_.$1');
}
function posterBlock(t) {
  if (!t.poster) return posterPlaceholder(t.title);
  return '<img src="' + esc(thumbUrl(t.poster)) + '" alt="' + esc(t.title) + ' poster" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="posterFail(this)"/>';
}

/* Bookmarks live in localStorage so they survive reloads and work on every page. */
var BM_KEY = 'omnix_bookmarks';
function getBookmarks() {
  try {
    var arr = JSON.parse(localStorage.getItem(BM_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}
function saveBookmarks(list) {
  try { localStorage.setItem(BM_KEY, JSON.stringify(list)); } catch (e) {}
}
function titleId(t) {
  return t._i !== undefined ? String(t._i) : String(t.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-');
}
function titleBookmark(t) {
  if (!t) return null;
  return {
    id: 't:' + titleId(t), title: t.title || '', year: t.year || '', rating: t.rating || 0,
    poster: t.poster || '', type: t.anime ? 'anime' : (t.type === 'tv' ? 'tv' : 'movie'),
    kind: 'title', data: t, ep: null
  };
}
function episodeBookmark(t, s, e) {
  if (!t) return null;
  var ep = ((episodeData && episodeData.episodes) || []).filter(function (x) { return Number(x.number) === Number(e); })[0];
  return {
    id: 'e:' + titleId(t) + ':' + s + ':' + e,
    title: (t.title || '') + ' · S' + s + ' E' + e,
    year: t.year || '', rating: t.rating || 0,
    poster: (ep && ep.still) || t.poster || '',
    type: t.anime ? 'anime' : 'tv', kind: 'episode', data: t,
    ep: { s: Number(s), e: Number(e), name: ep ? ep.name : '' }
  };
}
function renderBookmarkButton() {
  var btn = document.getElementById('bookmarkBtn');
  if (!btn) return;
  var on = !!(currentBookmark && getBookmarks().some(function (b) { return b.id === currentBookmark.id; }));
  btn.classList.toggle('border-primary', on);
  btn.classList.toggle('text-primary', on);
  btn.classList.toggle('border-secondary/40', !on);
  btn.classList.toggle('text-secondary', !on);
  var icon = document.getElementById('bookmarkIcon');
  var label = document.getElementById('bookmarkLabel');
  if (icon) {
    icon.textContent = on ? 'bookmark' : 'bookmark_add';
    icon.style.fontVariationSettings = on ? "'FILL' 1" : "'FILL' 0";
  }
  if (label) label.textContent = on ? 'Bookmarked' : 'Add to Bookmarks';
  btn.setAttribute('title', on ? 'Remove from Bookmarks' : 'Add to Bookmarks');
}
function toggleBookmark() {
  if (!currentBookmark) { setStreamStatus('Select a title to bookmark.'); return; }
  var list = getBookmarks();
  var i = list.map(function (b) { return b.id; }).indexOf(currentBookmark.id);
  if (i >= 0) { list.splice(i, 1); setStreamStatus('Removed from Bookmarks.'); }
  else { list.unshift(JSON.parse(JSON.stringify(currentBookmark))); setStreamStatus('Added to Bookmarks.'); }
  saveBookmarks(list);
  renderBookmarkButton();
  if (PAGE === 'bookmarks') renderBookmarksGrid();
}
function renderBookmarksGrid() {
  var grid = document.getElementById('pageGrid');
  var empty = document.getElementById('bookmarkEmpty');
  var list = getBookmarks();
  if (grid) grid.innerHTML = list.map(function (b) {
    return gridCard(Object.assign({}, b, { _i: 'bm:' + b.id }));
  }).join('');
  if (empty) empty.classList.toggle('hidden', list.length > 0);
}

function resultCard(t) {
  var key = t._i !== undefined ? String(t._i) : 'live:' + encodeURIComponent(t.title);
  var rating = t.rating ? '★ ' + Number(t.rating).toFixed(1) : '—';
  return '<div class="imdb-card group relative rounded-xl bg-surface-container-low/80 backdrop-blur-md border border-[rgba(76,215,246,0.2)] p-2 hover:bg-surface-container-high hover:border-[rgba(76,215,246,0.5)] hover:shadow-[0_0_18px_-4px_rgba(76,215,246,0.5)] hover:-translate-y-0.5 transition-all cursor-pointer" data-key="' + esc(key) + '">' +
    '<div class="aspect-[2/3] rounded-lg overflow-hidden bg-surface-container-lowest">' + posterBlock(t) +
      '<div class="absolute top-3 right-3 px-2 py-0.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary font-code-telemetry text-[10px]">' + rating + '</div>' +
    '</div>' +
    '<div class="mt-2 font-label-md text-on-surface line-clamp-2 leading-snug">' + esc(t.title) + '</div>' +
    '<div class="flex items-center justify-between font-code-telemetry text-[10px] text-on-surface-variant"><span>' + esc(t.year || '—') + '</span>' + (t.anime ? '' : '<span class="text-secondary">' + (t.type === 'tv' ? 'TV' : 'MOVIE') + '</span>') + '</div>' +
    (t.url && !t.anime ? '<a href="' + esc(t.url) + '" target="_blank" rel="noopener" class="block mt-1 font-code-telemetry text-[10px] text-primary hover:underline" onclick="event.stopPropagation()">View details ↗</a>' : '') +
  '</div>';
}

function gridCard(t) {
  var key = String(t._i);
  return '<div class="imdb-card group flex flex-col rounded-2xl bg-surface-container-low/80 backdrop-blur-md border border-[rgba(76,215,246,0.2)] p-space-sm shadow-xl hover:border-[rgba(76,215,246,0.5)] hover:shadow-[0_0_24px_-4px_rgba(76,215,246,0.35)] hover:-translate-y-1 transition-all cursor-pointer" data-key="' + esc(key) + '">' +
    '<div class="relative w-full aspect-[2/3] rounded-xl overflow-hidden bg-surface-container-lowest mb-space-sm">' + posterBlock(t) +
      '<div class="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-transparent to-transparent opacity-80"></div>' +
      '<div class="absolute top-2 left-2 px-2 py-0.5 rounded-full backdrop-blur-md font-code-telemetry text-code-telemetry flex items-center gap-1.5 ' + (t.ready ? 'bg-emerald-400/15 border border-emerald-400/40 text-emerald-300' : 'bg-secondary/15 border border-secondary/40 text-secondary') + '">' + (t.ready ? '<span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>▶ READY' : (t.anime ? 'ANIMES' : (t.type === 'tv' ? 'SERIES' : 'FEATURE'))) + '</div>' +
      '<div class="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-surface-container-lowest/85 backdrop-blur-md text-primary font-code-telemetry text-[11px] flex items-center gap-1"><span class="material-symbols-outlined text-[13px]" style="font-variation-settings: \'FILL\' 1;">star</span>' + Number(t.rating || 0).toFixed(1) + '</div>' +
    '</div>' +
    '<div class="flex flex-col gap-1 px-1">' +
      '<span class="font-headline-sm text-headline-sm font-bold text-on-surface line-clamp-2 leading-snug group-hover:text-primary transition-colors">' + esc(t.title) + '</span>' +
      '<div class="font-code-telemetry text-code-telemetry text-on-surface-variant">' + esc(t.year || '—') + '</div>' +
    '</div>' +
  '</div>';
}

function fill(id, items) {
  var el = document.getElementById(id);
  if (el) el.innerHTML = items.map(gridCard).join('');
}

function renderGenreChips() {
  var box = document.getElementById('genreChips');
  if (!box) return;
  var preferred = ['Action', 'Adventure', 'Animation', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Family', 'Fantasy', 'History', 'Horror', 'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'Biography', 'War', 'Sport', 'Western', 'Musical', 'Short', 'Film-Noir'];
  var counts = {};
  Object.keys(SITE.genres || {}).forEach(function (k) {
    (SITE.genres[k] || []).forEach(function (g) { counts[g] = (counts[g] || 0) + 1; });
  });
  var genres = preferred.filter(function (g) { return counts[g]; });
  Object.keys(counts).filter(function (g) { return preferred.indexOf(g) === -1; }).sort().forEach(function (g) { genres.push(g); });
  box.innerHTML = ['All'].concat(genres).map(function (g) {
    var active = g === movieGenre;
    return '<button type="button" data-genre="' + esc(g) + '" class="genre-chip shrink-0 rounded-full px-4 py-1.5 font-label-md text-label-md transition-colors ' +
      (active ? 'bg-[#03b5d3] text-white shadow-[0_0_16px_rgba(76,215,246,0.4)]' : 'bg-[#131224] border border-[rgba(255,255,255,0.08)] text-on-surface-variant hover:text-on-surface hover:border-[#22d3ee] hover:bg-[rgba(76,215,246,0.08)]') + '">' + esc(g) + '</button>';
  }).join('');
}

function renderGrids() {
  var recent = function (t) { return (t.year || 0) <= 2026 && (t.rating || 0) >= 7.5; };
  var ready = SITE.streams || [];
  var readyMovies = ready.filter(function (t) { return t.type === 'movie'; });
  var readyTv = ready.filter(function (t) { return t.type === 'tv'; });
  var movies = SITE.catalog.filter(function (t) { return t.type === 'movie' && recent(t); }).sort(byNewest);
  var tv = SITE.catalog.filter(function (t) { return t.type === 'tv' && recent(t); }).sort(byNewest);
  var anime = SITE.anime.slice().sort(byRating);
  var withReady = function (list, first) {
    var seen = {};
    return first.concat(list).filter(function (t) {
      var key = String(t.title || '').toLowerCase();
      if (seen[key]) return false;
      seen[key] = true;
      return true;
    });
  };
  var byGenre = function (list) {
    if (movieGenre === 'All') return list;
    return list.filter(function (t) {
      var gs = (SITE.genres || {})[String(t.title || '').toLowerCase()] || [];
      return gs.indexOf(movieGenre) !== -1;
    });
  };
  if (PAGE === 'home') {
    fill('verifiedGrid', ready.slice(0, 8));
    fill('latestMovies', byGenre(withReady(movies, readyMovies)).slice(0, movieGenre === 'All' ? 8 : 40));
    fill('latestTv', withReady(tv, readyTv).slice(0, 8));
    fill('animeGrid', anime.slice(0, 8));
  } else if (PAGE === 'genre') {
    var heading = document.getElementById('genreHeading');
    if (heading) heading.textContent = (movieGenre === 'All' ? 'ALL MOVIES' : movieGenre.toUpperCase() + ' MOVIES');
    fill('pageGrid', byGenre(withReady(movies, readyMovies)).slice(0, 80));
  } else if (PAGE === 'movies') {
    fill('pageGrid', withReady(movies, readyMovies).slice(0, 80));
  } else if (PAGE === 'tv') {
    fill('pageGrid', withReady(tv, readyTv).slice(0, 80));
  } else if (PAGE === 'anime') {
    fill('pageGrid', anime.slice(0, 80));
  } else if (PAGE === 'live-sports') {
    fill('pageGrid', (SITE.sports || []).slice(0, 80));
  } else if (PAGE === 'bookmarks') {
    renderBookmarksGrid();
  }
}

function defaultStatus() {
  return '';
}

function setExternal(query) {
  if (!externalLink) return;
  var q = (query || '').trim();
  externalLink.classList.toggle('hidden', !q);
  if (q) externalLink.href = 'https://www.imdb.com/find/?q=' + encodeURIComponent(q);
}

function renderResults(list, label, query) {
  liveResults = list.filter(function (t) { return t.live; });
  resultsBox.innerHTML = list.length ? list.map(resultCard).join('') : '<div class="col-span-full py-8 text-center font-body-md text-on-surface-variant">No match in the catalog. Checking live…</div>';
  resultsBox.classList.toggle('hidden', !list.length && !label);
  clearBtn.classList.toggle('hidden', !label);
  setExternal(query);
  statusEl.textContent = label ? label : defaultStatus();
  renderDropdown(list, query);
}

function liveLookup(query) {
  var letter = (query.charAt(0) || 'a').toLowerCase();
  if (!/[a-z0-9]/.test(letter)) letter = 'a';
  var url = 'https://v2.sg.media-imdb.com/suggestion/' + letter + '/' + encodeURIComponent(query) + '.json';
  fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
    var items = (data && data.d) ? data.d.filter(function (x) { return x.l && (x.qid === 'movie' || x.qid === 'tvSeries' || x.q === 'feature' || x.q === 'TV series'); }).slice(0, 24) : [];
    if (!items.length) { statusEl.textContent = 'No match found for “' + query + '”.'; renderDropdown([], query); return; }
    var list = items.map(function (x) {
      return { title: x.l, year: x.y || null, rating: null, poster: x.i ? x.i.imageUrl : '',
        type: (x.q === 'TV series' || x.qid === 'tvSeries') ? 'tv' : 'movie', live: true,
        url: x.id ? 'https://www.imdb.com/title/' + x.id + '/' : '' };
    }).filter(function (t) { return imdbFilter === 'all' || t.type === imdbFilter; });
    liveResults = list;
    resultsBox.innerHTML = list.map(resultCard).join('');
    resultsBox.classList.remove('hidden');
    statusEl.textContent = list.length + ' live match' + (list.length === 1 ? '' : 'es') + ' for “' + query + '”';
    renderDropdown(list, query);
  }).catch(function () {
    statusEl.textContent = 'No catalog match for “' + query + '”. Use “Search the web ↗” for any other title.';
    renderDropdown([], query);
  });
}

/* ---- Live search dropdown (header + mobile inputs) ---- */
var headerDropdown = document.getElementById('headerSearchDropdown');
var mobileDropdown = document.getElementById('mobileSearchDropdown');
var mobileInput = document.getElementById('mobileSearchInput');
var headerClearBtn = document.getElementById('headerSearchClear');
var mobileClearBtn = document.getElementById('mobileSearchClear');
var dropdownItems = [];
var dropdownIndex = -1;
var activeSearchInput = null; // 'header' | 'mobile' | 'panel'

function dropdownEl() {
  if (activeSearchInput === 'header') return headerDropdown;
  if (activeSearchInput === 'mobile') return mobileDropdown;
  return null;
}
function hideDropdowns() {
  [headerDropdown, mobileDropdown].forEach(function (d) { if (d) d.classList.add('hidden'); });
  dropdownItems = [];
  dropdownIndex = -1;
}
function closeMobileNav() {
  var nav = document.getElementById('mobileNav');
  if (nav) nav.classList.add('hidden');
  var btn = document.getElementById('mobileNavBtn');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}
function dropdownRow(t, i, active) {
  var type = t.anime ? 'ANIME' : (t.type === 'tv' ? 'TV' : 'MOVIE');
  return '<button type="button" data-dd="' + i + '" class="flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ' +
    (active ? 'bg-primary/15' : 'hover:bg-surface-container-high') + '">' +
    '<span class="h-14 w-10 shrink-0 overflow-hidden rounded-md bg-surface-container-lowest">' +
    (t.poster ? '<img src="' + esc(thumbUrl(t.poster, 200)) + '" alt="" loading="lazy" class="h-full w-full object-cover" onerror="this.remove()"/>' : '') +
    '</span>' +
    '<span class="min-w-0 flex-1">' +
    '<span class="block truncate font-label-md text-label-md text-on-surface">' + esc(t.title || 'Untitled') + '</span>' +
    '<span class="block font-code-telemetry text-[11px] text-on-surface-variant">' + esc(t.year || '—') + ' · ' + type + '</span>' +
    '</span></button>';
}
function paintDropdown() {
  var dd = dropdownEl();
  if (!dd) return;
  dd.innerHTML = dropdownItems.map(function (t, i) { return dropdownRow(t, i, i === dropdownIndex); }).join('');
  dd.classList.remove('hidden');
}
function showDropdownLoading() {
  var dd = dropdownEl();
  if (!dd) return;
  dd.innerHTML = '<div class="flex items-center gap-2 px-3 py-3 font-body-sm text-body-sm text-on-surface-variant"><span class="w-3 h-3 rounded-full bg-primary animate-pulse"></span>Searching…</div>';
  dd.classList.remove('hidden');
}
function showDropdownEmpty(query) {
  var dd = dropdownEl();
  if (!dd) return;
  dd.innerHTML = '<div class="px-3 py-3 font-body-sm text-body-sm text-on-surface-variant">No results for “' + esc(query || '') + '”. Press Enter for the full search.</div>';
  dd.classList.remove('hidden');
}
/* Only render for the input the user is actually typing in, and only when
   the result still matches what is in that input — a late response from an
   earlier keystroke (or from a title already opened) must not reopen it. */
function renderDropdown(list, query) {
  var dd = dropdownEl();
  if (!dd) return;
  var q = (query || '').trim();
  var current = activeSearchInput === 'header' ? (headerInput && headerInput.value) :
    activeSearchInput === 'mobile' ? (mobileInput && mobileInput.value) : '';
  if (!q || (current || '').trim().toLowerCase() !== q.toLowerCase()) { hideDropdowns(); return; }
  dropdownItems = (list || []).slice(0, 8);
  dropdownIndex = -1;
  if (!dropdownItems.length) { showDropdownEmpty(q); return; }
  paintDropdown();
}
function syncSearchClearButtons() {
  if (headerClearBtn) headerClearBtn.classList.toggle('hidden', !(headerInput && headerInput.value));
  if (mobileClearBtn) mobileClearBtn.classList.toggle('hidden', !(mobileInput && mobileInput.value));
}
function clearSearchFrom(which) {
  var src = which === 'mobile' ? mobileInput : headerInput;
  if (input) input.value = '';
  if (headerInput) headerInput.value = '';
  if (mobileInput) mobileInput.value = '';
  hideDropdowns();
  syncSearchClearButtons();
  if (input) runSearch();
  if (src) src.focus();
}

function runSearch() {
  var display = (input.value || '').trim();
  var q = display.toLowerCase();
  var token = ++latestSearch;
  if (!q) { renderResults([], null, ''); return; }
  if (imdbFilter === 'anime') {
    var animeList = SITE.anime.filter(function (t) {
      var name = ((t.alias || t.title || '') + ' ' + (t.title || '')).toLowerCase();
      return !q || name.indexOf(q) !== -1;
    }).map(function (t) { return Object.assign({}, t, { live: true, anime: true }); })
      .sort(byRating).slice(0, 48);
    var animeLabel = animeList.length
      ? animeList.length + ' anime title' + (animeList.length === 1 ? '' : 's') + (q ? ' for “' + display + '”' : '')
      : 'No anime match for “' + display + '”';
    renderResults(animeList, animeLabel, display);
    return;
  }
  setExternal(display);
  if (apiLive) {
    statusEl.textContent = 'Searching the live catalog…';
    fetch('/api/search?q=' + encodeURIComponent(display) + '&type=' + encodeURIComponent(imdbFilter))
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (token !== latestSearch) return;
        if (!data) { apiLive = false; runSearch(); return; }
        var list = data.results || [];
        var label = data.error ? ('Live search error: ' + data.error) :
          (list.length ? list.length + ' live result' + (list.length === 1 ? '' : 's') + ' for “' + display + '”' : 'No match for “' + display + '”');
        renderResults(list, label, display);
      })
      .catch(function () { if (token !== latestSearch) return; apiLive = false; runSearch(); });
    return;
  }
  var list = ALL.filter(function (t) {
    return (t.title || '').toLowerCase().indexOf(q) !== -1 && (imdbFilter === 'all' || t.type === imdbFilter);
  }).sort(byRating).slice(0, 48);
  renderResults(list, list.length ? list.length + ' result' + (list.length === 1 ? '' : 's') + ' in catalog for “' + display + '”' : 'No catalog match for “' + display + '” — checking live…', display);
  if (!list.length) liveLookup(display);
}

function selectTitle(t, season, episode) {
  if (!t) return;
  hideDropdowns();
  if (mobileInput) mobileInput.value = '';
  var deck = document.getElementById('playerDeck');
  if (deck) deck.classList.remove('home-idle');
  clearTimeout(searchTimer);
  latestSearch++;
  if (resultsBox) resultsBox.classList.add('hidden');
  if (input) input.value = '';
  if (headerInput) headerInput.value = '';
  if (externalLink) externalLink.classList.add('hidden');
  if (clearBtn) clearBtn.classList.add('hidden');
  currentTitle = t;
  currentBookmark = titleBookmark(t);
  renderBookmarkButton();
  episodeData = null;
  currentSeason = null;
  currentEpisode = null;
  cancelUpNext();
  syncNextButton();
  var name = t.alias || t.title || '';
  var isSeries = t.type ? t.type === 'tv' : !!t.anime;
  if (playerTitle) playerTitle.textContent = name;
  if (playerMeta) playerMeta.textContent =
    (isSeries ? (t.anime ? 'ANIMES SERIES' : 'TV SERIES') : (t.anime ? 'ANIMES FILM' : 'FEATURE FILM')) +
    (t.year ? ' • ' + t.year : '') + (t.rating ? ' • ★ ' + Number(t.rating).toFixed(1) : '');
  if (heroBackdrop && t.poster) heroBackdrop.style.backgroundImage = "url('" + thumbUrl(t.poster, 1200) + "')";
  statusEl.textContent = 'Loading ' + name + '…';
  if (deck && deck.scrollIntoView) deck.scrollIntoView({ behavior: 'smooth', block: 'start' });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
  if (isSeries) loadEpisodes(t); else hideEpisodes();
  playTitle(t, season, episode);
}

function hideEpisodes() {
  if (episodePanel) episodePanel.classList.add('hidden');
  episodeData = null;
  currentSeason = null;
  currentEpisode = null;
  syncNextButton();
}

function episodesUrl(t, season) {
  var lookup = t.alias || t.title || '';
  return '/api/episodes?q=' + encodeURIComponent(lookup) +
    '&type=' + encodeURIComponent(t.anime ? 'anime' : 'tv') +
    '&year=' + encodeURIComponent(t.year || '') +
    (t.tmdbId ? '&tmdb=' + encodeURIComponent(t.tmdbId) : '') +
    (season ? '&s=' + encodeURIComponent(season) : '');
}

function renderEpisodes(d, playingSeason, playingEpisode) {
  episodeData = d;
  var s = playingSeason != null ? playingSeason : d.season;
  if (seasonSelect) {
    seasonSelect.innerHTML = (d.seasons || []).map(function (x) {
      return '<option value="' + esc(x.number) + '"' + (Number(x.number) === Number(s) ? ' selected' : '') + '>' + esc(x.name) + '</option>';
    }).join('');
    seasonSelect.value = String(s);
    seasonSelect.onchange = function () {
      currentSeason = seasonSelect.value;
      currentEpisode = null;
      loadEpisodes(currentTitle, seasonSelect.value);
    };
  }
  if (episodeList) {
    episodeList.innerHTML = (d.episodes || []).map(function (ep) {
      var active = Number(ep.number) === Number(playingEpisode);
      return '<button class="episode-item flex items-center gap-space-sm p-space-sm rounded-xl text-left transition-colors ' +
        (active ? 'bg-surface-container-high text-primary' : 'bg-surface-container-low hover:bg-surface-container-high') + '" data-s="' + esc(s) + '" data-e="' + esc(ep.number) + '">' +
        '<div class="relative w-28 h-16 rounded-lg overflow-hidden shrink-0 bg-surface-container-lowest">' +
        (ep.still ? '<img src="' + esc(ep.still) + '" alt="" class="w-full h-full object-cover"/>' : '') + '</div>' +
        '<div class="flex flex-col min-w-0">' +
        '<span class="font-code-telemetry text-code-telemetry text-primary">EPISODE ' + esc(String(ep.number).padStart(2, '0')) + '</span>' +
        '<span class="font-label-md text-label-md text-on-surface truncate">' + esc(ep.name) + '</span>' +
        '</div></button>';
    }).join('');
  }
  if (playingEpisode != null && playerMeta && Number(playingEpisode) === Number(currentEpisode)) {
    var epNow = (d.episodes || []).filter(function (x) { return Number(x.number) === Number(playingEpisode); })[0];
    playerMeta.textContent = 'TV EPISODE' + (epNow && epNow.name ? ' • ' + epNow.name : '') + ' • S' + s + ' E' + playingEpisode;
  }
  syncNextButton();
}

function highlightEpisode(s, e) {
  currentSeason = s;
  currentEpisode = e;
  if (currentTitle) {
    currentBookmark = episodeBookmark(currentTitle, s, e);
    renderBookmarkButton();
    var epNow = ((episodeData && episodeData.episodes) || []).filter(function (x) { return Number(x.number) === Number(e); })[0];
    if (playerTitle) playerTitle.textContent = (currentTitle.title || '') + ' · S' + s + ' E' + e;
    if (playerMeta) playerMeta.textContent = 'TV EPISODE' + (epNow && epNow.name ? ' • ' + epNow.name : '') + ' • S' + s + ' E' + e;
  }
  if (seasonSelect) seasonSelect.value = String(s);
  document.querySelectorAll('.episode-item').forEach(function (b) {
    var active = Number(b.getAttribute('data-s')) === Number(s) && Number(b.getAttribute('data-e')) === Number(e);
    b.classList.toggle('bg-surface-container-high', active);
    b.classList.toggle('text-primary', active);
    b.classList.toggle('bg-surface-container-low', !active);
  });
  syncNextButton();
}

function loadEpisodes(t, season) {
  if (!episodePanel) return;
  episodePanel.classList.remove('hidden');
  if (episodeList) episodeList.innerHTML = '<div class="font-body-sm text-on-surface-variant p-2">Loading episodes…</div>';
  fetch(episodesUrl(t, season)).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d || !d.success) {
      if (episodeList) episodeList.innerHTML = '<div class="font-body-sm text-on-surface-variant p-2">No episode list available.</div>';
      return;
    }
    renderEpisodes(d, season, currentEpisode);
  }).catch(function () {
    if (episodeList) episodeList.innerHTML = '<div class="font-body-sm text-on-surface-variant p-2">Could not load episodes.</div>';
  });
}

// Resolve the next episode from the loaded season; at a season's end, point to
// the first episode of the next season (its number is fetched when played).
function nextEpisodeInfo() {
  if (!currentTitle || !episodeData) return null;
  var s = Number(currentSeason != null ? currentSeason : episodeData.season);
  var e = currentEpisode == null ? -1 : Number(currentEpisode);
  var eps = (episodeData.episodes || []).map(function (x) { return Number(x.number); })
    .filter(function (n) { return isFinite(n); }).sort(function (a, b) { return a - b; });
  if (isFinite(e)) {
    var inSeason = eps.filter(function (n) { return n > e; })[0];
    if (inSeason != null) return { s: s, e: inSeason };
  }
  var seasons = (episodeData.seasons || []).map(function (x) { return Number(x.number); })
    .filter(function (n) { return isFinite(n) && n > 0; }).sort(function (a, b) { return a - b; });
  var nextSeason = seasons.filter(function (n) { return n > s; })[0];
  if (nextSeason == null) return null;
  return { s: nextSeason, e: null };
}

function syncNextButton() {
  var btn = document.getElementById('nextEpisodeBtn');
  if (!btn) return;
  var series = currentTitle && (currentTitle.type === 'tv' || currentTitle.anime);
  btn.classList.toggle('hidden', !(series && nextEpisodeInfo()));
}

function upNextDescription() {
  var info = nextEpisodeInfo();
  if (!info) return '';
  var label = 'S' + info.s;
  if (info.e != null) {
    var ep = (episodeData.episodes || []).filter(function (x) { return Number(x.number) === Number(info.e); })[0];
    label += ' E' + info.e + (ep && ep.name ? ' · ' + ep.name : '');
  } else {
    label += ' · first episode';
  }
  return label;
}

function cancelUpNext() {
  if (upNextTimer) { clearInterval(upNextTimer); upNextTimer = null; }
  var toast = document.getElementById('upNextToast');
  if (toast) toast.classList.add('hidden');
}

function scheduleUpNext() {
  cancelUpNext();
  var toast = document.getElementById('upNextToast');
  var label = document.getElementById('upNextLabel');
  var count = document.getElementById('upNextCount');
  var desc = upNextDescription();
  if (!desc) return;
  if (!toast || !label || !count) { playNextEpisode(); return; }
  label.textContent = desc;
  toast.classList.remove('hidden');
  var left = 5;
  count.textContent = left + 's';
  upNextTimer = setInterval(function () {
    left--;
    if (left <= 0) { cancelUpNext(); playNextEpisode(); return; }
    count.textContent = left + 's';
  }, 1000);
}

// Play the next episode. When the loaded season is finished, fetch the next
// season's list and start its first episode, refreshing the Episodes panel.
function playNextEpisode() {
  var info = nextEpisodeInfo();
  if (!info) { setStreamStatus('You have reached the last episode.'); return false; }
  if (info.e != null) {
    highlightEpisode(info.s, info.e);
    playTitle(currentTitle, info.s, info.e);
    return true;
  }
  setStreamStatus('Loading season ' + info.s + '…', true);
  fetch(episodesUrl(currentTitle, info.s))
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.success || !(d.episodes || []).length) {
        setStreamStatus('No episodes found in season ' + info.s + '.');
        return;
      }
      var first = d.episodes.slice().sort(function (a, b) {
        return (Number(a.number) || 0) - (Number(b.number) || 0);
      })[0];
      renderEpisodes(d, info.s, first.number);
      highlightEpisode(info.s, first.number);
      playTitle(currentTitle, info.s, first.number);
    })
    .catch(function () { setStreamStatus('Could not load season ' + info.s + '.'); });
  return true;
}

function setStreamStatus(text, busy) {
  if (!streamStatus) return;
  streamStatus.textContent = text || '';
  streamStatus.classList.toggle('text-secondary', !!busy);
}

function clearSubtitles() {
  if (video) {
    Array.prototype.slice.call(video.querySelectorAll('track')).forEach(function (t) { t.remove(); });
    for (var i = 0; i < video.textTracks.length; i++) video.textTracks[i].mode = 'disabled';
  }
  if (localSubUrl) { try { URL.revokeObjectURL(localSubUrl); } catch (e) {} localSubUrl = null; }
  externalSubs = [];
  selectedTrack = 'off';
  secondaryTrack = 'off';
  renderCueOverlay();
  var menu = document.getElementById('subtitleMenu');
  if (menu) menu.classList.add('hidden');
}

function addExternalTracks() {
  if (!video) return;
  Array.prototype.slice.call(video.querySelectorAll('track')).forEach(function (t) { t.remove(); });
  externalSubs.forEach(function (s, i) {
    var el = document.createElement('track');
    el.kind = 'subtitles';
    el.label = s.label || 'Subtitle';
    el.srclang = s.lang || 'en';
    el.src = s.url;
    el.setAttribute('data-key', 'ext:' + i);
    video.appendChild(el);
  });
}

function subtitleList() {
  var list = [];
  if (hls && hls.subtitleTracks) {
    hls.subtitleTracks.forEach(function (t, i) {
      list.push({ key: 'hls:' + i, kind: 'hls', index: i, label: t.name || t.lang || ('Track ' + (i + 1)) });
    });
  }
  externalSubs.forEach(function (s, i) {
    list.push({ key: 'ext:' + i, kind: 'external', index: i, label: s.label || 'Subtitle' });
  });
  return list;
}

function selectedSubKeys() {
  var keys = [];
  if (selectedTrack && selectedTrack !== 'off' && selectedTrack !== 'upload') keys.push(selectedTrack);
  if (dualSubs && secondaryTrack && secondaryTrack !== 'off' && keys.indexOf(secondaryTrack) === -1) keys.push(secondaryTrack);
  return keys;
}

function textTrackForSubtitle(key) {
  if (!video) return null;
  if (key.indexOf('ext:') === 0) {
    var node = video.querySelector('track[data-key="' + key + '"]');
    return node && node.track ? node.track : null;
  }
  if (key.indexOf('hls:') === 0) {
    var info = (hls && hls.subtitleTracks) ? hls.subtitleTracks[Number(key.slice(4))] : null;
    if (!info) return null;
    var name = info.name || info.lang;
    for (var i = 0; i < video.textTracks.length; i++) {
      if (video.textTracks[i].label === name) return video.textTracks[i];
    }
  }
  return null;
}

function renderSubtitleMenu() {
  var menu = document.getElementById('subtitleMenu');
  if (!menu) return;
  var keys = selectedSubKeys();
  var html = '<div class="player-menu-head">Subtitles</div>' +
    '<button class="player-menu-item' + (keys.length === 0 ? ' active' : '') + '" data-track="off">Off</button>' +
    '<button class="player-menu-item flex items-center justify-between gap-2" data-dual-toggle="1">' +
    '<span>Dual Subs</span>' +
    '<span class="relative inline-flex h-4 w-8 shrink-0 items-center rounded-full transition-colors ' +
    (dualSubs ? 'bg-secondary' : 'bg-outline-variant') + '">' +
    '<span class="absolute left-0.5 h-3 w-3 rounded-full bg-white shadow transition-transform" style="transform:translateX(' +
    (dualSubs ? '16px' : '0px') + ')"></span></span></button>' +
    '<div class="my-1 h-px bg-white/10"></div>';
  subtitleList().forEach(function (t) {
    var on = keys.indexOf(t.key) !== -1;
    html += '<button class="player-menu-item flex items-center justify-between gap-2' + (on ? ' active' : '') +
      '" data-track="' + esc(t.key) + '"><span class="truncate">' + esc(t.label) + '</span>' +
      (dualSubs ? '<span class="material-symbols-outlined shrink-0 text-[14px] ' +
        (on ? 'text-secondary' : 'text-outline') + '">' + (on ? 'check_box' : 'check_box_outline_blank') + '</span>' : '') +
      '</button>';
  });
  html += '<button class="player-menu-item" data-track="upload">↑ Load subtitle file…</button>';
  menu.innerHTML = html;
}

// Turn the current selection into active text tracks. Only one embedded (HLS)
// subtitle can be decoded by the player at a time, so the first HLS track in
// the selection wins; downloaded tracks can always be shown alongside it.
function activateSubtitleTracks() {
  if (!video) return;
  var keys = selectedSubKeys();
  for (var i = 0; i < video.textTracks.length; i++) video.textTracks[i].mode = 'disabled';
  if (hls) { try { hls.subtitleTrack = -1; } catch (e) {} }
  var hlsActivated = false;
  keys.forEach(function (key) {
    if (key.indexOf('hls:') === 0) {
      if (!hlsActivated && hls) {
        try { hls.subtitleTrack = Number(key.slice(4)); } catch (e) {}
        hlsActivated = true;
      } else {
        var t = textTrackForSubtitle(key);
        if (t && t.cues && t.cues.length) { try { t.mode = 'hidden'; } catch (e) {} }
      }
    } else {
      var ext = textTrackForSubtitle(key);
      if (ext) { try { ext.mode = 'hidden'; } catch (e) {} }
    }
  });
  watchTextTracks();
  renderCueOverlay();
  setTimeout(function () { hideNativeCues(); renderCueOverlay(); }, 0);
  setTimeout(function () { hideNativeCues(); renderCueOverlay(); }, 500);
  renderSubtitleMenu();
  refreshSettings();
}

function applySubtitle(key) {
  selectedTrack = key;
  secondaryTrack = 'off';
  if (!video) return;
  if (key === 'upload') {
    var f = document.getElementById('subtitleFile');
    if (f) f.click();
    renderSubtitleMenu();
    return;
  }
  activateSubtitleTracks();
}

// Dual mode keeps the menu open so a second track can be picked.
function selectSubtitle(key) {
  if (key === 'off') {
    selectedTrack = 'off';
    secondaryTrack = 'off';
  } else if (selectedTrack === key) {
    selectedTrack = secondaryTrack;
    secondaryTrack = 'off';
  } else if (secondaryTrack === key) {
    secondaryTrack = 'off';
  } else if (!selectedTrack || selectedTrack === 'off') {
    selectedTrack = key;
  } else {
    secondaryTrack = key;
  }
  activateSubtitleTracks();
}

function loadSubtitles(subs) {
  clearSubtitles();
  externalSubs = (subs || []).filter(function (s) { return s && s.url; }).map(function (s) {
    return { label: s.label || 'Subtitle', lang: s.lang || '', rawUrl: s.url, url: '/api/subtitle?url=' + encodeURIComponent(s.url) };
  });
  addExternalTracks();
  renderSubtitleMenu();
}
window.loadSubtitles = loadSubtitles;

function qualityName(lvl) {
  var height = lvl && (lvl.height || parseInt(lvl.name || '', 10));
  if (!height) {
    var match = (currentStreamSrc || '').match(/\/(\d{3,4})p?\//);
    height = match ? Number(match[1]) : 0;
  }
  return height ? height + 'p' : 'Source';
}

function renderQualityMenu() {
  var menu = document.getElementById('qualityMenu');
  if (!menu) return;
  var levels = (hls && hls.levels) ? hls.levels : [];
  var active = -1;
  if (hls) active = manualQuality ? hls.currentLevel : hls.autoLevel;
  var html = '<div class="player-menu-head">Quality</div>' +
    '<button class="player-menu-item' + (active === -1 ? ' active' : '') + '" data-level="-1">Auto</button>';
  var ordered = levels.map(function (lvl, i) { return { i: i, lvl: lvl }; });
  ordered.sort(function (a, b) {
    var ha = Number(a.lvl && a.lvl.height) || 0;
    var hb = Number(b.lvl && b.lvl.height) || 0;
    if (hb !== ha) return hb - ha;
    return (Number(b.lvl && b.lvl.bitrate) || 0) - (Number(a.lvl && a.lvl.bitrate) || 0);
  });
  ordered.forEach(function (entry) {
    var i = entry.i;
    html += '<button class="player-menu-item' + (active === i ? ' active' : '') + '" data-level="' + i + '">' +
      qualityName(entry.lvl) + '</button>';
  });
  if (!levels.length) html += '<div class="player-menu-item" style="opacity:.6">Single quality stream</div>';
  menu.innerHTML = html;
}

function updateQualityLabel() {
  var el = document.getElementById('qualityLabel');
  if (!el) return;
  var lvl = -1;
  if (hls) lvl = manualQuality ? hls.currentLevel : hls.autoLevel;
  if (lvl >= 0 && hls.levels && hls.levels[lvl]) el.textContent = qualityName(hls.levels[lvl]);
  else el.textContent = 'AUTO';
}

/* ---- Player settings panel (gear icon) ---- */
var settingsView = 'main';
var cuePrefs = { size: 1.05, color: '#ffffff', bg: 'rgba(0,0,0,0.7)', offset: 0 };
try {
  var savedCuePrefs = JSON.parse(localStorage.getItem('aether-cue-prefs') || 'null');
  if (savedCuePrefs && typeof savedCuePrefs === 'object') {
    if (savedCuePrefs.size) cuePrefs.size = Number(savedCuePrefs.size) || cuePrefs.size;
    if (savedCuePrefs.color) cuePrefs.color = savedCuePrefs.color;
    if (savedCuePrefs.bg) cuePrefs.bg = savedCuePrefs.bg;
    if (typeof savedCuePrefs.offset === 'number') cuePrefs.offset = savedCuePrefs.offset;
  }
} catch (e) {}
function saveCuePrefs() {
  try { localStorage.setItem('aether-cue-prefs', JSON.stringify(cuePrefs)); } catch (e) {}
}
function applyCueStyle() {
  var st = document.getElementById('cuePrefs');
  if (!st) { st = document.createElement('style'); st.id = 'cuePrefs'; document.head.appendChild(st); }
  st.textContent = 'video::cue { font-size: ' + cuePrefs.size + 'em; color: ' + cuePrefs.color + '; background: ' + cuePrefs.bg + '; }' +
    '\n#subtitleOverlay { transform: translateY(-' + cuePrefs.offset + 'px); }' +
    '\n#subtitleOverlay span { font-size: ' + cuePrefs.size + 'em; color: ' + cuePrefs.color + '; background: ' + cuePrefs.bg + '; padding: 2px 8px; border-radius: 6px; }';
}
applyCueStyle();

/* ---- Subtitle text color picker ---- */
var textColorHue = 180, textColorSat = 0, textColorVal = 1;
var textColorPresets = [
  { c: '#ffffff', label: 'White' }, { c: '#5b9bd5', label: 'Blue' },
  { c: '#e8d44d', label: 'Yellow' }, { c: '#10b239', label: 'Green' }
];
function hexToRgb(hex) {
  var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
  if (!m) return [255, 255, 255];
  var n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function hexToHsv(hex) {
  var rgb = hexToRgb(hex), r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255;
  var max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min, h = 0;
  if (d) {
    if (max === r) h = 60 * (((g - b) / d) % 6);
    else if (max === g) h = 60 * ((b - r) / d + 2);
    else h = 60 * ((r - g) / d + 4);
  }
  if (h < 0) h += 360;
  return { h: h, s: max ? d / max : 0, v: max };
}
function hsvToHex(h, s, v) {
  var c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c, r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return '#' + [r, g, b].map(function (n) { return ('0' + Math.round((n + m) * 255).toString(16)).slice(-2); }).join('');
}
function syncTextColor() {
  var hsv = hexToHsv(cuePrefs.color);
  textColorHue = hsv.h; textColorSat = hsv.s; textColorVal = hsv.v;
}
function setTextColor(hex) {
  cuePrefs.color = hex;
  syncTextColor();
  applyCueStyle(); saveCuePrefs(); updateColorPicker();
}
function updateColorPicker(skipInputs) {
  var pure = hsvToHex(textColorHue, 1, 1);
  var white = document.getElementById('svWhite');
  var black = document.getElementById('svBlack');
  var thumb = document.getElementById('svThumb');
  var hue = document.getElementById('hueRange');
  var prev = document.getElementById('colorPreview');
  if (white) white.style.background = 'linear-gradient(to right, #fff, ' + pure + ')';
  if (black) black.style.background = 'linear-gradient(to top, #000, transparent)';
  if (thumb) {
    thumb.style.left = (textColorSat * 100) + '%';
    thumb.style.top = ((1 - textColorVal) * 100) + '%';
    thumb.style.background = cuePrefs.color;
  }
  if (hue) hue.value = String(Math.round(textColorHue));
  if (prev) prev.style.background = cuePrefs.color;
  var rgb = hexToRgb(cuePrefs.color);
  ['R', 'G', 'B'].forEach(function (key, i) {
    var el = document.getElementById('rgb' + key);
    if (el && !(skipInputs && document.activeElement === el)) el.value = String(rgb[i]);
  });
  var swatches = document.querySelectorAll('#textColorSwatches [data-color]');
  for (var i = 0; i < swatches.length; i++) {
    var active = swatches[i].getAttribute('data-color').toLowerCase() === String(cuePrefs.color).toLowerCase();
    swatches[i].classList.toggle('ring-2', active);
    swatches[i].classList.toggle('ring-secondary', active);
  }
}
function textColorPickerHtml() {
  var sw = textColorPresets.map(function (p) {
    return '<button type="button" data-color="' + p.c + '" title="' + p.label + '" class="h-7 w-7 rounded-full border border-white/25" style="background:' + p.c + '"></button>';
  }).join('');
  return '<div class="mb-3">' +
    '<div class="mb-1.5 font-code-telemetry text-[10px] uppercase tracking-wider text-on-surface-variant">Text color</div>' +
    '<div class="flex items-center gap-3">' +
      '<div id="textColorSwatches" class="flex items-center gap-2">' + sw + '</div>' +
      '<button id="customColorToggle" type="button" title="Pick custom color" aria-label="Pick custom color" aria-expanded="false" class="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/20 bg-surface-container-high text-secondary hover:bg-surface-container-highest hover:text-on-surface">' +
        '<span class="material-symbols-outlined text-[18px]" style="font-variation-settings: \'FILL\' 1;">palette</span>' +
        '<span id="customColorArrow" class="material-symbols-outlined absolute -bottom-1.5 text-[13px] text-on-surface-variant">arrow_drop_down</span>' +
      '</button>' +
    '</div>' +
    '<div id="customColorPanel" class="hidden mt-2">' +
      '<div id="svBox" class="relative mt-2 h-24 w-full cursor-crosshair overflow-hidden rounded-lg border border-white/10">' +
        '<div id="svWhite" class="absolute inset-0"></div><div id="svBlack" class="absolute inset-0"></div>' +
        '<div id="svThumb" class="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow"></div>' +
      '</div>' +
      '<input id="hueRange" type="range" min="0" max="360" step="1" class="mt-2 h-1.5 w-full cursor-pointer"/>' +
      '<div class="mt-2 flex items-center gap-2">' +
        '<button id="eyedropperBtn" type="button" title="Pick color from screen" class="rounded-lg p-1.5 text-on-surface-variant hover:bg-surface-container-high hover:text-secondary"><span class="material-symbols-outlined text-[18px]">colorize</span></button>' +
        '<span id="colorPreview" class="h-6 w-6 shrink-0 rounded-full border border-white/30"></span>' +
        ['R', 'G', 'B'].map(function (k) {
          return '<input id="rgb' + k + '" type="number" min="0" max="255" title="' + k + '" class="w-full rounded-lg bg-surface-container-high px-1 py-1 text-center font-code-telemetry text-[11px] text-on-surface outline-none focus:ring-1 focus:ring-secondary"/>';
        }).join('') +
      '</div>' +
    '</div>' +
  '</div>';
}
function bindTextColorPicker() {
  syncTextColor();
  updateColorPicker();
  var customToggle = document.getElementById('customColorToggle');
  var customPanel = document.getElementById('customColorPanel');
  var customArrow = document.getElementById('customColorArrow');
  if (customToggle && customPanel) {
    customToggle.addEventListener('click', function () {
      var willOpen = customPanel.classList.contains('hidden');
      customPanel.classList.toggle('hidden', !willOpen);
      customToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      if (customArrow) customArrow.textContent = willOpen ? 'arrow_drop_up' : 'arrow_drop_down';
    });
  }
  var box = document.getElementById('svBox');
  function pickFromBox(e) {
    if (!box) return;
    var r = box.getBoundingClientRect();
    if (!r.width || !r.height) return;
    textColorSat = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    textColorVal = Math.max(0, Math.min(1, 1 - (e.clientY - r.top) / r.height));
    cuePrefs.color = hsvToHex(textColorHue, textColorSat, textColorVal);
    applyCueStyle(); saveCuePrefs(); updateColorPicker(true);
  }
  if (box) {
    box.addEventListener('pointerdown', function (e) {
      if (box.setPointerCapture) box.setPointerCapture(e.pointerId);
      pickFromBox(e);
      box.onpointermove = function (ev) { if (ev.buttons) pickFromBox(ev); };
    });
    box.addEventListener('pointerup', function () { box.onpointermove = null; });
  }
  var hue = document.getElementById('hueRange');
  if (hue) hue.addEventListener('input', function () {
    textColorHue = Number(hue.value);
    cuePrefs.color = hsvToHex(textColorHue, textColorSat, textColorVal);
    applyCueStyle(); saveCuePrefs(); updateColorPicker(true);
  });
  var swatches = document.querySelectorAll('#textColorSwatches [data-color]');
  for (var i = 0; i < swatches.length; i++) {
    (function (btn) {
      btn.addEventListener('click', function () { setTextColor(btn.getAttribute('data-color')); });
    })(swatches[i]);
  }
  ['R', 'G', 'B'].forEach(function (k) {
    var el = document.getElementById('rgb' + k);
    if (!el) return;
    el.addEventListener('input', function () {
      var val = Math.max(0, Math.min(255, Number(el.value) || 0));
      var rgb = hexToRgb(cuePrefs.color);
      rgb[k === 'R' ? 0 : k === 'G' ? 1 : 2] = val;
      cuePrefs.color = '#' + rgb.map(function (n) { return ('0' + n.toString(16)).slice(-2); }).join('');
      syncTextColor(); applyCueStyle(); saveCuePrefs(); updateColorPicker(true);
    });
  });
  var eye = document.getElementById('eyedropperBtn');
  if (eye) {
    if (!window.EyeDropper) eye.style.display = 'none';
    else eye.addEventListener('click', async function () {
      try { var res = await new window.EyeDropper().open(); setTextColor(res.sRGBHex); } catch (err) {}
    });
  }
}

/* Draw cues ourselves so the vertical offset can move them. Native rendering is
   suppressed by keeping the active text track in "hidden" mode. */
function hideNativeCues() {
  if (!video) return;
  for (var i = 0; i < video.textTracks.length; i++) {
    var t = video.textTracks[i];
    if (t.mode === 'showing') { try { t.mode = 'hidden'; } catch (e) {} }
  }
}
function renderCueOverlay() {
  var layer = document.getElementById('subtitleOverlay');
  if (!layer) return;
  var groups = [];
  if (video) {
    selectedSubKeys().forEach(function (key) {
      var t = textTrackForSubtitle(key);
      if (!t || (t.mode !== 'hidden' && t.mode !== 'showing')) return;
      var cues = t.activeCues;
      if (!cues || !cues.length) return;
      var lines = Array.prototype.map.call(cues, function (c) {
        return (c.text || '').replace(/<[^>]*>/g, '');
      }).filter(function (line) { return !!line; });
      if (lines.length) groups.push(lines);
    });
  }
  layer.innerHTML = groups.map(function (lines) {
    return '<div>' + lines.map(function (line) { return '<span>' + esc(line) + '</span>'; }).join('') + '</div>';
  }).join('');
}
function watchTextTracks() {
  if (!video || video.__cueTracksWatched) return;
  video.__cueTracksWatched = true;
  var attach = function (t) {
    if (t.__cueWatched) return;
    t.__cueWatched = true;
    t.addEventListener('cuechange', renderCueOverlay);
  };
  for (var i = 0; i < video.textTracks.length; i++) attach(video.textTracks[i]);
  video.textTracks.addEventListener('addtrack', function (e) { attach(e.track); hideNativeCues(); });
  video.textTracks.addEventListener('change', function () { hideNativeCues(); renderCueOverlay(); });
  video.addEventListener('timeupdate', renderCueOverlay);
}
watchTextTracks();

function currentQualityValue() {
  var lvl = -1;
  if (hls) lvl = manualQuality ? hls.currentLevel : hls.autoLevel;
  if (lvl >= 0 && hls.levels && hls.levels[lvl]) return qualityName(hls.levels[lvl]);
  return 'Auto';
}
function currentSubtitleValue() {
  var keys = selectedSubKeys();
  if (!keys.length) return selectedTrack === 'upload' ? 'Uploaded' : 'Off';
  var names = keys.map(function (key) {
    var t = subtitleList().filter(function (x) { return x.key === key; })[0];
    return t ? t.label : key;
  });
  return names.join(' + ');
}
function refreshSettings() {
  var m = document.getElementById('settingsMenu');
  if (m && !m.classList.contains('hidden')) renderSettingsMenu();
}

function settingsTile(action, glyph, label, value, dim) {
  return '<button type="button" data-settings="' + action + '"' + (dim ? ' disabled' : '') +
    ' class="flex min-h-[3.5rem] w-full flex-col justify-between gap-1 rounded-[18px] border p-2.5 text-left transition-colors duration-200 ' +
    (dim ? 'cursor-not-allowed border-white/5 bg-white/[0.02] opacity-40' : 'cursor-pointer border-white/10 bg-white/[0.04] hover:border-primary/40 hover:bg-white/[0.08]') + '">' +
    '<span class="flex min-w-0 items-center gap-1.5 font-code-telemetry text-[11px] font-semibold text-on-surface-variant">' +
    (label === 'Quality'
      ? '<span class="rounded-md bg-primary-container px-1.5 py-1 text-[10px] font-bold leading-none text-on-primary-container">HQ</span>'
      : '<span class="material-symbols-outlined text-[15px] text-secondary">' + glyph + '</span>') +
    '<span class="truncate">' + label + '</span></span>' +
    '<span class="truncate text-[15px] font-bold text-on-surface">' + esc(value) + '</span></button>';
}
function settingsRow(action, glyph, label, opts) {
  opts = opts || {};
  var right;
  if (opts.toggle) {
    right = '<span role="switch" aria-checked="' + (opts.on ? 'true' : 'false') + '" class="relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ' +
      (opts.on ? 'bg-primary' : 'bg-surface-container-high') + '">' +
      '<span class="absolute left-0.5 top-0.5 block h-5 w-5 rounded-full bg-on-primary transition-transform duration-200 ' + (opts.on ? 'translate-x-5' : '') + '"></span></span>';
  } else {
    right = (opts.value ? '<span class="truncate font-code-telemetry text-[11px] text-on-surface-variant">' + esc(opts.value) + '</span>' : '') +
      '<span class="material-symbols-outlined text-base text-on-surface-variant">chevron_right</span>';
  }
  return '<button type="button" data-settings="' + action + '"' + (opts.dim ? ' disabled' : '') +
    ' class="group/row flex min-h-8 w-full items-center justify-between gap-3 rounded-xl px-3 py-0.5 text-left text-label-md transition-colors duration-200 ' +
    (opts.dim ? 'cursor-not-allowed opacity-40' : 'cursor-pointer hover:bg-surface-container-high hover:text-primary') + '">' +
    '<span class="flex min-w-0 items-center gap-3"><span class="grid w-6 shrink-0 place-items-center">' +
    '<span class="material-symbols-outlined text-base text-on-surface">' + glyph + '</span></span>' +
    '<span class="truncate">' + label + '</span></span>' + right + '</button>';
}
function settingsHeader(title) {
  return '<div class="mb-2 flex items-center gap-2">' +
    '<button type="button" data-settings="back" class="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container-high hover:text-primary">' +
    '<span class="material-symbols-outlined text-[20px]">arrow_back</span></button>' +
    '<span class="font-code-telemetry text-code-telemetry text-secondary">' + esc(title) + '</span></div>';
}
function settingsGroup(title, items, key, current) {
  var html = '<div class="mb-3"><div class="mb-1.5 font-code-telemetry text-[10px] uppercase tracking-wider text-on-surface-variant">' + esc(title) + '</div><div class="flex flex-wrap gap-1.5">';
  items.forEach(function (it) {
    var active = String(current) === String(it.v);
    html += '<button type="button" data-settings="' + key + '" data-value="' + esc(it.v) + '"' +
      ' class="rounded-lg px-2.5 py-1.5 font-code-telemetry text-[11px] transition-colors ' +
      (active ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest') + '">' + esc(it.label) + '</button>';
  });
  return html + '</div></div>';
}

function renderSettingsMenu() {
  var menu = document.getElementById('settingsMenu');
  if (!menu) return;
  var html = '';
  if (settingsView === 'playback') {
    var rate = (video && video.playbackRate) ? video.playbackRate : 1;
    html = settingsHeader('Playback Settings') +
      '<div class="font-code-telemetry text-[10px] uppercase tracking-wider text-on-surface-variant mb-1.5">Speed</div>' +
      settingsGroup('', [
        { v: '0.5', label: '0.5×' }, { v: '0.75', label: '0.75×' }, { v: '1', label: '1×' },
        { v: '1.25', label: '1.25×' }, { v: '1.5', label: '1.5×' }, { v: '2', label: '2×' }
      ], 'speed', rate);
  } else if (settingsView === 'subtitle') {
    html = settingsHeader('Subtitle Settings') +
      settingsGroup('Text size', [
        { v: '0.8', label: 'Small' }, { v: '1.05', label: 'Normal' }, { v: '1.4', label: 'Large' }
      ], 'cue-size', cuePrefs.size) +
      textColorPickerHtml() +
      settingsGroup('Background', [
        { v: 'rgba(0,0,0,0.7)', label: 'Strong' }, { v: 'rgba(0,0,0,0.45)', label: 'Soft' }, { v: 'transparent', label: 'None' }
      ], 'cue-bg', cuePrefs.bg) +
      settingsGroup('Vertical offset', [
        { v: '-66', label: 'Down 66' }, { v: '-33', label: 'Down 33' }, { v: '0', label: 'Default' },
        { v: '33', label: 'Up 33' }, { v: '66', label: 'Up 66' }, { v: '99', label: 'Up 99' }
      ], 'cue-offset', cuePrefs.offset) +
      settingsRow('toggle-subs', 'subtitles', 'Enable Subtitles', { toggle: true, on: selectedSubKeys().length > 0 });
  } else if (settingsView === 'watchparty') {
    html = settingsHeader('Watch Party') +
      '<div class="flex flex-col items-center gap-2 px-3 py-5 text-center">' +
      '<span class="material-symbols-outlined text-3xl text-on-surface-variant">groups</span>' +
      '<span class="font-body-sm text-body-sm text-on-surface-variant">Watch Party is not available in this player.</span></div>';
  } else {
    settingsView = 'main';
    html = '<div class="grid grid-cols-2 gap-2">' +
      settingsTile('quality', 'hd', 'Quality', currentQualityValue()) +
      settingsTile('server', 'dns', 'Server', 'Source') +
      settingsTile('subtitles', 'subtitles', 'Subtitles', currentSubtitleValue()) +
      settingsTile('audio', 'volume_up', 'Audio', 'Default', true) +
      '</div>' +
      '<div class="mt-2 flex flex-col gap-0">' +
      settingsRow('download', 'download', 'Download', { dim: true }) +
      settingsRow('watchparty', 'groups', 'Watch Party') +
      '<div class="my-1 h-px bg-white/[0.08]"></div>' +
      settingsRow('toggle-subs', 'subtitles', 'Enable Subtitles', { toggle: true, on: selectedSubKeys().length > 0 }) +
      settingsRow('playback', 'slow_motion_video', 'Playback Settings') +
      settingsRow('subtitle', 'closed_caption', 'Subtitle Settings') +
      '</div>';
  }
  menu.innerHTML = html;
  if (settingsView === 'subtitle') bindTextColorPicker();
}

function clearStream() {
  streamReady = false;
  window.__aetherStreamReady = false;
  clearSubtitles();
  if (hls) { try { hls.destroy(); } catch (e) {} hls = null; }
  if (video) { video.pause(); video.removeAttribute('src'); video.load(); video.classList.add('hidden'); }
  currentStreamSrc = '';
  window.__currentStreamSrc = '';
  var ql = document.getElementById('qualityLabel');
  if (ql) ql.textContent = 'AUTO';
  manualQuality = false;
  ['castBtn', 'pipBtn'].forEach(function (id) {
    var btn = document.getElementById(id);
    var glyph = btn && btn.querySelector('.material-symbols-outlined');
    if (glyph) glyph.textContent = id === 'castBtn' ? 'cast' : 'picture_in_picture_alt';
  });
  if (heroBackdrop) heroBackdrop.style.opacity = '1';
  var chassis = document.getElementById('playerChassis');
  if (chassis) chassis.classList.remove('streaming');
}

function attachStream(src, alts, subs, source) {
  if (!video) return;
  var play = function () { video.play().catch(function () {}); };
  currentStreamSrc = src;
  window.__currentStreamSrc = src;
  video.classList.remove('hidden');
  if (window.Hls && window.Hls.isSupported()) {
    hls = new window.Hls({ enableWorker: true });
    hls.loadSource(src);
    hls.attachMedia(video);
    hls.on(window.Hls.Events.MANIFEST_PARSED, play);
    hls.on(window.Hls.Events.MANIFEST_PARSED, function () { updateQualityLabel(); renderQualityMenu(); });
    hls.on(window.Hls.Events.LEVEL_SWITCHED, function () { updateQualityLabel(); renderQualityMenu(); });
    if (window.Hls.Events.FRAG_LOADED) hls.on(window.Hls.Events.FRAG_LOADED, function (evt, data) {
      if (!window.__aetherStatsFrag || !data) return;
      var stats = (data.frag && data.frag.stats) || data.stats || {};
      var bytes = stats.loaded || (data.payload && data.payload.byteLength) || 0;
      var load = stats.loading || {};
      var ms = (load.end || 0) - (load.start || 0);
      if (bytes > 0 && ms > 0) window.__aetherStatsFrag(bytes, ms);
    });
    hls.on(window.Hls.Events.SUBTITLE_TRACKS_UPDATED, function () {
      renderSubtitleMenu();
      if (selectedSubKeys().some(function (key) { return key.indexOf('hls:') === 0; })) activateSubtitleTracks();
    });
    hls.on(window.Hls.Events.ERROR, function (evt, data) {
      if (window.__aetherStatsError) window.__aetherStatsError();
      if (data && data.fatal) {
        var next = (alts || []).shift();
        if (next) { setStreamStatus('Switching to a backup server…', true); attachStream(next, alts, subs, source); }
        else setStreamStatus('Stream stopped. Press Retry to find another server.');
      }
    });
  } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = src;
    video.addEventListener('loadedmetadata', play, { once: true });
  } else {
    setStreamStatus('This browser cannot play HLS — try a different browser.');
    return;
  }
  streamReady = true;
  window.__aetherStreamReady = true;
  loadSubtitles(subs);
  updateQualityLabel();
  renderQualityMenu();
  if (heroBackdrop) heroBackdrop.style.opacity = '0.12';
  var chassis = document.getElementById('playerChassis');
  if (chassis) chassis.classList.add('streaming');
  setStreamStatus('Now playing' + (source === 'saved' ? ' · saved stream' : '') + ((alts && alts.length) ? ' · ' + alts.length + ' backup server(s)' : ''));
  if (statusEl && currentTitle) statusEl.textContent = 'Now playing ' + (currentTitle.alias || currentTitle.title);
}

function playTitle(t, season, episode) {
  if (!video || !t) return;
  cancelUpNext();
  if (season != null && episode != null) highlightEpisode(season, episode);
  clearStream();
  var kind = t.anime ? 'anime' : (t.type === 'tv' ? 'tv' : 'movie');
  var lookup = t.alias || t.title || '';
  var url = '/api/watch?q=' + encodeURIComponent(lookup) +
    '&type=' + encodeURIComponent(kind) +
    '&year=' + encodeURIComponent(t.year || '') +
    (t.tmdbId ? '&tmdb=' + encodeURIComponent(t.tmdbId) : '') +
    (t.id ? '&imdb=' + encodeURIComponent(t.id) : '') +
    (t.imdbId ? '&imdb=' + encodeURIComponent(t.imdbId) : '') +
    (season ? '&s=' + encodeURIComponent(season) : '') +
    (episode ? '&e=' + encodeURIComponent(episode) : '');
  window.__lastStreamUrl = url;
  setStreamStatus('Finding a stream for ' + (t.alias || t.title) + (episode ? ' S' + season + ' E' + episode : '') + '…', true);
  fetch(url)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (!d || !d.success) {
        setStreamStatus('No stream right now' + (d && d.error ? ' — ' + d.error : '') + '. Press Retry.');
        return;
      }
      attachStream(d.url, (d.alternates || []).slice(), d.subtitles || [], d.source);
    })
    .catch(function () {
      if (window.__aetherStatsNetError) window.__aetherStatsNetError();
      setStreamStatus('Stream server unavailable. Start the app with start.bat, then Retry.');
    });
}

function retryStream() {
  if (!window.__lastStreamUrl) return;
  var url = window.__lastStreamUrl + (window.__lastStreamUrl.indexOf('&refresh=') === -1 ? '&refresh=1' : '');
  clearStream();
  setStreamStatus('Looking for another server…', true);
  fetch(url)
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (d) {
      if (d && d.success) attachStream(d.url, (d.alternates || []).slice(), d.subtitles || [], d.source);
      else setStreamStatus('Still no stream — press Retry to try again shortly.');
    })
    .catch(function () { setStreamStatus('Stream server unavailable.'); });
}
window.retryStream = retryStream;
['retryStreamBtnTop', 'retryStreamBtn'].forEach(function (id) {
  var btn = document.getElementById(id);
  if (btn) btn.addEventListener('click', function () { retryStream(); });
});
var nextEpisodeBtn = document.getElementById('nextEpisodeBtn');
if (nextEpisodeBtn) nextEpisodeBtn.addEventListener('click', function () { playNextEpisode(); });
var bookmarkBtn = document.getElementById('bookmarkBtn');
if (bookmarkBtn) bookmarkBtn.addEventListener('click', toggleBookmark);
var upNextPlayBtn = document.getElementById('upNextPlayBtn');
if (upNextPlayBtn) upNextPlayBtn.addEventListener('click', function () { cancelUpNext(); playNextEpisode(); });
var upNextCancelBtn = document.getElementById('upNextCancelBtn');
if (upNextCancelBtn) upNextCancelBtn.addEventListener('click', function () {
  cancelUpNext();
  setStreamStatus('Autoplay cancelled.');
});

(function initMediaPlayer() {
  var v = document.getElementById('realVideo');
  if (!v) return;
  var chassis = document.getElementById('playerChassis');
  var controls = document.getElementById('playerControls');
  var bigOverlay = document.getElementById('bigPlayOverlay');
  var bigPlay = document.getElementById('bigPlayBtn');
  var playBtn = document.getElementById('playPauseBtn');
  var seek = document.getElementById('seekBar');
  var timeLabel = document.getElementById('timeLabel');
  var muteBtn = document.getElementById('muteBtn');
  var volume = document.getElementById('volumeBar');
  var fsBtn = document.getElementById('fullscreenBtn');
  var ccBtn = document.getElementById('ccBtn');
  var qualityBtn = document.getElementById('qualityBtn');
  var settingsBtn = document.getElementById('settingsBtn');
  var castBtn = document.getElementById('castBtn');
  var pipBtn = document.getElementById('pipBtn');
  var fileInput = document.getElementById('subtitleFile');
  var hideTimer = null;
  var menuOpen = false;

  function fmt(seconds) {
    var s = Math.max(0, Math.floor(seconds || 0));
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function icon(btn, name) {
    var el = btn && btn.querySelector('.material-symbols-outlined');
    if (el) el.textContent = name;
  }
  function sync() {
    icon(playBtn, v.paused ? 'play_arrow' : 'pause');
    if (bigOverlay) bigOverlay.classList.toggle('hidden', streamReady || !v.paused);
    var dur = v.duration || 0;
    if (seek) seek.value = dur ? Math.round((v.currentTime / dur) * 1000) : 0;
    if (timeLabel) timeLabel.textContent = fmt(v.currentTime) + ' / ' + fmt(dur);
  }
  function closeMenus() {
    ['subtitleMenu', 'qualityMenu', 'settingsMenu', 'clipPanel', 'statsPanel'].forEach(function (id) {
      var m = document.getElementById(id);
      if (m) m.classList.add('hidden');
    });
    if (window.__aetherStatsStop) window.__aetherStatsStop();
    menuOpen = false;
  }
  function toggleMenu(id) {
    var menu = document.getElementById(id);
    if (!menu) return;
    var open = menu.classList.contains('hidden');
    closeMenus();
    clearTimeout(hideTimer);
    if (controls) controls.classList.remove('opacity-0');
    if (open) { menu.classList.remove('hidden'); menuOpen = true; }
  }

  /* ---- Connection & playback statistics ---- */
  (function statsPanelModule() {
    var panel = document.getElementById('statsPanel');
    var btn = document.getElementById('statsBtn');
    var closeBtn = document.getElementById('statsCloseBtn');
    if (!panel || !btn) return;
    var ids = ['statDownload', 'statThroughput', 'statLatency', 'statConnection', 'statBuffer', 'statResolution', 'statQualities', 'statBitrate', 'statDropped', 'statStalls', 'statSpeed', 'statFps', 'statErrors', 'statNote'];
    var els = {};
    ids.forEach(function (id) { els[id] = document.getElementById(id); });
    var COLORS = ['text-emerald-400', 'text-lime-400', 'text-amber-400', 'text-red-400'];
    var STATE_CLASS = ['text-emerald-400', 'text-lime-400', 'text-amber-400', 'text-red-400'];
    var state = {
      stalls: [], stallMs: 0, waitStart: 0, frags: [], testDown: null,
      latency: null, latencyAt: 0, netErrors: 0, streamErrors: 0,
      timer: null, netTimer: null, lastSample: 0, sample: [],
      fpsFrames: 0, fpsTime: 0, fpsValue: null, smoothed: null, statusIdx: 1
    };

    function put(id, text, idx) {
      var el = els[id];
      if (!el) return;
      el.textContent = text;
      el.classList.remove('text-emerald-400', 'text-lime-400', 'text-amber-400', 'text-red-400');
      if (typeof idx === 'number' && idx >= 0 && idx < COLORS.length) el.classList.add(COLORS[idx]);
    }
    function na(value) { return value === null || value === undefined || (typeof value === 'number' && !isFinite(value)); }
    function level() {
      if (!hls || !hls.levels || !hls.levels.length) return null;
      var i = hls.currentLevel >= 0 ? hls.currentLevel : (hls.autoLevel >= 0 ? hls.autoLevel : -1);
      return hls.levels[i] || null;
    }
    function bufferHealth() {
      try {
        if (!v.buffered || !v.buffered.length) return null;
        for (var i = 0; i < v.buffered.length; i++) {
          if (v.currentTime >= v.buffered.start(i) - 0.1 && v.currentTime <= v.buffered.end(i)) {
            return Math.max(0, v.buffered.end(i) - v.currentTime);
          }
        }
      } catch (e) {}
      return null;
    }
    function streamDownload() {
      var now = performance.now();
      state.frags = state.frags.filter(function (s) { return now - s.t < 15000; });
      if (!state.frags.length) return null;
      var bytes = 0, ms = 0;
      state.frags.forEach(function (s) { bytes += s.bytes; ms += s.ms; });
      return bytes > 0 && ms > 0 ? (bytes * 8) / (ms / 1000) / 1000000 : null;
    }
    function recent(list, ms) {
      var now = performance.now();
      return list.filter(function (x) { return now - x.t <= ms; });
    }
    function spread(values) {
      if (!values.length) return 0;
      var mean = values.reduce(function (a, b) { return a + b; }, 0) / values.length;
      return Math.sqrt(values.reduce(function (a, b) { return a + (b - mean) * (b - mean); }, 0) / values.length);
    }
    function connectionType() {
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (!c) return 'type N/A';
      if (c.type && c.type !== 'unknown') return c.type;
      if (c.effectiveType) return c.effectiveType.toUpperCase() + ' est.';
      return 'type N/A';
    }
    function measureNetwork() {
      var t0 = performance.now();
      fetch('/api/ping?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          if (!d) throw new Error('ping failed');
          state.latency = performance.now() - t0;
          state.latencyAt = performance.now();
          recordSample();
        })
        .catch(function () {
          state.latency = null; state.netErrors++; recordSample();
        });
      var t1 = performance.now();
      fetch('/api/speedtest?t=' + Date.now(), { cache: 'no-store' })
        .then(function (r) { return r.ok ? r.arrayBuffer() : null; })
        .then(function (buf) {
          if (!buf) return;
          var secs = (performance.now() - t1) / 1000;
          if (secs > 0) state.testDown = (buf.byteLength * 8) / secs / 1000000;
        })
        .catch(function () { state.netErrors++; });
    }
    function recordSample() {
      var now = performance.now();
      state.sample.push({ t: now, latency: state.latency, down: state.testDown,
        throughput: streamDownload(), buffer: bufferHealth() });
      state.sample = state.sample.filter(function (s) { return now - s.t < 120000; }).slice(-24);
    }
    /* Four states from several independent signals, smoothed with hysteresis so
       one stall or one slow sample cannot flip the result. */
    function connectionScore() {
      if (navigator.onLine === false) return { idx: 3, reason: 'offline' };
      var s = state.sample;
      if (!s.length) return { idx: 1, reason: 'starting' };
      var lats = s.map(function (x) { return x.latency; }).filter(function (x) { return !na(x); });
      var downs = s.map(function (x) { return x.down; }).filter(function (x) { return !na(x); });
      var thrus = s.map(function (x) { return x.throughput; }).filter(function (x) { return !na(x); });
      var avg = function (a) { return a.length ? a.reduce(function (p, c) { return p + c; }, 0) / a.length : null; };
      var lat = avg(lats), down = avg(downs), thru = avg(thrus);
      var jitter = spread(lats), downVar = spread(downs);
      var score = 0, weight = 0;
      function add(value, w) { if (value !== null) { score += value * w; weight += w; } }
      if (!na(lat)) {
        var l = lat < 60 ? 1 : lat < 120 ? 0.75 : lat < 250 ? 0.45 : 0.15;
        if (jitter > 150) l -= 0.25; else if (jitter > 60) l -= 0.1;
        add(Math.max(0, l), 3);
      }
      var rate = !na(down) ? down : thru;
      if (!na(rate)) {
        var d = rate < 2 ? 0.1 : rate < 5 ? 0.4 : rate < 15 ? 0.7 : 1;
        if (downVar > Math.max(8, rate * 0.6)) d -= 0.2;
        add(Math.max(0, d), 2);
      }
      if (currentStreamSrc) {
        var bh = bufferHealth();
        if (!na(bh)) add(bh > 8 ? 1 : bh > 4 ? 0.75 : bh > 2 ? 0.45 : 0.1, 2);
        var recentStalls = recent(state.stalls, 60000);
        var stallSecs = recentStalls.reduce(function (a, b) { return a + b.ms; }, 0) / 1000;
        var stallPenalty = recentStalls.length >= 3 || stallSecs > 5 ? 0.7 :
          recentStalls.length >= 2 || stallSecs > 2 ? 0.35 : recentStalls.length === 1 ? 0.1 : 0;
        add(1 - stallPenalty, 1.5);
      }
      var netErr = recent(state.netErrorsArr || [], 60000).length + state.streamErrors;
      add(Math.max(0, 1 - netErr * 0.3), 1.5);
      var raw = weight ? score / weight : 0.6;
      state.smoothed = state.smoothed === null ? raw : state.smoothed * 0.75 + raw * 0.25;
      var candidate = state.smoothed >= 0.82 ? 0 : state.smoothed >= 0.62 ? 1 : state.smoothed >= 0.38 ? 2 : 3;
      /* Improvements apply at once; a worse state must persist for ~2 s so a
         single stall or one slow sample cannot flip the indicator. */
      if (candidate <= state.statusIdx) {
        state.statusIdx = candidate; state.pending = candidate; state.confirm = 0;
      } else if (candidate === state.pending) {
        state.confirm = (state.confirm || 0) + 1;
        if (state.confirm >= 4) { state.statusIdx = candidate; state.confirm = 0; }
      } else {
        state.pending = candidate; state.confirm = 1;
      }
      return { idx: state.statusIdx, reason: 'scored' };
    }

    function paint() {
      if (panel.classList.contains('hidden')) return;
      var throughput = streamDownload();
      put('statThroughput', na(throughput) ? 'N/A' : throughput.toFixed(1) + ' Mbps · measured');
      put('statDownload', na(state.testDown) ? 'N/A' : state.testDown.toFixed(1) + ' Mbps · local test');
      put('statLatency', na(state.latency) ? 'N/A' : Math.round(state.latency) + ' ms · measured',
        na(state.latency) ? -1 : state.latency < 60 ? 0 : state.latency < 120 ? 1 : state.latency < 250 ? 2 : 3);
      var conn = connectionScore();
      var names = ['Excellent', 'Good', 'Fair', 'Poor'];
      put('statConnection', names[conn.idx] + ' · ' + connectionType(), conn.idx);
      var bh = bufferHealth();
      put('statBuffer', na(bh) ? 'N/A' : bh.toFixed(1) + ' s',
        na(bh) ? -1 : bh > 8 ? 0 : bh > 4 ? 1 : bh > 2 ? 2 : 3);
      var lvl = level();
      var h = v.videoHeight || 0;
      put('statResolution', h ? h + 'p (' + v.videoWidth + '×' + h + ')' : 'N/A');
      if (hls && hls.levels && hls.levels.length) {
        var hs = hls.levels.map(function (l) { return l.height; }).filter(function (x) { return !!x; });
        put('statQualities', hs.length ? hs.map(function (x) { return x + 'p'; }).join(' · ') : 'N/A');
      } else put('statQualities', 'N/A');
      put('statBitrate', lvl && lvl.bitrate ? (lvl.bitrate / 1000000).toFixed(2) + ' Mbps' : 'N/A');
      var pq = v.getVideoPlaybackQuality ? v.getVideoPlaybackQuality() : null;
      put('statDropped', pq ? String(pq.droppedVideoFrames) : 'N/A',
        pq ? (pq.droppedVideoFrames < 10 ? 0 : pq.droppedVideoFrames < 60 ? 1 : 3) : -1);
      var stalls = recent(state.stalls, 120000);
      var stallSecs = stalls.reduce(function (a, b) { return a + b.ms; }, 0) / 1000;
      put('statStalls', stalls.length + ' (' + stallSecs.toFixed(1) + ' s)',
        stalls.length === 0 ? 0 : stalls.length < 2 && stallSecs < 2 ? 1 : stalls.length < 4 ? 2 : 3);
      put('statSpeed', Number(v.playbackRate || 1).toFixed(2).replace(/\.00$/, '.0') + '×');
      put('statFps', na(state.fpsValue) ? 'N/A' : Math.round(state.fpsValue) + ' fps');
      var errors = recent(state.netErrorsArr || [], 120000).length + state.streamErrors;
      put('statErrors', errors ? String(errors) : '0', errors === 0 ? 0 : errors < 3 ? 1 : 3);
      var note = els.statNote;
      if (note) note.textContent = 'Download: local link test (not internet speed). Throughput/latency/FPS measured. Quality, type and status partly estimated · N/A when unavailable.';
    }
    function updateFps() {
      var now = performance.now();
      var pq = v.getVideoPlaybackQuality ? v.getVideoPlaybackQuality() : null;
      if (!pq) return;
      var frames = pq.totalVideoFrames;
      if (state.fpsTime && frames >= state.fpsFrames && v.paused === false) {
        var secs = (now - state.fpsTime) / 1000;
        if (secs > 0) state.fpsValue = (frames - state.fpsFrames) / secs;
      }
      state.fpsFrames = frames; state.fpsTime = now;
    }
    function start() {
      if (state.timer) return;
      state.netErrorsArr = []; state.streamErrors = 0; state.smoothed = null;
      state.statusIdx = 1; state.pending = 1; state.confirm = 0;
      state.fpsFrames = 0; state.fpsTime = 0; state.fpsValue = null;
      measureNetwork(); recordSample(); paint();
      state.timer = setInterval(function () { updateFps(); paint(); }, 500);
      state.netTimer = setInterval(function () { measureNetwork(); recordSample(); }, 15000);
    }
    function stop() {
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
      if (state.netTimer) { clearInterval(state.netTimer); state.netTimer = null; }
    }
    v.addEventListener('waiting', function () {
      state.waitStart = performance.now();
    });
    ['playing', 'canplay', 'seeked'].forEach(function (evt) {
      v.addEventListener(evt, function () {
        if (state.waitStart) {
          var ms = performance.now() - state.waitStart;
          if (ms > 150) state.stalls.push({ t: performance.now(), ms: ms });
          state.waitStart = 0;
        }
      });
    });
    window.addEventListener('online', function () { measureNetwork(); paint(); });
    window.addEventListener('offline', paint);
    btn.addEventListener('click', function () {
      var open = panel.classList.contains('hidden');
      toggleMenu('statsPanel');
      if (open) start(); else stop();
    });
    if (closeBtn) closeBtn.addEventListener('click', function () { closeMenus(); stop(); });
    window.__aetherStatsFrag = function (bytes, ms) {
      if (bytes > 0 && ms > 0) state.frags.push({ bytes: bytes, ms: ms, t: performance.now() });
    };
    window.__aetherStatsError = function () { state.streamErrors++; };
    window.__aetherStatsNetError = function () {
      if (!state.netErrorsArr) state.netErrorsArr = [];
      state.netErrorsArr.push({ t: performance.now() });
    };
    window.__aetherStatsStop = stop;
    if (window.__aetherStatsErrorHook) window.__aetherStatsErrorHook(window.__aetherStatsError);
  })();

  /* ---- Create clip panel ---- */
  var clipPanel = document.getElementById('clipPanel');
  var clipTrack = document.getElementById('clipTrack');
  var clipSelection = document.getElementById('clipSelection');
  var clipStartHandle = document.getElementById('clipHandleStart');
  var clipEndHandle = document.getElementById('clipHandleEnd');
  var clipStart = 0, clipEnd = 15, clipDuration = 0, clipWindowStart = 0, clipWindowEnd = 90;

  function fmtClip(sec) {
    sec = Math.max(0, Number(sec) || 0);
    var h = Math.floor(sec / 3600), mi = Math.floor((sec % 3600) / 60);
    var s = Math.floor(sec % 60), tenth = Math.floor((sec % 1) * 10);
    return (h ? h + ':' + ('0' + mi).slice(-2) : String(mi)) + ':' + ('0' + s).slice(-2) + '.' + tenth;
  }
  function clipWindow() { return Math.max(1, clipWindowEnd - clipWindowStart); }
  function renderClip() {
    if (!clipTrack) return;
    var span = clipWindow();
    var a = ((clipStart - clipWindowStart) / span) * 100, b = ((clipEnd - clipWindowStart) / span) * 100;
    clipSelection.style.left = a + '%';
    clipSelection.style.width = (b - a) + '%';
    clipStartHandle.style.left = a + '%';
    clipEndHandle.style.left = b + '%';
    document.getElementById('clipStartTime').textContent = fmtClip(clipWindowStart);
    document.getElementById('clipEndTime').textContent = fmtClip(clipWindowEnd);
    document.getElementById('clipRange').textContent = fmtClip(clipStart) + ' - ' + fmtClip(clipEnd) + ' · ' + (clipEnd - clipStart).toFixed(1) + 's';
  }
  function clipTimeAt(e) {
    if (!clipTrack) return 0;
    var r = clipTrack.getBoundingClientRect();
    return r.width ? clipWindowStart + Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * clipWindow() : clipWindowStart;
  }
  function initClip() {
    clipDuration = v.duration || 0;
    if (!clipDuration || !isFinite(clipDuration)) clipDuration = 60;
    var center = Math.max(0, Math.min(v.currentTime || 0, clipDuration));
    clipWindowStart = Math.max(0, center - 45);
    clipWindowEnd = Math.min(clipDuration, clipWindowStart + 90);
    clipWindowStart = Math.max(0, clipWindowEnd - 90);
    clipStart = Math.max(clipWindowStart, center - 7.5);
    clipEnd = Math.min(clipWindowEnd, clipStart + 15);
    if (clipEnd - clipStart < 5) { clipEnd = Math.min(clipWindowEnd, clipStart + 5); clipStart = Math.max(clipWindowStart, clipEnd - 5); }
    renderClip();
  }
  function toggleClip() {
    if (!clipPanel) return;
    var open = clipPanel.classList.contains('hidden');
    closeMenus();
    clearTimeout(hideTimer);
    if (controls) controls.classList.remove('opacity-0');
    if (open) {
      initClip();
      clipPanel.classList.remove('hidden');
      document.getElementById('clipStatus').textContent = '';
      menuOpen = true;
    }
  }
  function bindClipHandle(handle, which) {
    if (!handle) return;
    handle.addEventListener('pointerdown', function (e) {
      e.preventDefault(); e.stopPropagation();
      if (handle.setPointerCapture) handle.setPointerCapture(e.pointerId);
      handle.onpointermove = function (ev) {
        if (!(ev.buttons & 1)) return;
        var t = clipTimeAt(ev);
        if (which === 'start') clipStart = Math.max(Math.max(clipWindowStart, clipEnd - 30), Math.min(t, clipEnd - 5));
        else clipEnd = Math.min(Math.min(clipWindowEnd, clipStart + 30), Math.max(t, clipStart + 5));
        renderClip();
      };
    });
    handle.addEventListener('pointerup', function () { handle.onpointermove = null; });
  }
  bindClipHandle(clipStartHandle, 'start');
  bindClipHandle(clipEndHandle, 'end');
  var clipBtn = document.getElementById('clipBtn');
  if (clipBtn) clipBtn.addEventListener('click', toggleClip);
  var clipCloseBtn = document.getElementById('clipCloseBtn');
  if (clipCloseBtn) clipCloseBtn.addEventListener('click', function () { closeMenus(); });
  var clipCreateBtn = document.getElementById('clipCreateBtn');
  if (clipCreateBtn) clipCreateBtn.addEventListener('click', async function () {
    var status = document.getElementById('clipStatus');
    if (!currentStreamSrc) { status.textContent = 'No stream is loaded.'; return; }
    var subUrl = '';
    if (document.getElementById('clipSubs').checked && selectedTrack !== 'off') {
      var track = subtitleList().filter(function (t) { return t.key === selectedTrack; })[0];
      var sub = track && track.kind === 'external' ? externalSubs[track.index] : null;
      if (sub && sub.rawUrl) subUrl = sub.rawUrl;
    }
    status.textContent = 'Creating clip…';
    clipCreateBtn.disabled = true;
    var title = ((playerTitle && playerTitle.textContent) || 'clip').trim();
    var q = new URLSearchParams({
      url: currentStreamSrc,
      start: clipStart.toFixed(3),
      duration: (clipEnd - clipStart).toFixed(3),
      title: title
    });
    if (subUrl) q.set('subs', subUrl);
    var suggested = (title.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 40) || 'clip') + '-clip.mp4';
    var pickerPromise = null, pickerCancelled = false;
    if (window.showSaveFilePicker) {
      pickerPromise = window.showSaveFilePicker({
        suggestedName: suggested,
        types: [{ description: 'MP4 video', accept: { 'video/mp4': ['.mp4'] } }]
      }).catch(function (err) { pickerCancelled = true; return null; });
    }
    try {
      var results = await Promise.all([
        fetch('/api/clip?' + q.toString()).then(function (r) { return r.json(); }),
        pickerPromise || Promise.resolve(null)
      ]);
      var d = results[0], handle = results[1];
      clipCreateBtn.disabled = false;
      if (!d.success) { status.textContent = 'Could not create clip: ' + (d.error || 'unknown error'); return; }
      if (handle) {
        status.textContent = 'Saving clip…';
        var blob = await (await fetch(d.url)).blob();
        var writable = await handle.createWritable();
        await writable.write(blob);
        await writable.close();
        status.textContent = 'Clip saved to your chosen location';
        return;
      }
      if (pickerCancelled) { status.textContent = 'Save cancelled'; return; }
      status.textContent = 'Clip ready';
      var link = document.createElement('a');
      link.href = d.url;
      link.download = (d.url || '').split('/').pop() || suggested;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      clipCreateBtn.disabled = false;
      status.textContent = 'Could not create clip: ' + err.message;
    }
  });

  v.addEventListener('timeupdate', sync);
  v.addEventListener('loadedmetadata', sync);
  v.addEventListener('play', sync);
  v.addEventListener('pause', sync);
  v.addEventListener('ended', function () {
    setStreamStatus('Playback finished.');
    sync();
    if (currentTitle && episodeData) scheduleUpNext();
  });
  v.addEventListener('waiting', function () { setStreamStatus('Buffering…', true); });
  v.addEventListener('playing', function () { setStreamStatus('Now playing'); });
  v.addEventListener('enterpictureinpicture', function () { icon(pipBtn, 'picture_in_picture'); });
  v.addEventListener('leavepictureinpicture', function () {
    icon(pipBtn, 'picture_in_picture_alt');
    if (streamReady) setStreamStatus('Now playing');
  });
  if (playBtn) playBtn.addEventListener('click', function () { v.paused ? v.play().catch(function () {}) : v.pause(); });
  if (bigPlay) bigPlay.addEventListener('click', function () { v.play().catch(function () {}); });
  if (chassis) chassis.addEventListener('click', function (e) {
    if (!currentStreamSrc) return;
    if (e.target.closest('button, input, select, a, #playerControls, #subtitleMenu, #qualityMenu, #settingsMenu, #statsPanel, #bigPlayBtn')) return;
    if (v.paused) v.play().catch(function () {});
    else v.pause();
  });
  if (seek) seek.addEventListener('input', function () { if (v.duration) v.currentTime = (Number(seek.value) / 1000) * v.duration; });
  if (muteBtn) muteBtn.addEventListener('click', function () { v.muted = !v.muted; icon(muteBtn, v.muted ? 'volume_off' : 'volume_up'); });
  if (volume) volume.addEventListener('input', function () { v.volume = Number(volume.value) / 100; v.muted = false; icon(muteBtn, 'volume_up'); });
  if (fsBtn) fsBtn.addEventListener('click', function () {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (chassis && chassis.requestFullscreen) chassis.requestFullscreen().catch(function () {});
  });
  [document.getElementById('theaterBtn'), document.getElementById('theaterBtnTop')].forEach(function (btn) {
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (!chassis) return;
      var on = chassis.classList.toggle('theater');
      document.body.classList.toggle('theater-open', on);
    });
  });

  if (ccBtn) ccBtn.addEventListener('click', function () { renderSubtitleMenu(); toggleMenu('subtitleMenu'); });
  if (qualityBtn) qualityBtn.addEventListener('click', function () { renderQualityMenu(); toggleMenu('qualityMenu'); });
  if (settingsBtn) settingsBtn.addEventListener('click', function () { settingsView = 'main'; renderSettingsMenu(); toggleMenu('settingsMenu'); });
  if (pipBtn) pipBtn.addEventListener('click', function () {
    if (!document.pictureInPictureEnabled || !v.requestPictureInPicture) {
      setStreamStatus('Picture-in-picture is not available in this browser.');
      return;
    }
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(function () {});
    } else if (!v.videoWidth) {
      setStreamStatus('Start a video before using picture-in-picture.');
    } else {
      v.requestPictureInPicture().then(function () { setStreamStatus('Picture-in-picture on'); })
        .catch(function () { setStreamStatus('Picture-in-picture could not start.'); });
    }
  });
  if (castBtn) castBtn.addEventListener('click', function () {
    if (!castReady || !window.cast || !window.cast.framework) {
      setStreamStatus('Casting is not available in this browser.');
      return;
    }
    if (!currentStreamSrc) { setStreamStatus('Start a stream before casting.'); return; }
    var ctx = window.cast.framework.CastContext.getInstance();
    var session = ctx.getCurrentSession();
    function load(s) {
      try {
        var media = new window.chrome.cast.media.MediaInfo(currentStreamSrc, 'application/x-mpegURL');
        media.metadata = new window.chrome.cast.media.GenericMediaMetadata();
        media.metadata.title = (currentTitle && (currentTitle.alias || currentTitle.title)) || 'Now playing';
        var request = new window.chrome.cast.media.LoadRequest(media);
        s.loadMedia(request).then(function () {
          icon(castBtn, 'cast_connected');
          setStreamStatus('Casting to ' + s.getDevice().friendlyName);
        }).catch(function () { setStreamStatus('Could not start casting.'); });
      } catch (e) { setStreamStatus('Could not start casting.'); }
    }
    if (session) load(session);
    else {
      var timeout = new Promise(function (_, reject) {
        setTimeout(function () { reject(new Error('no device')); }, 8000);
      });
      Promise.race([ctx.requestSession(), timeout]).then(load)
        .catch(function () { setStreamStatus('No cast device found on this network.'); });
    }
  });
  if (fileInput) fileInput.addEventListener('change', function () {
    var f = fileInput.files && fileInput.files[0];
    if (!f) return;
    var reader = new FileReader();
    reader.onload = function () {
      var text = String(reader.result || '').replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
      if (!/^WEBVTT/i.test(text)) {
        text = 'WEBVTT\n\n' + text.replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, '$1.$2');
      }
      if (localSubUrl) { try { URL.revokeObjectURL(localSubUrl); } catch (e) {} }
      localSubUrl = URL.createObjectURL(new Blob([text], { type: 'text/vtt' }));
      externalSubs.unshift({ label: f.name.replace(/\.(vtt|srt)$/i, ''), lang: '', url: localSubUrl });
      addExternalTracks();
      applySubtitle('ext:0');
      setStreamStatus('Subtitle loaded: ' + f.name);
    };
    reader.readAsText(f);
    fileInput.value = '';
  });

  document.addEventListener('click', function (e) {
    if (e.target.closest('#ccBtn')) { return; }
    if (e.target.closest('#qualityBtn')) { return; }
    if (e.target.closest('#settingsBtn')) { return; }
    if (e.target.closest('#clipBtn')) { return; }
    if (e.target.closest('#statsBtn')) { return; }
    if (e.target.closest('#statsPanel')) { return; }
    if (e.target.closest('#clipPanel')) { return; }
    var setItem = e.target.closest('#settingsMenu [data-settings]');
    if (setItem) {
      var act = setItem.getAttribute('data-settings');
      var val = setItem.getAttribute('data-value');
      if (act === 'back') { settingsView = 'main'; renderSettingsMenu(); return; }
      if (act === 'quality') { renderQualityMenu(); toggleMenu('qualityMenu'); return; }
      if (act === 'server') { retryStream(); closeMenus(); return; }
      if (act === 'subtitles') { renderSubtitleMenu(); toggleMenu('subtitleMenu'); return; }
      if (act === 'toggle-subs') {
        if (selectedSubKeys().length) applySubtitle('off');
        else {
          var list = subtitleList();
          if (list.length) {
            selectedTrack = list[0].key;
            secondaryTrack = (dualSubs && list[1]) ? list[1].key : 'off';
            activateSubtitleTracks();
          } else { renderSubtitleMenu(); toggleMenu('subtitleMenu'); setStreamStatus('No subtitles found — load a subtitle file.'); }
        }
        return;
      }
      if (act === 'playback' || act === 'subtitle' || act === 'watchparty') {
        settingsView = act; renderSettingsMenu(); return;
      }
      if (act === 'speed') {
        v.playbackRate = Number(val);
        settingsView = 'playback'; renderSettingsMenu(); return;
      }
      if (act === 'cue-size') { cuePrefs.size = Number(val); applyCueStyle(); saveCuePrefs(); settingsView = 'subtitle'; renderSettingsMenu(); return; }
      if (act === 'cue-bg') { cuePrefs.bg = val; applyCueStyle(); saveCuePrefs(); settingsView = 'subtitle'; renderSettingsMenu(); return; }
      if (act === 'cue-offset') { cuePrefs.offset = Number(val); applyCueStyle(); saveCuePrefs(); settingsView = 'subtitle'; renderSettingsMenu(); return; }
      return;
    }
    var dualToggle = e.target.closest('#subtitleMenu [data-dual-toggle]');
    if (dualToggle) {
      dualSubs = !dualSubs;
      if (!dualSubs) secondaryTrack = 'off';
      renderSubtitleMenu();
      if (dualSubs) setStreamStatus('Dual Subs on — pick two subtitle tracks.');
      else activateSubtitleTracks();
      return;
    }
    var subItem = e.target.closest('#subtitleMenu [data-track]');
    if (subItem) {
      var subKey = subItem.getAttribute('data-track');
      if (dualSubs && subKey !== 'upload') {
        selectSubtitle(subKey);
      } else {
        applySubtitle(subKey);
        closeMenus();
      }
      return;
    }
    var qualityItem = e.target.closest('#qualityMenu [data-level]');
    if (qualityItem) {
      var level = Number(qualityItem.getAttribute('data-level'));
      manualQuality = level >= 0;
      if (hls) { try { hls.currentLevel = level; } catch (err) {} }
      updateQualityLabel();
      renderQualityMenu();
      refreshSettings();
      closeMenus();
      return;
    }
    if (!e.target.closest('#subtitleMenu') && !e.target.closest('#qualityMenu') && !e.target.closest('#settingsMenu') && !e.target.closest('#statsPanel')) closeMenus();
  });

  document.addEventListener('keydown', function (e) {
    if (document.body.classList.contains('theater-open') && e.key === 'Escape') {
      if (chassis) chassis.classList.remove('theater');
      document.body.classList.remove('theater-open');
      return;
    }
    var tag = ((e.target && e.target.tagName) || '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (e.key === ' ') { e.preventDefault(); v.paused ? v.play().catch(function () {}) : v.pause(); }
    else if (e.key === 'ArrowRight') v.currentTime = Math.min(v.duration || 0, v.currentTime + 10);
    else if (e.key === 'ArrowLeft') v.currentTime = Math.max(0, v.currentTime - 10);
    else if (e.key.toLowerCase() === 'm') { v.muted = !v.muted; icon(muteBtn, v.muted ? 'volume_off' : 'volume_up'); }
  });
  if (chassis && controls) chassis.addEventListener('mousemove', function () {
    controls.classList.remove('opacity-0');
    clearTimeout(hideTimer);
    if (!v.paused && !menuOpen) hideTimer = setTimeout(function () { controls.classList.add('opacity-0'); }, 2500);
  });
  renderSubtitleMenu();
  renderQualityMenu();
  sync();
})();

document.addEventListener('click', function (e) {
  var epBtn = e.target.closest('.episode-item');
  if (epBtn) {
    var s = epBtn.getAttribute('data-s');
    var ep = epBtn.getAttribute('data-e');
    if (currentTitle) playTitle(currentTitle, s, ep);
    else highlightEpisode(s, ep);
    return;
  }
  var genreBtn = e.target.closest('.genre-chip');
  if (genreBtn) {
    location.href = 'genre.html?genre=' + encodeURIComponent(genreBtn.getAttribute('data-genre'));
    return;
  }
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
    if (key.indexOf('bm:') === 0) {
      var bm = getBookmarks().filter(function (x) { return x.id === key.slice(3); })[0];
      if (bm && bm.data) selectTitle(bm.data, bm.ep && bm.ep.s, bm.ep && bm.ep.e);
    } else if (key.indexOf('live:') === 0) {
      var name = decodeURIComponent(key.slice(5));
      var found = liveResults.filter(function (x) { return x.title === name; })[0];
      if (found) selectTitle(found);
    } else {
      selectTitle(ALL[Number(key)]);
    }
  }
});

function runHeaderSearch() {
  if (!input || !headerInput) return;
  hideDropdowns();
  input.value = headerInput.value;
  clearTimeout(searchTimer);
  runSearch();
  var consoleEl = document.getElementById('imdbSearch');
  if (consoleEl && consoleEl.scrollIntoView) consoleEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
if (headerInput) {
  headerInput.addEventListener('focus', function () { activeSearchInput = 'header'; });
  headerInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!dropdownItems.length) return;
      e.preventDefault();
      var dir = e.key === 'ArrowDown' ? 1 : -1;
      dropdownIndex = (dropdownIndex + dir + dropdownItems.length) % dropdownItems.length;
      paintDropdown();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (dropdownIndex >= 0 && dropdownItems[dropdownIndex]) {
        var t = dropdownItems[dropdownIndex];
        hideDropdowns();
        selectTitle(t);
      } else {
        hideDropdowns();
        runHeaderSearch();
        headerInput.blur();
      }
    } else if (e.key === 'Escape') {
      hideDropdowns();
    }
  });
  headerInput.addEventListener('input', function () {
    if (input) { input.value = headerInput.value; input.dispatchEvent(new Event('input', { bubbles: true })); }
    activeSearchInput = 'header';
    syncSearchClearButtons();
    if ((headerInput.value || '').trim()) showDropdownLoading();
    else hideDropdowns();
  });
}
if (headerSearchBtn) headerSearchBtn.addEventListener('click', runHeaderSearch);
if (headerClearBtn) headerClearBtn.addEventListener('click', function () { clearSearchFrom('header'); });
if (mobileClearBtn) mobileClearBtn.addEventListener('click', function () { clearSearchFrom('mobile'); });
if (mobileInput) {
  mobileInput.addEventListener('focus', function () { activeSearchInput = 'mobile'; });
  mobileInput.addEventListener('input', function () {
    activeSearchInput = 'mobile';
    syncSearchClearButtons();
    if ((mobileInput.value || '').trim()) showDropdownLoading();
    else hideDropdowns();
  });
  mobileInput.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!dropdownItems.length) return;
      e.preventDefault();
      var dir = e.key === 'ArrowDown' ? 1 : -1;
      dropdownIndex = (dropdownIndex + dir + dropdownItems.length) % dropdownItems.length;
      paintDropdown();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (dropdownIndex >= 0 && dropdownItems[dropdownIndex]) {
        var t = dropdownItems[dropdownIndex];
        hideDropdowns();
        closeMobileNav();
        selectTitle(t);
        mobileInput.blur();
      } else {
        hideDropdowns();
        closeMobileNav();
        if (headerSearchBtn) headerSearchBtn.click();
        mobileInput.blur();
      }
    } else if (e.key === 'Escape') {
      hideDropdowns();
    }
  });
}
document.addEventListener('click', function (e) {
  var row = e.target.closest('[data-dd]');
  if (row) {
    var item = dropdownItems[Number(row.getAttribute('data-dd'))];
    if (item) {
      var fromMobile = activeSearchInput === 'mobile';
      hideDropdowns();
      if (fromMobile) closeMobileNav();
      selectTitle(item);
    }
    return;
  }
  if (!e.target.closest('#headerSearchDropdown') && !e.target.closest('#mobileSearchDropdown') &&
      !e.target.closest('#headerSearchInput') && !e.target.closest('#mobileSearchInput')) {
    hideDropdowns();
  }
});
syncSearchClearButtons();

if (input) {
  input.addEventListener('focus', function () { activeSearchInput = 'panel'; hideDropdowns(); });
  input.addEventListener('input', function () {
    if (document.activeElement === input) { activeSearchInput = 'panel'; hideDropdowns(); }
    if (headerInput) headerInput.value = input.value;
    if (mobileInput) mobileInput.value = input.value;
    syncSearchClearButtons();
    clearTimeout(searchTimer); searchTimer = setTimeout(runSearch, 120);
  });
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); clearTimeout(searchTimer); runSearch(); input.blur(); }
    else if (e.key === 'Escape') { input.value = ''; hideDropdowns(); syncSearchClearButtons(); runSearch(); }
  });
}
if (searchBtn) searchBtn.addEventListener('click', function () {
  clearTimeout(searchTimer);
  runSearch();
  if (input) input.focus();
});
if (clearBtn) clearBtn.addEventListener('click', function () { input.value = ''; hideDropdowns(); syncSearchClearButtons(); runSearch(); input.focus(); });

if (statusEl) statusEl.textContent = defaultStatus();
if (PAGE === 'genre') movieGenre = new URLSearchParams(location.search).get('genre') || 'All';
if (PAGE === 'home' || PAGE === 'genre') renderGenreChips();
renderGrids();
renderBookmarkButton();

fetch('/api/health')
  .then(function (r) { return r.ok ? r.json() : null; })
  .then(function (d) {
    if (d && d.source === 'imdbinfo') {
      apiLive = true;
      if (statusEl) statusEl.textContent = defaultStatus();
    }
  })
  .catch(function () { /* opened as a local file — embedded catalog remains available */ });
