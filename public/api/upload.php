<?php
require __DIR__ . '/_bootstrap.php';

require_method('POST');
start_admin_session();
require_login();
require_csrf();

$file = $_FILES['file'] ?? null;
if (!$file || !is_array($file) || ($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    $code = is_array($file) ? (int) $file['error'] : UPLOAD_ERR_NO_FILE;
    $tooBig = in_array($code, [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true);
    fail($tooBig ? 'The file is too large for this server.' : 'No file was received.');
}
if ($file['size'] > $CONFIG['max_upload_bytes']) {
    $mb = (int) ($CONFIG['max_upload_bytes'] / 1024 / 1024);
    fail("The file is larger than {$mb} MB.");
}

$allowed = [
    'image/jpeg' => 'jpg',
    'image/png' => 'png',
    'image/webp' => 'webp',
    'image/gif' => 'gif',
    'image/avif' => 'avif',
    'application/pdf' => 'pdf',
];

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime = (string) $finfo->file($file['tmp_name']);
if (!isset($allowed[$mime])) {
    fail('Only JPG, PNG, WebP, GIF, AVIF images and PDF files can be uploaded.');
}

$width = null;
$height = null;
if ($mime !== 'application/pdf') {
    $size = @getimagesize($file['tmp_name']);
    if ($size === false) {
        fail('That file is not a readable image.');
    }
    [$width, $height] = $size;
}

$folder = gmdate('Y') . '/' . gmdate('m');
ensure_dir(UPLOAD_DIR . '/' . $folder);

$base = strtolower(pathinfo((string) $file['name'], PATHINFO_FILENAME));
$base = trim(preg_replace('/[^a-z0-9]+/', '-', $base), '-');
$base = substr($base !== '' ? $base : 'file', 0, 40);
$name = $base . '-' . bin2hex(random_bytes(4)) . '.' . $allowed[$mime];

if (!move_uploaded_file($file['tmp_name'], UPLOAD_DIR . '/' . $folder . '/' . $name)) {
    fail('The server could not store the file. Check folder permissions in public_html.', 500);
}

reply([
    'ok' => true,
    'url' => '/uploads/' . $folder . '/' . $name,
    'width' => $width,
    'height' => $height,
    'type' => $mime,
]);
