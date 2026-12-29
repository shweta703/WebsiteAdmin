<?php
require __DIR__ . '/_bootstrap.php';

start_user_session();
require_user_login();

$user = find_user((string) $_SESSION['user']);
if ($user === null) {
    fail('Please log in again.', 401);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $mine = [];
    foreach (live_items() as $item) {
        if (($item['userId'] ?? '') !== $user['id']) {
            continue;
        }
        $mine[] = array_merge([
            'id' => $item['id'],
            'caption' => $item['caption'] ?? '',
            'status' => $item['status'],
            'reason' => $item['reason'] ?? '',
            'submittedAt' => $item['submittedAt'] ?? null,
            'preview' => '/api/live-preview.php?id=' . rawurlencode((string) $item['id']),
        ], photo_capture_fields($item));
    }
    usort($mine, function ($a, $b) {
        return strcmp((string) ($b['submittedAt'] ?? ''), (string) ($a['submittedAt'] ?? ''));
    });
    reply(['ok' => true, 'items' => $mine, 'csrf' => $_SESSION['csrf']]);
}

require_method('POST');
require_csrf();
protect_private_dir();

$file = $_FILES['file'] ?? null;
if (!$file || !is_array($file) || ($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    $code = is_array($file) ? (int) $file['error'] : UPLOAD_ERR_NO_FILE;
    $tooBig = in_array($code, [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true);
    fail($tooBig ? 'The photo is too large for this server.' : 'No photo was received.');
}
if ($file['size'] > $CONFIG['max_upload_bytes']) {
    $mb = (int) ($CONFIG['max_upload_bytes'] / 1024 / 1024);
    fail("The photo is larger than {$mb} MB.");
}

$allowed = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
    'image/gif' => 'gif',
    'image/avif' => 'avif',
];

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = (string) $finfo->file($file['tmp_name']);
if (!isset($allowed[$mime])) {
    fail('Only JPG, PNG, WebP, GIF and AVIF photographs can be uploaded.');
}

$size = @getimagesize($file['tmp_name']);
if ($size === false) {
    fail('That file is not a readable photograph.');
}

$caption = clean_caption((string) ($_POST['caption'] ?? ''));
$capturedAt = clean_captured_at($_POST['capturedAt'] ?? '');
$latitude = clean_coordinate($_POST['latitude'] ?? null, -90, 90, 'where it was taken');
$longitude = clean_coordinate($_POST['longitude'] ?? null, -180, 180, 'where it was taken');
$accuracy = clean_accuracy($_POST['accuracy'] ?? null);
$id = bin2hex(random_bytes(8));
$ext = $allowed[$mime];
ensure_dir(PENDING_DIR);
$pendingName = $id . '.' . $ext;
if (!move_uploaded_file($file['tmp_name'], PENDING_DIR . '/' . $pendingName)) {
    fail('The server could not store the photograph. Check folder permissions in public_html.', 500);
}

$items = live_items();
$items[] = [
    'id' => $id,
    'userId' => $user['id'],
    'username' => $user['username'],
    'caption' => $caption,
    'status' => 'pending',
    'pendingFile' => $pendingName,
    'src' => null,
    'width' => $size[0],
    'height' => $size[1],
    'submittedAt' => gmdate('c'),
    'capturedAt' => $capturedAt,
    'latitude' => $latitude,
    'longitude' => $longitude,
    'accuracy' => $accuracy,
    'approvedAt' => null,
    'reason' => '',
];
save_live_items($items);

reply(['ok' => true, 'id' => $id]);
