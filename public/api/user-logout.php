<?php
require __DIR__ . '/_bootstrap.php';

require_method('POST');
start_user_session();
require_csrf();

$_SESSION = [];
session_regenerate_id(true);
$_SESSION['csrf'] = bin2hex(random_bytes(32));

reply(user_session_payload());
