<?php
require __DIR__ . '/_bootstrap.php';

require_method('POST');
start_admin_session();
require_login();
require_csrf();
protect_private_dir();

$body = read_json_body(4096);
$current = (string) ($body['currentPassword'] ?? '');
$next = (string) ($body['newPassword'] ?? '');

$record = admin_record();
if (!verify_password($current, $record['hash'])) {
    fail('Your current password is not correct.', 401);
}
if (strlen($next) < 10) {
    fail('The new password must be at least 10 characters long.');
}
if ($next === $current) {
    fail('The new password must be different from the current one.');
}

write_file_atomic(ADMIN_FILE, json_encode([
    'username' => $record['username'],
    'password_hash' => password_hash($next, PASSWORD_DEFAULT),
    'changed_at' => gmdate('c'),
], JSON_PRETTY_PRINT));

session_regenerate_id(true);
reply(session_payload());
