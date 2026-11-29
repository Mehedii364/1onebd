<?php
/**
 * ONEBD: Bangladesh Government Information & Citizen Services Super Platform
 * Single Entry Point & API Router for PHP 8.x
 * Hosting Target: InfinityFree / cPanel Shared Hosting
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 */

declare(strict_types=1);

header("Content-Type: application/json; charset=UTF-8");
header("X-Content-Type-Options: nosniff");
header("X-Frame-Options: SAMEORIGIN");
header("X-XSS-Protection: 1; mode=block");
header("Referrer-Policy: strict-origin-when-cross-origin");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$requestUri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$scriptName = dirname($_SERVER['SCRIPT_NAME']);
$route = '/' . trim(str_replace($scriptName, '', $requestUri), '/');

// Version 1 API Routes
if (str_starts_with($route, '/api/v1')) {
    $subRoute = trim(substr($route, 7), '/');

    switch ($subRoute) {
        case 'health':
            echo json_encode([
                'status' => 'healthy',
                'app' => 'ONEBD Platform',
                'version' => '1.0.0',
                'php_version' => PHP_VERSION,
                'developer' => 'Mehedi364',
                'timestamp' => date('c')
            ]);
            break;

        case 'divisions':
            echo json_encode([
                'success' => true,
                'count' => 8,
                'data' => [
                    ['id' => 'dhaka', 'name_bn' => 'ঢাকা', 'name_en' => 'Dhaka', 'headquarters' => 'Dhaka', 'population_2022' => 44215107],
                    ['id' => 'chattogram', 'name_bn' => 'চট্টগ্রাম', 'name_en' => 'Chattogram', 'headquarters' => 'Chattogram', 'population_2022' => 33202326],
                    ['id' => 'rajshahi', 'name_bn' => 'রাজশাহী', 'name_en' => 'Rajshahi', 'headquarters' => 'Rajshahi', 'population_2022' => 20353119],
                    ['id' => 'khulna', 'name_bn' => 'খুলনা', 'name_en' => 'Khulna', 'headquarters' => 'Khulna', 'population_2022' => 17416645],
                    ['id' => 'barishal', 'name_bn' => 'বরিশাল', 'name_en' => 'Barishal', 'headquarters' => 'Barishal', 'population_2022' => 9100102],
                    ['id' => 'sylhet', 'name_bn' => 'সিলেট', 'name_en' => 'Sylhet', 'headquarters' => 'Sylhet', 'population_2022' => 11034863],
                    ['id' => 'rangpur', 'name_bn' => 'রংপুর', 'name_en' => 'Rangpur', 'headquarters' => 'Rangpur', 'population_2022' => 17610956],
                    ['id' => 'mymensingh', 'name_bn' => 'ময়মনসিংহ', 'name_en' => 'Mymensingh', 'headquarters' => 'Mymensingh', 'population_2022' => 12225498],
                ]
            ]);
            break;

        case 'services':
            echo json_encode([
                'success' => true,
                'count' => 12,
                'services' => [
                    [
                        'id' => 'nid-correction',
                        'name_bn' => 'জাতীয় পরিচয়পত্র (NID) সংশোধন ও রি-ইস্যু',
                        'name_en' => 'National ID Correction & Re-issue',
                        'agency' => 'Election Commission NID Wing',
                        'official_portal' => 'https://services.nidw.gov.bd',
                        'helpline' => '105'
                    ],
                    [
                        'id' => 'epassport',
                        'name_bn' => 'ইলেকট্রনিক পাসপোর্ট (ই-পাসপোর্ট) আবেদন',
                        'name_en' => 'Electronic Passport (e-Passport) Application',
                        'agency' => 'Department of Immigration & Passports',
                        'official_portal' => 'https://www.epassport.gov.bd',
                        'helpline' => '02-8159525'
                    ],
                    [
                        'id' => 'mutation-land',
                        'name_bn' => 'ই-নামজারি ও অনলাইন খতিয়ান অনুসন্ধান',
                        'name_en' => 'e-Mutation & Land Khatian Search',
                        'agency' => 'Ministry of Land',
                        'official_portal' => 'https://mutation.land.gov.bd',
                        'helpline' => '16122'
                    ],
                    [
                        'id' => 'etin-tax',
                        'name_bn' => 'ই-টিআইএন ও অনলাইন আয়কর রিটার্ন দাখিল',
                        'name_en' => 'e-TIN & Online Tax Return (eTax NBR)',
                        'agency' => 'National Board of Revenue',
                        'official_portal' => 'https://etaxnbr.gov.bd',
                        'helpline' => '09612-710710'
                    ]
                ]
            ]);
            break;

        case 'statistics':
            echo json_encode([
                'success' => true,
                'source' => 'Bangladesh Bureau of Statistics (BBS) 2022 Final Report',
                'metrics' => [
                    'total_population' => '169,828,911',
                    'literacy_rate' => '74.66%',
                    'density_per_sq_km' => '1,119',
                    'divisions_count' => 8,
                    'districts_count' => 64,
                    'upazilas_count' => 495
                ]
            ]);
            break;

        case 'super-platform':
            require_once __DIR__ . '/../api/super_platform.php';
            exit;

        case 'travel-tickets':
            require_once __DIR__ . '/../api/travel_tickets.php';
            exit;

        case 'extended-platform':
            require_once __DIR__ . '/../api/platform_extended.php';
            exit;

        case 'gov-election':
            require_once __DIR__ . '/../api/gov_election_intelligence.php';
            exit;

        case 'railway/trains':
            require_once __DIR__ . '/../../modules/railway/api/trains.php';
            exit;

        case 'railway/stations':
            require_once __DIR__ . '/../../modules/railway/api/stations.php';
            exit;

        case 'railway/routes':
            require_once __DIR__ . '/../../modules/railway/api/routes.php';
            exit;

        case 'railway/schedules':
            require_once __DIR__ . '/../../modules/railway/api/schedules.php';
            exit;

        case 'railway/tracking':
            require_once __DIR__ . '/../../modules/railway/api/tracking.php';
            exit;

        case 'railway/delays':
            require_once __DIR__ . '/../../modules/railway/api/delays.php';
            exit;

        default:
            http_response_code(404);
            echo json_encode([
                'success' => false,
                'error' => 'Endpoint not found',
                'route' => $route
            ]);
            break;
    }
    exit;
}

// Fallback for web root
echo json_encode([
    'platform' => 'ONEBD',
    'slogan' => 'One Bangladesh. One Place.',
    'developer' => 'Mehedi364 (Md. Mehedi Hasan)',
    'api_documentation' => '/api/v1/health',
    'status' => 'operational'
]);
