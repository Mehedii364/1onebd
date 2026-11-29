<?php
/**
 * ONEBD BD Train Tracker - Validation, Escaping, CSRF & SSRF Guard
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 */

declare(strict_types=1);

namespace OneBD\Railway\Includes;

class RailwayValidator
{
    public static function cleanString(?string $value, int $maxLength = 255): string
    {
        if ($value === null) {
            return '';
        }
        $stripped = preg_replace('/[\x00-\x1F\x7F]/u', '', trim($value)) ?? '';
        return mb_substr($stripped, 0, $maxLength, 'UTF-8');
    }

    public static function escapeHtml(?string $value): string
    {
        return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    }

    public static function isValidTime(?string $time): bool
    {
        return $time !== null && (bool) preg_match('/^([01]\d|2[0-3]):[0-5]\d$/', $time);
    }

    public static function isValidDate(?string $date): bool
    {
        if ($date === null || !preg_match('/^\d{4}-\d{2}-\d{2}$/', $date)) {
            return false;
        }
        $dt = \DateTimeImmutable::createFromFormat('Y-m-d', $date);
        return $dt !== false && $dt->format('Y-m-d') === $date;
    }

    public static function isWithinBangladeshCoords(?float $lat, ?float $lng): bool
    {
        if ($lat === null || $lng === null) {
            return false;
        }
        return $lat >= 20.3 && $lat <= 26.8 && $lng >= 87.9 && $lng <= 92.9;
    }

    /**
     * Validate external tracking API URL against SSRF vectors.
     */
    public static function validateExternalUrlSsrf(string $rawUrl): array
    {
        $url = trim($rawUrl);
        if ($url === '') {
            return ['valid' => true, 'normalized' => ''];
        }

        if (!filter_var($url, FILTER_VALIDATE_URL)) {
            return ['valid' => false, 'reason' => 'Malformed URL syntax.'];
        }

        $parts = parse_url($url);
        if (!$parts || empty($parts['scheme']) || empty($parts['host'])) {
            return ['valid' => false, 'reason' => 'Missing URL scheme or host.'];
        }

        if (strtolower($parts['scheme']) !== 'https') {
            return ['valid' => false, 'reason' => 'Only HTTPS telemetry endpoints are permitted.'];
        }

        if (!empty($parts['user']) || !empty($parts['pass'])) {
            return ['valid' => false, 'reason' => 'Embedded URL credentials are forbidden.'];
        }

        $host = strtolower($parts['host']);
        $blockedSuffixes = ['.localhost', '.local', '.internal'];
        if ($host === 'localhost' || $host === 'metadata.google.internal') {
            return ['valid' => false, 'reason' => 'Localhost/metadata hostnames blocked (SSRF guard).'];
        }
        foreach ($blockedSuffixes as $suffix) {
            if (str_ends_with($host, $suffix)) {
                return ['valid' => false, 'reason' => 'Internal network hostname blocked (SSRF guard).'];
            }
        }

        if (filter_var($host, FILTER_VALIDATE_IP)) {
            $isPublic = filter_var(
                $host,
                FILTER_VALIDATE_IP,
                FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE
            );
            if ($isPublic === false) {
                return ['valid' => false, 'reason' => 'Private/loopback/reserved IP blocked (SSRF guard).'];
            }
        }

        return ['valid' => true, 'normalized' => $url];
    }

    public static function haversineKm(float $lat1, float $lng1, float $lat2, float $lng2): float
    {
        $earthRadius = 6371.0;
        $dLat = deg2rad($lat2 - $lat1);
        $dLng = deg2rad($lng2 - $lng1);
        $a = sin($dLat / 2) ** 2 + cos(deg2rad($lat1)) * cos(deg2rad($lat2)) * (sin($dLng / 2) ** 2);
        return round($earthRadius * 2 * atan2(sqrt($a), sqrt(1 - $a)), 1);
    }

    public static function getOrCreateCsrfToken(): string
    {
        if (session_status() === PHP_SESSION_ACTIVE) {
            if (empty($_SESSION['onebd_railway_csrf'])) {
                $_SESSION['onebd_railway_csrf'] = bin2hex(random_bytes(32));
            }
            return (string) $_SESSION['onebd_railway_csrf'];
        }
        return hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? 'onebd'));
    }

    public static function verifyCsrfToken(?string $submitted): bool
    {
        if (session_status() !== PHP_SESSION_ACTIVE || empty($_SESSION['onebd_railway_csrf'])) {
            return false;
        }
        return $submitted !== null && hash_equals((string) $_SESSION['onebd_railway_csrf'], $submitted);
    }
}
