<?php
require __DIR__ . '/_bootstrap.php';

require_method('GET');
start_user_session();
reply(user_session_payload());
