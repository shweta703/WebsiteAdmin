<?php
require __DIR__ . '/_bootstrap.php';

start_admin_session();
require_login();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $files = glob(BACKUP_DIR . '/content-*.json') ?: [];
    rsort($files);
    $items = array_map(function ($path) {
        return [
            'file' => basename($path),
            'savedAt' => gmdate('c', filemtime($path)),
            'bytes' => filesize($path),
        ];
    }, $files);
    reply(['ok' => true, 'items' => $items]);
}

require_method('POST');
require_csrf();

$body = read_json_body(4096);
$action = (string) ($body['action'] ?? 'restore');

if ($action === 'reset') {
    if (is_file(CONTENT_FILE)) {
        ensure_dir(BACKUP_DIR);
        copy(CONTENT_FILE, BACKUP_DIR . '/content-' . gmdate('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.json');
        unlink(CONTENT_FILE);
    }
    reply(['ok' => true]);
}

$file = (string) ($body['file'] ?? '');
if (!preg_match('/^content-\d{8}-\d{6}-[a-f0-9]{6}\.json$/', $file)) {
    fail('Unknown version.');
}
$path = BACKUP_DIR . '/' . $file;
if (!is_file($path)) {
    fail('That version no longer exists.', 404);
}

$json = (string) file_get_contents($path);
if (!is_array(json_decode($json, true))) {
    fail('That version is damaged and cannot be restored.');
}

if (is_file(CONTENT_FILE)) {
    copy(CONTENT_FILE, BACKUP_DIR . '/content-' . gmdate('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.json');
}
write_file_atomic(CONTENT_FILE, $json);

reply(['ok' => true]);
