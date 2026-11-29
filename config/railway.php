<?php
/**
 * ONEBD - BD Train Tracker Configuration
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 */

declare(strict_types=1);

date_default_timezone_set('Asia/Dhaka');

return [
    'module_name' => 'BD Train Tracker',
    'timezone' => 'Asia/Dhaka',
    'official_portal_url' => 'https://railway.gov.bd/',
    'official_booking_url' => 'https://eticket.railway.gov.bd/',
    'official_sms_shortcode' => '16318',
    'telemetry' => [
        'api_url' => getenv('RAILWAY_TRACKING_API_URL') ?: '',
        'api_key' => getenv('RAILWAY_TRACKING_API_KEY') ?: '',
        'auth_header' => getenv('RAILWAY_TRACKING_AUTH_HEADER') ?: 'Authorization',
        'poll_interval_seconds' => (int) (getenv('RAILWAY_POLL_INTERVAL') ?: 60),
        'stale_threshold_minutes' => (int) (getenv('RAILWAY_STALE_MINUTES') ?: 15),
        'http_timeout_seconds' => 7,
        'max_retries' => 1,
    ],
    'security' => [
        'require_https_endpoints' => true,
        'rate_limit_window_seconds' => 60,
        'rate_limit_max_writes' => 20,
    ],
    'geo_bounds_bd' => [
        'min_lat' => 20.3,
        'max_lat' => 26.8,
        'min_lng' => 87.9,
        'max_lng' => 92.9,
    ],
];
