<?php
require __DIR__ . '/_bootstrap.php';

start_admin_session();
require_login();

function public_users(array $users): array
{
    return array_map(function ($user) {
        return [
            'id' => $user['id'],
            'username' => $user['username'],
            'initial' => !empty($user['initial']),
        ];
    }, $users);
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    reply(['ok' => true, 'users' => public_users(users_list()), 'csrf' => $_SESSION['csrf']]);
}

require_method('POST');
require_csrf();
protect_private_dir();

$body = read_json_body(4096);
$action = (string) ($body['action'] ?? '');
$users = users_list();

if ($action === 'create') {
    $username = trim((string) ($body['username'] ?? ''));
    $password = (string) ($body['password'] ?? '');
    if (!preg_match('/^[A-Za-z0-9._-]{3,32}$/', $username)) {
        fail('The username must be 3 to 32 letters, numbers, dots, dashes or underscores.');
    }
    if (strlen($password) < 10) {
        fail('The password must be at least 10 characters long.');
    }
    foreach ($users as $user) {
        if (hash_equals(strtolower((string) $user['username']), strtolower($username))) {
            fail('That username is already in use.');
        }
    }
    $users[] = [
        'id' => 'user-' . bin2hex(random_bytes(4)),
        'username' => $username,
        'password_hash' => password_hash($password, PASSWORD_DEFAULT),
        'initial' => true,
    ];
    save_users($users);
    reply(['ok' => true, 'users' => public_users($users)]);
}

if ($action === 'reset') {
    $id = (string) ($body['id'] ?? '');
    $password = (string) ($body['password'] ?? '');
    if (strlen($password) < 10) {
        fail('The password must be at least 10 characters long.');
    }
    $found = false;
    foreach ($users as &$user) {
        if (($user['id'] ?? '') === $id) {
            $user['password_hash'] = password_hash($password, PASSWORD_DEFAULT);
            $user['initial'] = true;
            $found = true;
        }
    }
    unset($user);
    if (!$found) {
        fail('That contributor was not found.', 404);
    }
    save_users($users);
    reply(['ok' => true, 'users' => public_users($users)]);
}

if ($action === 'delete') {
    $id = (string) ($body['id'] ?? '');
    if (count($users) <= 1) {
        fail('Keep at least one contributor login.');
    }
    $next = array_values(array_filter($users, function ($user) use ($id) {
        return ($user['id'] ?? '') !== $id;
    }));
    if (count($next) === count($users)) {
        fail('That contributor was not found.', 404);
    }
    save_users($next);
    reply(['ok' => true, 'users' => public_users($next)]);
}

fail('Unknown action.');
