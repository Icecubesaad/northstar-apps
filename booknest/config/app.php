<?php

return [
    "name" => env("APP_NAME", "BookNest"),
    "env" => env("APP_ENV", "production"),
    "debug" => (bool) env("APP_DEBUG", false),
    "url" => env("APP_URL", "http://localhost"),
    "timezone" => "UTC",
    "locale" => "en",
    "fallback_locale" => "en",
    "key" => env("APP_KEY", "base64:ZGVtb25zdHJhdGlvbi1vbmx5LWFwcGtleS1ub3QtYS1zZWNyZXQ="),
    "cipher" => "AES-256-CBC",
    "previous_keys" => [],
    "maintenance" => ["driver" => "file"],
];
