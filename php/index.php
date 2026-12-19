<?php
/**
 * OMNIX STREAMZ - PHP backend (port of server.py).
 *
 * Serves the React build (dist/) plus the IMDb search API and the live
 * stream resolver, so the whole app can run on plain PHP hosting such as
 * InfinityFree (no Python, no long-running process required).
 *
 * Local dev:
 *   APP_ROOT=/path/to/streaming-website php -S 127.0.0.1:8765 php/index.php
 *
 * Production (InfinityFree / Apache):
 *   Upload the contents of dist/ to htdocs, then this file as htdocs/index.php,
 *   plus streams.json, anime.json, ... and the .htaccess that ships with it.
 */

declare(strict_types=1);

// Never leak PHP warnings into JSON/HTML responses.
ini_set('display_errors', '0');
error_reporting(E_ALL);

define('APP_ROOT', getenv('APP_ROOT') ?: __DIR__);

define('STREAM_HOST', base64_decode('ZnJhbWV4dHY='));
define('STREAM_BASE', 'https://api.' . STREAM_HOST . '.cc');

define('CACHE_SECONDS', 600);
define('WATCH_SECONDS', 300);
define('EPISODE_SECONDS', 3600);
define('SUB_SECONDS', 1800);

$GLOBALS['STATIC_DIR'] = is_file(APP_ROOT . '/dist/index.html') ? APP_ROOT . '/dist' : APP_ROOT;
define('CLIPS_DIR', APP_ROOT . '/clips');

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

function param(string $key, string $default = ''): string
{
    $value = $_GET[$key] ?? $default;
    return is_string($value) ? trim($value) : $default;
}

function send_json(mixed $obj, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($obj, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
}

/**
 * Minimal HTTP GET helper (curl when available, streams otherwise).
 */
function http_get(string $url, array $headers = [], int $timeout = 30): string
{
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS => 5,
            CURLOPT_TIMEOUT => $timeout,
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_USERAGENT => 'Mozilla/5.0',
            CURLOPT_ENCODING => '',
        ]);
        $body = curl_exec($ch);
        $error = curl_error($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        if ($body === false) {
            throw new RuntimeException($error ?: 'request failed');
        }
        if ($code >= 400) {
            throw new RuntimeException('HTTP ' . $code);
        }
        return (string) $body;
    }

    $header = implode("\r\n", array_merge($headers, ['User-Agent: Mozilla/5.0']));
    $context = stream_context_create([
        'http' => ['header' => $header, 'timeout' => $timeout, 'ignore_errors' => false],
        'ssl' => ['verify_peer' => true, 'verify_peer_name' => true],
    ]);
    $body = @file_get_contents($url, false, $context);
    if ($body === false) {
        throw new RuntimeException('request failed');
    }
    return $body;
}

function stream_headers(): array
{
    return [
        'User-Agent: Mozilla/5.0',
        'Origin: https://' . STREAM_HOST . '.cc',
        'Referer: https://' . STREAM_HOST . '.cc/',
    ];
}

function frame_get(string $path, array $params = []): array
{
    $url = STREAM_BASE . $path;
    if ($params) {
        $url .= '?' . http_build_query($params);
    }
    $data = json_decode(http_get($url, stream_headers(), 30), true);
    return is_array($data) ? $data : [];
}

function norm(mixed $value): string
{
    $text = (string) ($value ?? '');
    if (class_exists('Normalizer')) {
        $normalized = Normalizer::normalize($text, Normalizer::FORM_KD);
        if ($normalized !== false) {
            $text = $normalized;
        }
    }
    $converted = @iconv('UTF-8', 'ASCII//TRANSLIT//IGNORE', $text);
    if ($converted !== false) {
        $text = $converted;
    }
    $text = strtolower($text);
    return trim((string) preg_replace('/[^a-z0-9]+/', ' ', $text));
}

// ---------------------------------------------------------------------------
// File based cache (PHP has no shared memory between requests)
// ---------------------------------------------------------------------------

function cache_dir(): string
{
    static $dir = null;
    if ($dir !== null) {
        return $dir;
    }
    $candidate = APP_ROOT . '/cache';
    if (!is_dir($candidate)) {
        @mkdir($candidate, 0775, true);
    }
    if (!is_writable($candidate)) {
        $candidate = sys_get_temp_dir() . '/omnix-cache';
        @mkdir($candidate, 0775, true);
    }
    return $dir = $candidate;
}

function cache_path(string $bucket, string $key, string $ext = 'json'): string
{
    return cache_dir() . '/' . md5($bucket . '|' . $key) . '.' . $ext;
}

/** @return array{t:int,v:mixed}|null */
function cache_get(string $bucket, string $key): ?array
{
    $file = cache_path($bucket, $key);
    if (!is_file($file)) {
        return null;
    }
    $row = json_decode((string) @file_get_contents($file), true);
    return is_array($row) && array_key_exists('v', $row) ? $row : null;
}

function cache_set(string $bucket, string $key, mixed $value): void
{
    @file_put_contents(
        cache_path($bucket, $key),
        json_encode(['t' => time(), 'v' => $value], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        LOCK_EX
    );
}

function cached(string $bucket, string $key, int $ttl): mixed
{
    $row = cache_get($bucket, $key);
    if ($row !== null && time() - (int) $row['t'] < $ttl) {
        return $row['v'];
    }
    return null;
}

// ---------------------------------------------------------------------------
// IMDb search (find page scrape, suggestion API fallback)
// ---------------------------------------------------------------------------

function imdb_find_search(string $q): array
{
    $url = 'https://www.imdb.com/find/?q=' . rawurlencode($q) . '&s=tt';
    $html = http_get($url, ['Accept: text/html'], 20);
    if (!class_exists('DOMDocument')) {
        throw new RuntimeException('DOM extension missing');
    }
    $doc = new DOMDocument();
    @$doc->loadHTML('<?xml encoding="UTF-8">' . $html);
    $xp = new DOMXPath($doc);
    $items = [];
    foreach ($xp->query('//a[starts-with(@href, "/title/tt")]') as $a) {
        if (!$a instanceof DOMElement) {
            continue;
        }
        if (!preg_match('#/title/(tt\d+)#', $a->getAttribute('href'), $m)) {
            continue;
        }
        $id = $m[1];
        $title = trim((string) preg_replace('/\s+/', ' ', $a->textContent));
        $title = trim((string) preg_replace('/\s*\(\d{4}\)\s*$/', '', $title));
        if ($title === '' || isset($items[$id])) {
            continue;
        }
        $li = $a->parentNode;
        while ($li && $li->nodeName !== 'li') {
            $li = $li->parentNode;
        }
        $context = $li ? (string) preg_replace('/\s+/', ' ', $li->textContent) : '';
        $year = null;
        if (preg_match('/\b(19|20)\d{2}\b/', $context, $ym)) {
            $year = (int) $ym[0];
        }
        $isTv = (bool) preg_match('/\b(TV|series|episode)\b/i', $context);
        $poster = '';
        if ($li instanceof DOMElement) {
            $imgs = $xp->query('.//img', $li);
            if ($imgs && $imgs->length) {
                $poster = $imgs->item(0)->getAttribute('src');
            }
        }
        $items[$id] = [
            'title' => $title,
            'year' => $year,
            'rating' => null,
            'poster' => $poster,
            'id' => $id,
            'type' => $isTv ? 'tv' : 'movie',
            'url' => 'https://www.imdb.com/title/' . $id . '/',
            'live' => true,
        ];
    }
    return array_values($items);
}

function suggestion_search(string $q): array
{
    $letter = strtolower(substr(trim($q), 0, 1)) ?: 'a';
    $url = 'https://v3.sg.media-imdb.com/suggestion/' . rawurlencode($letter) . '/' . rawurlencode(trim($q)) . '.json';
    $data = json_decode(http_get($url, ['Accept: application/json'], 20), true);
    $items = [];
    foreach (($data['d'] ?? []) as $row) {
        $id = (string) ($row['id'] ?? '');
        if (!str_starts_with($id, 'tt')) {
            continue;
        }
        $qtype = strtolower((string) ($row['q'] ?? ''));
        $items[] = [
            'title' => (string) ($row['l'] ?? ''),
            'year' => $row['y'] ?? null,
            'rating' => null,
            'poster' => (string) ($row['i']['imageUrl'] ?? ''),
            'id' => $id,
            'type' => (str_contains($qtype, 'tv') || str_contains($qtype, 'series')) ? 'tv' : 'movie',
            'url' => 'https://www.imdb.com/title/' . $id . '/',
            'live' => true,
        ];
    }
    return $items;
}

// ---------------------------------------------------------------------------
// Stream resolver
// ---------------------------------------------------------------------------

$GLOBALS['VERIFIED'] = load_verified_streams();

/** @return array{0:array<string,array>,1:array<string,array>} */
function load_verified_streams(): array
{
    $byId = [];
    $byName = [];
    $file = APP_ROOT . '/streams.json';
    if (!is_file($file)) {
        return [$byId, $byName];
    }
    $data = json_decode((string) @file_get_contents($file), true);
    foreach (($data['titles'] ?? []) ?: [] as $row) {
        $url = $row['stream']['url'] ?? '';
        if (!$url) {
            continue;
        }
        $entry = [
            'url' => $url,
            'title' => $row['title'] ?? null,
            'type' => $row['type'] ?? null,
            'year' => $row['year'] ?? null,
            'server' => $row['stream']['server'] ?? 'Saved stream',
        ];
        foreach ([$row['tmdbId'] ?? null, $row['imdbId'] ?? null] as $key) {
            if ($key) {
                $byId[(string) $key] = $entry;
            }
        }
        $name = norm($row['title'] ?? '');
        if ($name !== '') {
            $byName[$name . '|' . (string) ($row['year'] ?? '')] ??= $entry;
            $byName[$name . '|'] ??= $entry;
        }
    }
    return [$byId, $byName];
}

function match_score(array $candidate, string $title, mixed $year): int
{
    $candidateTitle = norm($candidate['title'] ?? '');
    $wanted = norm($title);
    if ($wanted === '' || $candidateTitle === '') {
        return 0;
    }
    if ($candidateTitle === $wanted) {
        $score = 100;
    } elseif (str_starts_with($candidateTitle, $wanted) || str_starts_with($wanted, $candidateTitle)) {
        $score = 75;
    } elseif (str_contains($wanted, $candidateTitle) || str_contains($candidateTitle, $wanted)) {
        $score = 55;
    } else {
        $wantedWords = array_unique(explode(' ', $wanted));
        $candidateWords = array_unique(explode(' ', $candidateTitle));
        $score = (int) (45 * count(array_intersect($wantedWords, $candidateWords)) / max(1, count($wantedWords)));
    }
    if ($score >= 50 && $year && !empty($candidate['year'])) {
        if (substr((string) $candidate['year'], 0, 4) === substr((string) $year, 0, 4)) {
            $score += 12;
        }
    }
    return $score;
}

function anime_catalog(): array
{
    $cachedItems = cached('anime', 'catalog', 6 * 3600);
    if (is_array($cachedItems)) {
        return $cachedItems;
    }
    $items = [];
    try {
        $home = frame_get('/api/home');
        $rails = $home['rails'] ?? [];
        foreach (['popular_anime', 'airing_anime'] as $key) {
            foreach (($rails[$key]['results'] ?? []) ?: [] as $row) {
                $items[] = [
                    'id' => $row['id'] ?? null,
                    'title' => $row['title'] ?? null,
                    'year' => $row['year'] ?? null,
                    'type' => 'anime',
                ];
            }
        }
    } catch (Throwable) {
        // keep empty catalog
    }
    $seen = [];
    $unique = [];
    foreach ($items as $item) {
        $key = $item['type'] . '|' . (string) $item['id'];
        if (!isset($seen[$key])) {
            $seen[$key] = true;
            $unique[] = $item;
        }
    }
    cache_set('anime', 'catalog', $unique);
    return $unique;
}

function find_candidates(string $title, string $kind, mixed $year): array
{
    $pool = [];
    if ($kind === 'anime') {
        $pool = array_merge($pool, anime_catalog());
    }
    $queryTypes = in_array($kind, ['movie', 'tv'], true) ? [$kind] : ['movie', 'tv'];
    foreach ($queryTypes as $queryType) {
        try {
            $data = frame_get('/api/search', ['q' => $title, 'type' => $queryType, 'page' => 1, 'per_page' => 20]);
        } catch (Throwable) {
            continue;
        }
        foreach (($data['results'] ?? []) ?: [] as $row) {
            $rowType = strtolower((string) ($row['type'] ?? $queryType));
            $pool[] = [
                'id' => $row['id'] ?? null,
                'title' => $row['title'] ?? null,
                'year' => $row['year'] ?? null,
                'type' => ($kind === 'anime' && $rowType === 'anime') ? 'anime' : (in_array($rowType, ['tv', 'tvseries'], true) ? 'tv' : 'movie'),
            ];
        }
    }
    $scored = [];
    $seen = [];
    foreach ($pool as $row) {
        if (empty($row['id'])) {
            continue;
        }
        $key = $row['type'] . '|' . (string) $row['id'];
        if (isset($seen[$key])) {
            continue;
        }
        $seen[$key] = true;
        $score = match_score($row, $title, $year);
        if ($score >= 40) {
            $row['score'] = $score;
            $scored[] = $row;
        }
    }
    usort($scored, static fn(array $a, array $b): int => $b['score'] <=> $a['score']);
    return array_slice($scored, 0, 6);
}

function pick_subtitles(array $rows): array
{
    $rank = static function (array $s): array {
        $lang = strtolower((string) ($s['lang'] ?? $s['language'] ?? ''));
        $name = strtolower((string) ($s['label'] ?? $s['language'] ?? ''));
        $english = in_array($lang, ['en', 'eng', 'english'], true) || str_contains($name, 'english');
        return [$english ? 0 : 1, $name];
    };
    usort($rows, static fn(array $a, array $b): int => $rank($a) <=> $rank($b));
    $picked = [];
    $seen = [];
    foreach ($rows as $s) {
        $label = trim((string) ($s['label'] ?? $s['language'] ?? $s['lang'] ?? '')) ?: 'Unknown';
        $key = strtolower((string) preg_replace('/\s*\(\d+\)\s*$/', '', $label));
        if (isset($seen[$key]) || empty($s['url'])) {
            continue;
        }
        $seen[$key] = true;
        $picked[] = [
            'url' => $s['url'],
            'label' => $label,
            'lang' => $s['lang'] ?? $s['language'] ?? '',
        ];
        if (count($picked) >= 24) {
            break;
        }
    }
    return $picked;
}

function try_stream(array $params, string $label): array
{
    try {
        $data = frame_get('/api/stream', $params);
    } catch (Throwable $exc) {
        return [null, substr($exc->getMessage(), 0, 120)];
    }
    $sources = [];
    foreach (($data['sources'] ?? []) ?: [] as $s) {
        if (!empty($s['url'])) {
            $sources[] = $s['url'];
        }
    }
    if (!empty($data['success']) && $sources) {
        $direct = array_values(array_filter($sources, static fn(string $u): bool => str_contains($u, '.m3u8')));
        $main = ($direct ?: $sources)[0];
        $result = [
            'success' => true,
            'url' => $main,
            'alternates' => array_slice(array_values(array_filter($sources, static fn(string $u): bool => $u !== $main)), 0, 4),
            'provider' => $data['provider'] ?? null,
            'matchedTitle' => $label,
            'matchedType' => $params['type'] ?? null,
            'subtitles' => pick_subtitles($data['subtitles'] ?? []),
            'source' => 'stream',
        ];
        return [$result, null];
    }
    return [null, (string) ($data['error'] ?? $data['code'] ?? 'no sources')];
}

function verified_fallback(?string $tmdbId, ?string $imdbId, string $title, mixed $year): ?array
{
    [$byId, $byName] = $GLOBALS['VERIFIED'];
    $entry = null;
    foreach ([$tmdbId, $imdbId] as $key) {
        if ($key && isset($byId[(string) $key])) {
            $entry = $byId[(string) $key];
            break;
        }
    }
    if (!$entry) {
        $name = norm($title);
        $entry = $byName[$name . '|' . (string) ($year ?? '')] ?? $byName[$name . '|'] ?? null;
    }
    if (!$entry) {
        return null;
    }
    return [
        'success' => true,
        'url' => $entry['url'],
        'alternates' => [],
        'provider' => null,
        'matchedTitle' => $entry['title'],
        'matchedType' => $entry['type'],
        'subtitles' => [],
        'source' => 'saved',
        'server' => $entry['server'],
    ];
}

function resolve_stream(string $title, string $kind, string $year, string $imdbId, string $season, string $episode, bool $refresh, ?string $tmdbId = null): array
{
    $key = implode('|', [norm($title), $kind, $year, $season, $episode, (string) $tmdbId]);
    if (!$refresh) {
        $hit = cached('watch', $key, WATCH_SECONDS);
        if ($hit !== null) {
            return $hit;
        }
    }

    $errors = [];
    if ($tmdbId) {
        $params = ['type' => $kind, 'id' => $tmdbId, 'tmdb_id' => $tmdbId, 'title' => $title, 'year' => $year];
        if ($imdbId) {
            $params['imdb_id'] = $imdbId;
        }
        if ($season) {
            $params['s'] = $season;
        }
        if ($episode) {
            $params['e'] = $episode;
        }
        [$result, $error] = try_stream($params, $title);
        if ($result) {
            cache_set('watch', $key, $result);
            return $result;
        }
        $errors[] = 'verified id: ' . substr((string) $error, 0, 80);
    }

    $candidates = find_candidates($title, $kind, $year);
    foreach ($candidates as $candidate) {
        $params = [
            'type' => $candidate['type'],
            'id' => $candidate['id'],
            'tmdb_id' => $candidate['id'],
            'title' => $candidate['title'],
            'year' => $candidate['year'] ?: $year,
        ];
        if ($imdbId) {
            $params['imdb_id'] = $imdbId;
        }
        if ($season) {
            $params['s'] = $season;
        }
        if ($episode) {
            $params['e'] = $episode;
        }
        [$result, $error] = try_stream($params, (string) $candidate['title']);
        if ($result) {
            cache_set('watch', $key, $result);
            return $result;
        }
        $errors[] = substr((string) $error, 0, 120);
    }

    $saved = verified_fallback($tmdbId, $imdbId, $title, $year);
    if ($saved) {
        cache_set('watch', $key, $saved);
        return $saved;
    }

    $result = [
        'success' => false,
        'error' => $errors ? end($errors) : 'No matching stream for this title',
        'tried' => count($candidates),
        'source' => 'stream',
    ];
    cache_set('watch', $key, $result);
    return $result;
}

function get_episodes(string $title, string $year, string $tmdbId, string $season): array
{
    $key = implode('|', [norm($title), $tmdbId, $season]);
    $hit = cached('episodes', $key, EPISODE_SECONDS);
    if ($hit !== null) {
        return $hit;
    }

    $candidates = [];
    if ($tmdbId) {
        $candidates[] = ['id' => $tmdbId, 'title' => $title, 'type' => 'tv'];
    }
    $candidates = array_merge($candidates, find_candidates($title, 'tv', $year));

    $seen = [];
    foreach (array_slice($candidates, 0, 5) as $candidate) {
        $cid = (string) ($candidate['id'] ?? '');
        if ($cid === '' || isset($seen[$cid])) {
            continue;
        }
        $seen[$cid] = true;
        try {
            $detail = frame_get('/api/details', ['id' => $cid, 'type' => 'tv']);
        } catch (Throwable) {
            continue;
        }
        $seasons = ($detail['seasons'] ?? []) ?: [];
        $numbers = [];
        foreach ($seasons as $s) {
            if (!empty($s['season_number'])) {
                $numbers[] = $s['season_number'];
            }
        }
        if (!$numbers) {
            continue;
        }
        $chosen = ($season !== '' && ctype_digit($season)) ? (int) $season : (int) $numbers[0];
        try {
            $data = frame_get('/api/season', ['id' => $cid, 'type' => 'tv', 's' => $chosen]);
        } catch (Throwable) {
            continue;
        }
        $episodes = ($data['episodes'] ?? []) ?: [];
        if (!$episodes) {
            continue;
        }
        $result = [
            'success' => true,
            'title' => $detail['title'] ?? $candidate['title'] ?? $title,
            'id' => $cid,
            'season' => $chosen,
            'poster' => $detail['poster'] ?? '',
            'seasons' => array_values(array_map(static fn(array $s): array => [
                'number' => $s['season_number'],
                'name' => $s['name'] ?? ('Season ' . $s['season_number']),
            ], array_filter($seasons, static fn(array $s): bool => !empty($s['season_number'])))),
            'episodes' => array_map(static fn(array $e): array => [
                'number' => $e['episode_number'] ?? $e['number'] ?? null,
                'name' => $e['name'] ?? ('Episode ' . ($e['episode_number'] ?? $e['number'] ?? '')),
                'still' => $e['still'] ?? '',
                'overview' => $e['overview'] ?? '',
                'rating' => $e['vote_average'] ?? null,
            ], $episodes),
            'source' => 'stream',
        ];
        cache_set('episodes', $key, $result);
        return $result;
    }

    $result = ['success' => false, 'error' => 'No episode list available for this title', 'source' => 'stream'];
    cache_set('episodes', $key, $result);
    return $result;
}

// ---------------------------------------------------------------------------
// Subtitles and clips
// ---------------------------------------------------------------------------

function fetch_subtitle(string $url): string
{
    if (!preg_match('#^https?://#i', $url)) {
        throw new RuntimeException('Invalid subtitle URL');
    }
    $cachedFile = cache_path('subtitle', $url, 'vtt');
    if (is_file($cachedFile) && time() - (int) filemtime($cachedFile) < SUB_SECONDS) {
        return (string) file_get_contents($cachedFile);
    }
    $raw = substr(http_get($url, array_merge(stream_headers(), ['Accept: */*']), 25), 0, 4 * 1024 * 1024);
    $text = str_replace(["\xEF\xBB\xBF", "\r\n", "\r"], ['', "\n", "\n"], $raw);
    if (!str_starts_with(strtoupper(ltrim($text)), 'WEBVTT')) {
        $text = (string) preg_replace('/(\d{2}:\d{2}:\d{2}),(\d{3})/', '$1.$2', $text);
        $text = "WEBVTT\n\n" . ltrim($text);
    }
    @file_put_contents($cachedFile, $text, LOCK_EX);
    return $text;
}

function shift_vtt(string $data, float $offset): string
{
    return (string) preg_replace_callback(
        '/\d+(?::\d+){1,2}\.\d{3}/',
        static function (array $m) use ($offset): string {
            $parts = explode(':', $m[0]);
            $hours = count($parts) === 3 ? (int) $parts[0] : 0;
            $minutes = (int) $parts[count($parts) - 2];
            $seconds = (float) $parts[count($parts) - 1];
            $t = max(0.0, $hours * 3600 + $minutes * 60 + $seconds - $offset);
            return sprintf('%02d:%02d:%06.3f', (int) ($t / 3600), (int) (fmod($t, 3600) / 60), fmod($t, 60));
        },
        $data
    );
}

function find_ffmpeg(): string
{
    static $ffmpeg = null;
    if ($ffmpeg !== null) {
        return $ffmpeg;
    }
    $ffmpeg = '';
    if (function_exists('shell_exec')) {
        $out = @shell_exec('command -v ffmpeg 2>/dev/null');
        $ffmpeg = trim((string) $out);
    }
    return $ffmpeg;
}

/** Run a shell command, returning [exit code, output]. */
function run_process(string $command, string $cwd): array
{
    if (function_exists('exec')) {
        $timeoutBin = trim((string) @shell_exec('command -v timeout 2>/dev/null'));
        if ($timeoutBin !== '') {
            $command = escapeshellarg($timeoutBin) . ' 180 ' . $command;
        }
        $lines = [];
        $code = 0;
        @exec($command . ' 2>&1', $lines, $code);
        return [$code, implode("\n", $lines)];
    }
    if (function_exists('proc_open')) {
        $process = @proc_open($command, [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes, $cwd);
        if (!is_resource($process)) {
            return [1, 'proc_open failed'];
        }
        $output = (string) stream_get_contents($pipes[1]) . (string) stream_get_contents($pipes[2]);
        fclose($pipes[1]);
        fclose($pipes[2]);
        return [proc_close($process), $output];
    }
    return [1, 'Process execution is disabled on this host'];
}

function create_clip(string $url, float $start, float $duration, string $subtitleUrl, string $title): string
{
    $ffmpeg = find_ffmpeg();
    if ($ffmpeg === '') {
        throw new RuntimeException('ffmpeg is not available');
    }
    if ($url === '' || !preg_match('#^https?://#i', $url)) {
        throw new RuntimeException('No stream URL available');
    }
    if (!is_dir(CLIPS_DIR)) {
        @mkdir(CLIPS_DIR, 0775, true);
    }
    $slug = trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($title !== '' ? $title : 'clip')), '-');
    $slug = substr($slug, 0, 40) ?: 'clip';
    $name = $slug . '-' . (int) (microtime(true) * 1000) . '.mp4';
    $out = CLIPS_DIR . '/' . $name;

    $args = [$ffmpeg, '-y', '-loglevel', 'error', '-extension_picky', '0',
        '-allowed_extensions', 'ALL', '-allowed_segment_extensions', 'ALL',
        '-ss', sprintf('%.3f', $start), '-i', $url, '-t', sprintf('%.3f', $duration)];
    $tempSub = null;
    if ($subtitleUrl !== '') {
        try {
            $raw = fetch_subtitle($subtitleUrl);
            $tempSub = CLIPS_DIR . '/subs-' . (int) (microtime(true) * 1000) . '.vtt';
            file_put_contents($tempSub, shift_vtt($raw, $start));
            $args[] = '-vf';
            $args[] = 'subtitles=clips/' . basename($tempSub);
        } catch (Throwable) {
            $tempSub = null;
        }
    }
    array_push($args, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '22',
        '-c:a', 'aac', '-movflags', '+faststart', $out);

    try {
        [$code, $output] = run_process(implode(' ', array_map('escapeshellarg', $args)), APP_ROOT);
        if ($code !== 0 || !is_file($out)) {
            throw new RuntimeException(substr($output !== '' ? $output : 'clip failed', -200));
        }
    } finally {
        if ($tempSub) {
            @unlink($tempSub);
        }
    }
    return '/clips/' . $name;
}

// ---------------------------------------------------------------------------
// Routing
// ---------------------------------------------------------------------------

function handle_api(string $path): bool
{
    if ($path === '/api/health') {
        // "imdbinfo" kept for frontend compatibility (checkHealth checks it).
        send_json(['ok' => true, 'source' => 'imdbinfo', 'streams' => 'ready']);
        return true;
    }
    if ($path === '/api/ping') {
        send_json(['ok' => true, 't' => microtime(true)]);
        return true;
    }
    if ($path === '/api/speedtest') {
        $body = str_repeat("\0", 256 * 1024);
        http_response_code(200);
        header('Content-Type: application/octet-stream');
        header('Content-Length: ' . strlen($body));
        header('Cache-Control: no-store');
        echo $body;
        return true;
    }
    if ($path === '/api/search') {
        $q = param('q');
        $kind = param('type', 'all');
        if ($q === '') {
            send_json(['results' => [], 'count' => 0, 'source' => 'imdbinfo']);
            return true;
        }
        $cacheKey = strtolower($q) . '|' . $kind;
        $hit = cached('search', $cacheKey, CACHE_SECONDS);
        if ($hit !== null) {
            send_json($hit);
            return true;
        }
        try {
            try {
                $items = imdb_find_search($q);
                if (!$items) {
                    throw new RuntimeException('imdb find returned no results');
                }
                $source = 'imdbinfo';
            } catch (Throwable) {
                $items = suggestion_search($q);
                $source = 'imdb-suggestion';
            }
            $items = array_values(array_filter($items, static fn(array $it): bool => $kind === 'all' || $it['type'] === $kind));
            usort($items, static function (array $a, array $b) use ($q): int {
                $tierOf = static function (array $item) use ($q): int {
                    $title = strtolower((string) $item['title']);
                    $needle = strtolower($q);
                    if ($title === $needle) {
                        return 0;
                    }
                    if (str_starts_with($title, $needle)) {
                        return 1;
                    }
                    if (str_contains(' ' . $title, ' ' . $needle)) {
                        return 2;
                    }
                    return 3;
                };
                return [$tierOf($a), -((float) ($a['rating'] ?? 0)), -((int) ($a['year'] ?? 0))]
                    <=> [$tierOf($b), -((float) ($b['rating'] ?? 0)), -((int) ($b['year'] ?? 0))];
            });
            $data = ['results' => array_slice($items, 0, 60), 'count' => count($items), 'source' => $source];
            cache_set('search', $cacheKey, $data);
            send_json($data);
        } catch (Throwable $exc) {
            send_json(['results' => [], 'count' => 0, 'error' => substr($exc->getMessage(), 0, 200)], 502);
        }
        return true;
    }
    if ($path === '/api/episodes') {
        $title = param('q');
        $year = param('year');
        $tmdbId = param('tmdb');
        $season = param('s');
        if ($title === '') {
            send_json(['success' => false, 'error' => 'Missing title'], 400);
            return true;
        }
        try {
            send_json(get_episodes($title, $year, $tmdbId, $season));
        } catch (Throwable $exc) {
            send_json(['success' => false, 'error' => substr($exc->getMessage(), 0, 200), 'source' => 'stream'], 502);
        }
        return true;
    }
    if ($path === '/api/subtitle') {
        $url = param('url');
        try {
            $body = fetch_subtitle($url);
            http_response_code(200);
            header('Content-Type: text/vtt; charset=utf-8');
            header('Access-Control-Allow-Origin: *');
            header('Cache-Control: public, max-age=1800');
            header('Content-Length: ' . strlen($body));
            echo $body;
        } catch (Throwable $exc) {
            send_json(['success' => false, 'error' => substr($exc->getMessage(), 0, 120)], 502);
        }
        return true;
    }
    if ($path === '/api/watch') {
        $title = param('q');
        $kind = param('type', 'movie');
        if (!in_array($kind, ['movie', 'tv', 'anime'], true)) {
            $kind = 'movie';
        }
        $year = param('year');
        $imdbId = param('imdb');
        $tmdbId = param('tmdb');
        $season = param('s');
        $episode = param('e');
        $refresh = param('refresh') === '1';
        if ($title === '') {
            send_json(['success' => false, 'error' => 'Missing title'], 400);
            return true;
        }
        try {
            send_json(resolve_stream($title, $kind, $year, $imdbId, $season, $episode, $refresh, $tmdbId !== '' ? $tmdbId : null));
        } catch (Throwable $exc) {
            $saved = verified_fallback($tmdbId !== '' ? $tmdbId : null, $imdbId !== '' ? $imdbId : null, $title, $year);
            if ($saved) {
                send_json($saved);
            } else {
                send_json(['success' => false, 'error' => substr($exc->getMessage(), 0, 200), 'source' => 'stream'], 502);
            }
        }
        return true;
    }
    if ($path === '/api/clip') {
        $url = param('url');
        $subUrl = param('subs');
        $title = param('title', 'clip');
        $start = max(0.0, (float) param('start', '0'));
        $duration = min(30.0, max(5.0, (float) param('duration', '15')));
        try {
            $clip = create_clip($url, $start, $duration, $subUrl, $title);
            send_json(['success' => true, 'url' => $clip, 'duration' => $duration]);
        } catch (Throwable $exc) {
            send_json(['success' => false, 'error' => substr($exc->getMessage(), 0, 200)], 502);
        }
        return true;
    }
    return false;
}

function serve_clip(string $path): bool
{
    if (!str_starts_with($path, '/clips/')) {
        return false;
    }
    $name = basename($path);
    $file = CLIPS_DIR . '/' . $name;
    if (is_file($file) && str_ends_with($name, '.mp4')) {
        header('Content-Type: video/mp4');
        header('Content-Length: ' . filesize($file));
        header('Content-Disposition: attachment; filename="' . $name . '"');
        readfile($file);
    } else {
        send_json(['success' => false, 'error' => 'Clip not found'], 404);
    }
    return true;
}

function serve_static(string $path): void
{
    $staticDir = $GLOBALS['STATIC_DIR'];
    $relative = ltrim(rawurldecode($path), '/');
    $file = $relative === '' ? $staticDir . '/index.html' : $staticDir . '/' . $relative;

    if (!is_file($file) && pathinfo($relative, PATHINFO_EXTENSION) === '') {
        $file = $staticDir . '/index.html'; // SPA fallback
    }
    if (!is_file($file)) {
        http_response_code(404);
        header('Content-Type: text/plain');
        echo 'Not Found';
        return;
    }
    $mime = [
        'html' => 'text/html; charset=utf-8',
        'js' => 'text/javascript; charset=utf-8',
        'mjs' => 'text/javascript; charset=utf-8',
        'css' => 'text/css; charset=utf-8',
        'json' => 'application/json; charset=utf-8',
        'png' => 'image/png',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'gif' => 'image/gif',
        'svg' => 'image/svg+xml',
        'webp' => 'image/webp',
        'ico' => 'image/x-icon',
        'woff' => 'font/woff',
        'woff2' => 'font/woff2',
        'ttf' => 'font/ttf',
        'mp4' => 'video/mp4',
        'webm' => 'video/webm',
        'vtt' => 'text/vtt; charset=utf-8',
        'map' => 'application/json',
        'txt' => 'text/plain; charset=utf-8',
    ][strtolower(pathinfo($file, PATHINFO_EXTENSION))] ?? 'application/octet-stream';
    header('Content-Type: ' . $mime);
    header('Content-Length: ' . filesize($file));
    readfile($file);
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

try {
    if (!handle_api($path) && !serve_clip($path)) {
        serve_static($path);
    }
} catch (Throwable $exc) {
    if (!headers_sent()) {
        send_json(['success' => false, 'error' => substr($exc->getMessage(), 0, 200)], 500);
    }
}
