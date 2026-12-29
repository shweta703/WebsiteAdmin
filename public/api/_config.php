<?php
/**
 * Admin panel settings. This file is blocked from the web by api/.htaccess.
 *
 * The starting password is stored only as a hash. After the admin changes the
 * password in the panel, the new hash is kept in api/private/admin.json and
 * this one is no longer used.
 */
if (get_included_files()[0] === __FILE__) {
    http_response_code(404);
    exit;
}

return [
    'username' => 'admin',
    'initial_password_hash' => 'pbkdf2_sha256$200000$73835e341f9ae319ede8c946375e2436$589832f236bf1ebdf16912c42c336c89512acd987c2cd4fbf3ea1bc44b7c7c2e',

    /** Starting contributor account for Live Impact photos. */
    'user_username' => 'user',
    'user_initial_password_hash' => 'pbkdf2_sha256$200000$8066ef5662377b50b001d9dd893b63a8$f2bfc8a067b343df1738d8f4d0a609f35e5666664d06f91b210bae26ec4e7d18',

    /** Sign out after this many seconds without activity. */
    'session_idle_seconds' => 2 * 60 * 60,

    /** Failed logins allowed per IP address inside the lockout window. */
    'max_login_failures' => 5,
    'lockout_seconds' => 15 * 60,

    'max_upload_bytes' => 10 * 1024 * 1024,
    'max_content_bytes' => 5 * 1024 * 1024,

    /** Older content versions kept for "Restore" in the History panel. */
    'backups_to_keep' => 30,
];
