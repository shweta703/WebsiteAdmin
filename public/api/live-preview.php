<?php
require __DIR__ . '/_bootstrap.php';

require_method('GET');

$id = (string) ($_GET['id'] ?? '');
if (!preg_match('/^[a-f0-9]{16}$/', $id)) {
    fail('Unknown photograph.', 404);
}

$item = null;
foreach (live_items() as $row) {
    if (($row['id'] ?? '') === $id) {
        $item = $row;
        break;
    }
}
if ($item === null) {
    fail('Unknown photograph.', 404);
}

$allowed = false;
start_admin_session();
if (is_logged_in()) {
    $allowed = true;
}
session_write_close();

if (!$allowed) {
    start_user_session();
    if (is_user_logged_in()) {
        $user = find_user((string) $_SESSION['user']);
        $allowed = $user !== null && ($item['userId'] ?? '') === $user['id'];
    }
}

if (!$allowed && ($item['status'] ?? '') === 'approved' && !empty($item['src'])) {
    header('Location: ' . $item['src']);
    exit;
}

if (!$allowed) {
    fail('Please log in to view this photograph.', 401);
}

$path = null;
$ext = 'jpg';
if (($item['status'] ?? '') === 'pending' || ($item['status'] ?? '') === 'rejected') {
    $path = PENDING_DIR . '/' . ($item['pendingFile'] ?? '');
    $ext = strtolower(pathinfo((string) ($item['pendingFile'] ?? ''), PATHINFO_EXTENSION));
} elseif (!empty($item['src'])) {
    $relative = ltrim((string) $item['src'], '/');
    $path = SITE_ROOT . '/' . $relative;
    $ext = strtolower(pathinfo($relative, PATHINFO_EXTENSION));
}

if ($path === null || !is_file($path)) {
    fail('That photograph is no longer available.', 404);
}

header_remove('Content-Type');
header('Content-Type: ' . mime_for_ext($ext));
header('Cache-Control: private, no-store');
readfile($path);
exit;
