<?php
require __DIR__ . '/_bootstrap.php';

start_admin_session();
require_login();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $content = read_json_file(CONTENT_FILE, null);
    reply([
        'ok' => true,
        'content' => $content,
        'updatedAt' => is_file(CONTENT_FILE) ? gmdate('c', filemtime(CONTENT_FILE)) : null,
    ]);
}

require_method('POST');
require_csrf();
protect_private_dir();

$body = read_json_body($CONFIG['max_content_bytes']);
$content = $body['content'] ?? null;
if (!is_array($content) || array_is_list_compat($content)) {
    fail('Content must be an object.');
}

$json = json_encode($content, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
if ($json === false) {
    fail('Content could not be saved as JSON.');
}

if (is_file(CONTENT_FILE)) {
    ensure_dir(BACKUP_DIR);
    $name = 'content-' . gmdate('Ymd-His') . '-' . bin2hex(random_bytes(3)) . '.json';
    copy(CONTENT_FILE, BACKUP_DIR . '/' . $name);

    $backups = glob(BACKUP_DIR . '/content-*.json') ?: [];
    sort($backups);
    $extra = count($backups) - $CONFIG['backups_to_keep'];
    for ($i = 0; $i < $extra; $i++) {
        @unlink($backups[$i]);
    }
}

write_file_atomic(CONTENT_FILE, $json);

reply(['ok' => true, 'updatedAt' => gmdate('c', filemtime(CONTENT_FILE))]);

function array_is_list_compat(array $value): bool
{
    return $value === [] || array_keys($value) === range(0, count($value) - 1);
}
