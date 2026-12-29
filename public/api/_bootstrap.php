<?php
/**
 * Shared setup for the admin API: paths, session, JSON replies, auth and CSRF checks.
 * Blocked from the web by api/.htaccess; every endpoint includes it first.
 */
if (get_included_files()[0] === __FILE__) {
    http_response_code(404);
    exit;
}

$CONFIG = require __DIR__ . '/_config.php';

define('SITE_ROOT', dirname(__DIR__));
define('PRIVATE_DIR', __DIR__ . '/private');
define('BACKUP_DIR', PRIVATE_DIR . '/backups');
define('DATA_DIR', SITE_ROOT . '/data');
define('CONTENT_FILE', DATA_DIR . '/content.json');
define('UPLOAD_DIR', SITE_ROOT . '/uploads');
define('ADMIN_FILE', PRIVATE_DIR . '/admin.json');
define('ATTEMPTS_FILE', PRIVATE_DIR . '/login-attempts.json');
define('USERS_FILE', PRIVATE_DIR . '/users.json');
define('USER_ATTEMPTS_FILE', PRIVATE_DIR . '/user-login-attempts.json');
define('LIVE_STORE_FILE', PRIVATE_DIR . '/live-impact.json');
define('PENDING_DIR', PRIVATE_DIR . '/live-pending');
define('PUBLIC_LIVE_FILE', DATA_DIR . '/live-impact.json');

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('X-Robots-Tag: noindex, nofollow');

/** Lets the local design preview on port 3000 read the public photo feed from PHP on port 8080. */
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
if (preg_match('#^http://(localhost|127\\.0\\.0\\.1)(:\\d+)?$#', $origin) === 1) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}

function reply(array $body, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(string $message, int $status = 400): void
{
    reply(['ok' => false, 'error' => $message], $status);
}

function require_method(string $method): void
{
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        fail('Method not allowed.', 405);
    }
}

function read_json_body(int $maxBytes = 1048576): array
{
    $raw = file_get_contents('php://input', false, null, 0, $maxBytes + 1);
    if ($raw === false || strlen($raw) > $maxBytes) {
        fail('Request is too large.', 413);
    }
    $data = json_decode($raw, true);
    if (!is_array($data)) {
        fail('Request body must be JSON.');
    }
    return $data;
}

function ensure_dir(string $dir): void
{
    if (!is_dir($dir) && !mkdir($dir, 0755, true) && !is_dir($dir)) {
        fail('The server could not create a folder. Check folder permissions in public_html.', 500);
    }
}

/** Write via a temp file and rename so a half-written file is never served. */
function write_file_atomic(string $path, string $contents): void
{
    ensure_dir(dirname($path));
    $tmp = $path . '.' . bin2hex(random_bytes(6)) . '.tmp';
    if (file_put_contents($tmp, $contents, LOCK_EX) === false || !rename($tmp, $path)) {
        @unlink($tmp);
        fail('The server could not save the file. Check folder permissions in public_html.', 500);
    }
}

function read_json_file(string $path, $fallback)
{
    if (!is_file($path)) {
        return $fallback;
    }
    $data = json_decode((string) file_get_contents($path), true);
    return $data === null ? $fallback : $data;
}

function protect_private_dir(): void
{
    ensure_dir(PRIVATE_DIR);
    $rules = "<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Order allow,deny\n  Deny from all\n</IfModule>\n";
    if (!is_file(PRIVATE_DIR . '/.htaccess')) {
        file_put_contents(PRIVATE_DIR . '/.htaccess', $rules);
    }
}

function is_https(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
        || ((int) ($_SERVER['SERVER_PORT'] ?? 0) === 443);
}

function start_admin_session(): void
{
    global $CONFIG;
    session_name('MAITHREE_ADMIN');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => is_https(),
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    ini_set('session.use_strict_mode', '1');
    session_start();

    $now = time();
    if (!empty($_SESSION['user']) && ($now - ($_SESSION['last_seen'] ?? 0)) > $CONFIG['session_idle_seconds']) {
        $_SESSION = [];
        session_regenerate_id(true);
    }
    $_SESSION['last_seen'] = $now;

    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
}

function is_logged_in(): bool
{
    return !empty($_SESSION['user']);
}

function require_login(): void
{
    if (!is_logged_in()) {
        fail('Please log in again.', 401);
    }
}

/** POST requests must carry the session token, and come from this site. */
function require_csrf(): void
{
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';
    $host = $_SERVER['HTTP_HOST'] ?? '';
    if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== parse_url('http://' . $host, PHP_URL_HOST)) {
        fail('Request came from another site.', 403);
    }
    $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? '';
    if (!is_string($token) || !hash_equals($_SESSION['csrf'] ?? '', $token)) {
        fail('Your session has expired. Reload the page and try again.', 403);
    }
}

function admin_record(): array
{
    global $CONFIG;
    $saved = read_json_file(ADMIN_FILE, null);
    if (is_array($saved) && !empty($saved['password_hash'])) {
        return [
            'username' => $saved['username'] ?? $CONFIG['username'],
            'hash' => $saved['password_hash'],
            'initial' => false,
        ];
    }
    return ['username' => $CONFIG['username'], 'hash' => $CONFIG['initial_password_hash'], 'initial' => true];
}

function verify_password(string $password, string $hash): bool
{
    if (strpos($hash, 'pbkdf2_sha256$') === 0) {
        $parts = explode('$', $hash);
        if (count($parts) !== 4) {
            return false;
        }
        [, $iterations, $salt, $expected] = $parts;
        $actual = hash_pbkdf2('sha256', $password, $salt, (int) $iterations, strlen($expected));
        return hash_equals($expected, $actual);
    }
    return password_verify($password, $hash);
}

function session_payload(): array
{
    $record = admin_record();
    return [
        'ok' => true,
        'authenticated' => is_logged_in(),
        'username' => is_logged_in() ? $_SESSION['user'] : null,
        'csrf' => $_SESSION['csrf'],
        'mustChangePassword' => is_logged_in() && $record['initial'],
    ];
}

function client_key(): string
{
    return hash('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown');
}

function start_user_session(): void
{
    global $CONFIG;
    session_name('MAITHREE_USER');
    session_set_cookie_params([
        'lifetime' => 0,
        'path' => '/',
        'secure' => is_https(),
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
    ini_set('session.use_strict_mode', '1');
    session_start();

    $now = time();
    if (!empty($_SESSION['user']) && ($now - ($_SESSION['last_seen'] ?? 0)) > $CONFIG['session_idle_seconds']) {
        $_SESSION = [];
        session_regenerate_id(true);
    }
    $_SESSION['last_seen'] = $now;

    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(32));
    }
}

function is_user_logged_in(): bool
{
    return !empty($_SESSION['user']);
}

function require_user_login(): void
{
    if (!is_user_logged_in()) {
        fail('Please log in again.', 401);
    }
}

function default_users(): array
{
    global $CONFIG;
    return [[
        'id' => 'user-1',
        'username' => $CONFIG['user_username'],
        'password_hash' => $CONFIG['user_initial_password_hash'],
        'initial' => true,
    ]];
}

function users_list(): array
{
    $saved = read_json_file(USERS_FILE, null);
    if (is_array($saved) && isset($saved['users']) && is_array($saved['users'])) {
        return $saved['users'];
    }
    return default_users();
}

function save_users(array $users): void
{
    protect_private_dir();
    write_file_atomic(USERS_FILE, json_encode(['users' => array_values($users)], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
}

function find_user(string $username): ?array
{
    foreach (users_list() as $user) {
        if (hash_equals(strtolower((string) ($user['username'] ?? '')), strtolower($username))) {
            return $user;
        }
    }
    return null;
}

function find_user_by_id(string $id): ?array
{
    foreach (users_list() as $user) {
        if (($user['id'] ?? '') === $id) {
            return $user;
        }
    }
    return null;
}

function user_session_payload(): array
{
    $user = is_user_logged_in() ? find_user((string) $_SESSION['user']) : null;
    return [
        'ok' => true,
        'authenticated' => is_user_logged_in() && $user !== null,
        'username' => $user['username'] ?? null,
        'csrf' => $_SESSION['csrf'],
        'mustChangePassword' => $user !== null && !empty($user['initial']),
    ];
}

function live_items(): array
{
    $saved = read_json_file(LIVE_STORE_FILE, []);
    return is_array($saved) ? $saved : [];
}

function save_live_items(array $items): void
{
    protect_private_dir();
    write_file_atomic(LIVE_STORE_FILE, json_encode(array_values($items), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
    publish_approved_live($items);
}

function publish_approved_live(array $items): void
{
    $public = [];
    foreach ($items as $item) {
        if (($item['status'] ?? '') !== 'approved') {
            continue;
        }
        $public[] = [
            'id' => $item['id'],
            'src' => $item['src'],
            'width' => $item['width'],
            'height' => $item['height'],
            'caption' => $item['caption'] ?? '',
            'alt' => ($item['caption'] ?? '') !== '' ? $item['caption'] : 'A photograph from a Maithree centre.',
            'approvedAt' => $item['approvedAt'] ?? null,
            'capturedAt' => $item['capturedAt'] ?? $item['submittedAt'] ?? null,
        ];
    }
    usort($public, function ($a, $b) {
        return strcmp((string) ($b['approvedAt'] ?? ''), (string) ($a['approvedAt'] ?? ''));
    });
    write_file_atomic(PUBLIC_LIVE_FILE, json_encode($public, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
}

function clean_caption(string $caption): string
{
    $caption = trim(preg_replace('/\s+/', ' ', $caption) ?? '');
    if (strlen($caption) > 200) {
        fail('The caption must be 200 characters or fewer.');
    }
    return $caption;
}

function clean_captured_at($value): string
{
    $value = trim((string) $value);
    if ($value === '') {
        return gmdate('c');
    }
    $time = strtotime($value);
    if ($time === false) {
        fail('The photograph date and time could not be read.');
    }
    if ($time > time() + 10 * 60) {
        fail('The photograph date and time is in the future.');
    }
    return gmdate('c', $time);
}

function clean_coordinate($value, float $min, float $max, string $label): float
{
    if ($value === null || $value === '' || !is_numeric($value)) {
        fail("Allow location access so the photograph can record {$label}.");
    }
    $number = (float) $value;
    if ($number < $min || $number > $max) {
        fail('The photograph location is not valid.');
    }
    return round($number, 6);
}

function clean_accuracy($value): ?float
{
    if ($value === null || $value === '' || !is_numeric($value)) {
        return null;
    }
    $number = (float) $value;
    if ($number < 0) {
        return null;
    }
    return round($number, 1);
}

function photo_capture_fields(array $item): array
{
    return [
        'capturedAt' => $item['capturedAt'] ?? $item['submittedAt'] ?? null,
        'latitude' => isset($item['latitude']) ? (float) $item['latitude'] : null,
        'longitude' => isset($item['longitude']) ? (float) $item['longitude'] : null,
        'accuracy' => isset($item['accuracy']) ? (float) $item['accuracy'] : null,
    ];
}

function mime_for_ext(string $ext): string
{
    return [
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png' => 'image/png',
        'webp' => 'image/webp',
        'gif' => 'image/gif',
        'avif' => 'image/avif',
    ][$ext] ?? 'application/octet-stream';
}
