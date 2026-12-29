<?php
require __DIR__ . '/_bootstrap.php';

require_method('POST');
start_user_session();
require_user_login();
require_csrf();

$body = read_json_body(4096);
$current = (string) ($body['currentPassword'] ?? '');
$next = (string) ($body['newPassword'] ?? '');

$user = find_user((string) $_SESSION['user']);
if ($user === null || !verify_password($current, (string) $user['password_hash'])) {
    fail('Your current password is not correct.', 401);
}
if (strlen($next) < 10) {
    fail('The new password must be at least 10 characters long.');
}
if ($next === $current) {
    fail('The new password must be different from the current one.');
}

$users = users_list();
foreach ($users as &$row) {
    if (($row['id'] ?? '') === $user['id']) {
        $row['password_hash'] = password_hash($next, PASSWORD_DEFAULT);
        $row['initial'] = false;
    }
}
unset($row);
save_users($users);

session_regenerate_id(true);
reply(user_session_payload());
