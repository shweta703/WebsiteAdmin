<?php
require __DIR__ . '/_bootstrap.php';

require_method('GET');
start_admin_session();
reply(session_payload());
