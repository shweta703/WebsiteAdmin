<?php
require __DIR__ . '/_bootstrap.php';

require_method('POST');
start_user_session();
require_csrf();
protect_private_dir();

$body = read_json_body(4096);
$username = trim((string) ($body['username'] ?? ''));
$password = (string) ($body['password'] ?? '');

$now = time();
$attempts = read_json_file(USER_ATTEMPTS_FILE, []);
if (!is_array($attempts)) {
    $attempts = [];
}
foreach ($attempts as $key => $times) {
    $attempts[$key] = array_values(array_filter((array) $times, function ($t) use ($now, $CONFIG) {
        return ($now - (int) $t) < $CONFIG['lockout_seconds'];
    }));
    if (!$attempts[$key]) {
        unset($attempts[$key]);
    }
}

$client = client_key();
if (count($attempts[$client] ?? []) >= $CONFIG['max_login_failures']) {
    $minutes = (int) ceil($CONFIG['lockout_seconds'] / 60);
    fail("Too many failed attempts. Try again in {$minutes} minutes.", 429);
}

$user = find_user($username);
$valid = $user !== null && verify_password($password, (string) $user['password_hash']);

if (!$valid) {
    $attempts[$client][] = $now;
    write_file_atomic(USER_ATTEMPTS_FILE, json_encode($attempts));
    usleep(400000);
    fail('Wrong username or password.', 401);
}

unset($attempts[$client]);
write_file_atomic(USER_ATTEMPTS_FILE, json_encode($attempts));

session_regenerate_id(true);
$_SESSION['user'] = $user['username'];
$_SESSION['user_id'] = $user['id'];
$_SESSION['csrf'] = bin2hex(random_bytes(32));
$_SESSION['last_seen'] = $now;

reply(user_session_payload());
