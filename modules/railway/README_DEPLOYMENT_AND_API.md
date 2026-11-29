# ONEBD — BD Train Tracker (Bangladesh Railway & Live Train Tracking)

**Platform**: ONEBD (`One Bangladesh. One Place.`)
**Module**: `BD Train Tracker`
**Developer**: Mehedi364 (Md. Mehedi Hasan)

## Architecture Overview
1. **Live Node.js + Express + React + Leaflet Stack (Active Runtime)**:
   - Public & Admin REST API: `server/railway/` (`store.ts`, `providers.ts`, `routes.ts`, `seedData.ts`)
   - Interactive Frontend & OpenStreetMap Leaflet UI: `src/components/BangladeshRailwayTracker.tsx`, `src/components/railway/BangladeshRailwayMap.tsx`, `src/components/railway/RailwayAdminPanel.tsx`
2. **PHP 8.2 + MySQL 5.7+ InfinityFree / cPanel Shared Hosting Deliverable**:
   - Schema & Seed Migration: `database/migrations/railway_schema.sql`
   - Environment Config: `config/railway.php`
   - Module Pages, APIs, Admin & Services: `modules/railway/`
   - Router Integration: `backend-php-infinityfree/public_html/index.php` (`/api/v1/railway/*`)

## REST API Endpoints (Node.js & PHP Parity)
- `GET /api/railway/overview` — Module summary, verified train/station/route counts, telemetry gateway status.
- `GET /api/railway/trains?q=&category=&zone=&from=&to=&routeId=` — Filter intercity/mail/commuter/local trains.
- `GET /api/railway/trains/:id` — Full train timetable, ordered stoppages, schedules, delay reports, tracking history.
- `GET /api/railway/stations?q=&division=&zone=&junction=&lat=&lng=` — Verified station directory + Haversine nearest sort.
- `GET /api/railway/stations/:id` — Connected trains, routes, facilities, nearby stations.
- `GET /api/railway/routes` — Verified Bangladesh Railway corridors.
- `GET /api/railway/schedules` — Schedule timetable records.
- `GET /api/railway/tracking/:trainId` — Live telemetry evaluation (`DATA_UNAVAILABLE`, `STALE_DATA`, `LIVE`, `ON_TIME`, `DELAYED`, `AT_STATION`, `APPROACHING_STATION`).
- `GET /api/railway/delays` — Verified delay reports only.
- `GET /api/railway/notices` — Active Bangladesh Railway notices.
- `GET /api/railway/planner?from=&to=&date=YYYY-MM-DD` — Date-aware journey planning respecting weekly off-days (`Asia/Dhaka`).
- `GET/POST/DELETE /api/railway/alerts` — User-consented train alert subscriptions.
- `GET/POST /api/railway/favorites` — Favorite train persistence.
- `POST /api/railway/reports` — Citizen discrepancy submissions.
- `GET/POST/PUT/DELETE /api/admin/railway/*` — RBAC + CSRF-protected operations console, telemetry gateway sync, audit logging.

## Security & Integrity Controls
- **No Fabricated Telemetry**: When no authorized HTTPS telemetry feed is enabled or configured, tracking explicitly returns `DATA_UNAVAILABLE` with `latitude: null, longitude: null` and `Live Data Unavailable`.
- **Staleness Detection**: Telemetry timestamps older than `staleThresholdMinutes` automatically transition to `STALE_DATA`.
- **SSRF Protection**: `validateExternalUrlSsrf()` rejects non-HTTPS URLs, embedded credentials, `localhost`, `.local`, `.internal`, and private/loopback/link-local IPs (`127.0.0.1`, `169.254.169.254`, `10.x`, `192.168.x`, `172.16-31.x`).
- **RBAC + Secrets Hygiene**: Provider API keys are stored strictly server-side (`apiKeySecret` / `api_key_encrypted`) and never serialized to clients.
- **SQL Injection & XSS Protection**: PHP uses PDO with `ATTR_EMULATE_PREPARES => false` and prepared statements; HTML outputs use `htmlspecialchars(..., ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')`.

## Shared Hosting Deployment (InfinityFree / cPanel)
1. Upload `config/`, `database/`, `modules/`, and `backend-php-infinityfree/` cleanly preserving directory layout.
2. Create a MySQL 5.7+ / MariaDB database and import `backend-php-infinityfree/database/schema.sql` followed by `database/migrations/railway_schema.sql`.
3. Configure DB credentials (`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`) and optional `RAILWAY_TRACKING_API_URL` / `RAILWAY_TRACKING_API_KEY` via `.htaccess` `SetEnv` or environment config.
4. Ensure TLS (`https://`) is active on your domain and set `Asia/Dhaka` timezone.
5. Runtime note: Inside this AI Studio container, the Node.js + Express + React + Leaflet stack is live-tested with automated integration tests; PHP 8.2 / MySQL CLI binaries are not installed in this container image so PHP/SQL deliverables were validated via static inspection.
