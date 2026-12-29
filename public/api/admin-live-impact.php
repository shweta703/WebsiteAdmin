<?php
require __DIR__ . '/_bootstrap.php';

start_admin_session();
require_login();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $items = [];
    foreach (live_items() as $item) {
        $items[] = array_merge([
            'id' => $item['id'],
            'username' => $item['username'] ?? '',
            'caption' => $item['caption'] ?? '',
            'status' => $item['status'] ?? 'pending',
            'reason' => $item['reason'] ?? '',
            'submittedAt' => $item['submittedAt'] ?? null,
            'approvedAt' => $item['approvedAt'] ?? null,
            'src' => $item['src'] ?? null,
            'preview' => '/api/live-preview.php?id=' . rawurlencode((string) $item['id']),
            'width' => $item['width'] ?? null,
            'height' => $item['height'] ?? null,
        ], photo_capture_fields($item));
    }
    usort($items, function ($a, $b) {
        return strcmp((string) ($b['submittedAt'] ?? ''), (string) ($a['submittedAt'] ?? ''));
    });
    $pending = count(array_filter($items, function ($item) {
        return $item['status'] === 'pending';
    }));
    reply(['ok' => true, 'items' => $items, 'pending' => $pending, 'csrf' => $_SESSION['csrf']]);
}

require_method('POST');
require_csrf();
protect_private_dir();

$body = read_json_body(8192);
$action = (string) ($body['action'] ?? '');
$id = (string) ($body['id'] ?? '');
if (!preg_match('/^[a-f0-9]{16}$/', $id)) {
    fail('Unknown photograph.');
}

$items = live_items();
$index = null;
foreach ($items as $i => $item) {
    if (($item['id'] ?? '') === $id) {
        $index = $i;
        break;
    }
}
if ($index === null) {
    fail('That photograph was not found.', 404);
}

$item = $items[$index];

if ($action === 'caption') {
    $item['caption'] = clean_caption((string) ($body['caption'] ?? ''));
    $items[$index] = $item;
    save_live_items($items);
    reply(['ok' => true, 'caption' => $item['caption']]);
}

if ($action === 'approve') {
    $caption = isset($body['caption']) ? clean_caption((string) $body['caption']) : (string) ($item['caption'] ?? '');
    $pending = PENDING_DIR . '/' . ($item['pendingFile'] ?? '');
    if (($item['status'] ?? '') !== 'approved') {
        if (!is_file($pending)) {
            fail('The original photograph is missing and cannot be approved.');
        }
        $ext = strtolower(pathinfo($pending, PATHINFO_EXTENSION));
        $folder = 'live-impact/' . gmdate('Y') . '/' . gmdate('m');
        ensure_dir(UPLOAD_DIR . '/' . $folder);
        $name = $id . '.' . $ext;
        if (!copy($pending, UPLOAD_DIR . '/' . $folder . '/' . $name)) {
            fail('The server could not publish the photograph.', 500);
        }
        $item['src'] = '/uploads/' . $folder . '/' . $name;
        @unlink($pending);
        $item['pendingFile'] = null;
    }
    $item['caption'] = $caption;
    $item['status'] = 'approved';
    $item['approvedAt'] = gmdate('c');
    $item['reason'] = '';
    $items[$index] = $item;
    save_live_items($items);
    reply(['ok' => true]);
}

if ($action === 'reject') {
    if (($item['status'] ?? '') === 'approved' && !empty($item['src'])) {
        $relative = ltrim((string) $item['src'], '/');
        $publicPath = SITE_ROOT . '/' . $relative;
        if (is_file($publicPath)) {
            @unlink($publicPath);
        }
        $item['src'] = null;
    }
    $item['status'] = 'rejected';
    $item['reason'] = clean_caption((string) ($body['reason'] ?? 'Not approved'));
    $item['approvedAt'] = null;
    $items[$index] = $item;
    save_live_items($items);
    reply(['ok' => true]);
}

if ($action === 'unpublish') {
    if (($item['status'] ?? '') !== 'approved') {
        fail('Only an approved photograph can be taken down.');
    }
    if (!empty($item['src'])) {
        $relative = ltrim((string) $item['src'], '/');
        $publicPath = SITE_ROOT . '/' . $relative;
        if (is_file($publicPath)) {
            $ext = strtolower(pathinfo($publicPath, PATHINFO_EXTENSION));
            ensure_dir(PENDING_DIR);
            $pendingName = $id . '.' . $ext;
            copy($publicPath, PENDING_DIR . '/' . $pendingName);
            $item['pendingFile'] = $pendingName;
            @unlink($publicPath);
        }
    }
    $item['src'] = null;
    $item['status'] = 'rejected';
    $item['reason'] = 'Removed from the website';
    $item['approvedAt'] = null;
    $items[$index] = $item;
    save_live_items($items);
    reply(['ok' => true]);
}

fail('Unknown action.');
