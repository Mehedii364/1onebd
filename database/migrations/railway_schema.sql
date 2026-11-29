-- ============================================================================
-- ONEBD: BD Train Tracker - Bangladesh Railway & Live Train Tracking Schema
-- Engine: MySQL 5.7+ / MariaDB 10.3+ Compatible (InnoDB, utf8mb4_unicode_ci)
-- Developer: Mehedi364 (Md. Mehedi Hasan)
-- Safe Re-runnable Migration: Uses CREATE TABLE IF NOT EXISTS & INSERT IGNORE
-- ============================================================================

SET NAMES utf8mb4;
SET time_zone = '+06:00';

-- 1. Railway Stations
CREATE TABLE IF NOT EXISTS railway_stations (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  code VARCHAR(16) NOT NULL,
  name_bn VARCHAR(160) NOT NULL,
  name_en VARCHAR(160) NOT NULL,
  district_bn VARCHAR(80) NOT NULL,
  district_en VARCHAR(80) NOT NULL,
  division_bn VARCHAR(80) NOT NULL,
  division_en VARCHAR(80) NOT NULL,
  latitude DECIMAL(9,6) NULL,
  longitude DECIMAL(9,6) NULL,
  is_junction TINYINT(1) NOT NULL DEFAULT 0,
  zone ENUM('East', 'West') NOT NULL DEFAULT 'East',
  facilities_json TEXT NULL,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  verification_status ENUM('officially_verified', 'provider_reported', 'schedule_based', 'needs_review') NOT NULL DEFAULT 'officially_verified',
  last_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_railway_station_code (code),
  KEY idx_railway_station_division (division_en),
  KEY idx_railway_station_zone (zone),
  KEY idx_railway_station_name (name_en(80))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Railway Routes
CREATE TABLE IF NOT EXISTS railway_routes (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  code VARCHAR(32) NOT NULL,
  name_bn VARCHAR(180) NOT NULL,
  name_en VARCHAR(180) NOT NULL,
  origin_station_id VARCHAR(64) NOT NULL,
  destination_station_id VARCHAR(64) NOT NULL,
  zone ENUM('East', 'West') NOT NULL DEFAULT 'East',
  distance_km DECIMAL(7,2) NULL,
  corridor_note_bn TEXT NULL,
  corridor_note_en TEXT NULL,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  verification_status ENUM('officially_verified', 'provider_reported', 'schedule_based', 'needs_review') NOT NULL DEFAULT 'officially_verified',
  last_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_railway_route_code (code),
  CONSTRAINT fk_route_origin FOREIGN KEY (origin_station_id) REFERENCES railway_stations(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_route_dest FOREIGN KEY (destination_station_id) REFERENCES railway_stations(id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Railway Trains
CREATE TABLE IF NOT EXISTS railway_trains (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  train_number VARCHAR(16) NOT NULL,
  pair_number VARCHAR(16) NULL,
  name_bn VARCHAR(160) NOT NULL,
  name_en VARCHAR(160) NOT NULL,
  category ENUM('intercity', 'mail', 'commuter', 'local') NOT NULL DEFAULT 'intercity',
  zone ENUM('East', 'West') NOT NULL DEFAULT 'East',
  route_id VARCHAR(64) NOT NULL,
  origin_station_id VARCHAR(64) NOT NULL,
  destination_station_id VARCHAR(64) NOT NULL,
  departure_time CHAR(5) NOT NULL,
  arrival_time CHAR(5) NOT NULL,
  duration_text_bn VARCHAR(64) NOT NULL,
  duration_text_en VARCHAR(64) NOT NULL,
  operating_days_json VARCHAR(64) NOT NULL DEFAULT '[0,1,2,3,4,5,6]',
  off_day_bn VARCHAR(80) NOT NULL,
  off_day_en VARCHAR(80) NOT NULL,
  classes_json VARCHAR(180) NULL,
  sms_tracking_code VARCHAR(32) NOT NULL,
  official_booking_url VARCHAR(255) NOT NULL DEFAULT 'https://eticket.railway.gov.bd/',
  is_popular TINYINT(1) NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  verification_status ENUM('officially_verified', 'provider_reported', 'schedule_based', 'needs_review') NOT NULL DEFAULT 'officially_verified',
  last_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_railway_train_number (train_number),
  KEY idx_railway_train_category (category),
  KEY idx_railway_train_zone (zone),
  KEY idx_railway_train_active (is_active),
  CONSTRAINT fk_train_route FOREIGN KEY (route_id) REFERENCES railway_routes(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_train_origin FOREIGN KEY (origin_station_id) REFERENCES railway_stations(id) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_train_dest FOREIGN KEY (destination_station_id) REFERENCES railway_stations(id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Route Station Stoppage Order & Timings
CREATE TABLE IF NOT EXISTS railway_route_stations (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  route_id VARCHAR(64) NOT NULL,
  train_id VARCHAR(64) NOT NULL,
  station_id VARCHAR(64) NOT NULL,
  stop_order SMALLINT UNSIGNED NOT NULL,
  arrival_time CHAR(5) NULL,
  departure_time CHAR(5) NULL,
  halt_minutes SMALLINT UNSIGNED NOT NULL DEFAULT 0,
  distance_from_origin_km DECIMAL(7,2) NULL,
  platform_note VARCHAR(120) NULL,
  UNIQUE KEY uq_train_stop_order (train_id, stop_order),
  KEY idx_rs_station (station_id),
  CONSTRAINT fk_rs_route FOREIGN KEY (route_id) REFERENCES railway_routes(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_rs_train FOREIGN KEY (train_id) REFERENCES railway_trains(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_rs_station FOREIGN KEY (station_id) REFERENCES railway_stations(id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Railway Schedules
CREATE TABLE IF NOT EXISTS railway_schedules (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  train_id VARCHAR(64) NOT NULL,
  direction ENUM('up', 'down') NOT NULL DEFAULT 'up',
  effective_from DATE NOT NULL,
  effective_to DATE NULL,
  operating_days_json VARCHAR(64) NOT NULL,
  notes_bn TEXT NULL,
  notes_en TEXT NULL,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  verification_status ENUM('officially_verified', 'provider_reported', 'schedule_based', 'needs_review') NOT NULL DEFAULT 'schedule_based',
  last_updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  KEY idx_sch_train (train_id),
  CONSTRAINT fk_sch_train FOREIGN KEY (train_id) REFERENCES railway_trains(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. External Live Tracking Sources (Server-Side Secrets Only)
CREATE TABLE IF NOT EXISTS railway_tracking_sources (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  name VARCHAR(160) NOT NULL,
  provider_type ENUM('official_api', 'verified_partner_api', 'manual_ops') NOT NULL DEFAULT 'official_api',
  adapter_class VARCHAR(120) NOT NULL DEFAULT 'ExternalJsonTrackingProvider',
  endpoint_url VARCHAR(255) NOT NULL DEFAULT '',
  auth_header_name VARCHAR(64) NOT NULL DEFAULT 'Authorization',
  api_key_encrypted TEXT NULL,
  poll_interval_seconds INT UNSIGNED NOT NULL DEFAULT 60,
  stale_threshold_minutes INT UNSIGNED NOT NULL DEFAULT 15,
  is_enabled TINYINT(1) NOT NULL DEFAULT 0,
  health_status ENUM('healthy', 'degraded', 'unavailable', 'unconfigured') NOT NULL DEFAULT 'unconfigured',
  last_sync_at DATETIME NULL,
  last_success_at DATETIME NULL,
  last_error_message TEXT NULL,
  provenance_note TEXT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Live Train Positions (Current State Only; Null Coordinates When Unavailable)
CREATE TABLE IF NOT EXISTS railway_live_positions (
  train_id VARCHAR(64) NOT NULL PRIMARY KEY,
  tracking_state ENUM('LIVE', 'DELAYED', 'ON_TIME', 'APPROACHING_STATION', 'AT_STATION', 'DATA_UNAVAILABLE', 'STALE_DATA') NOT NULL DEFAULT 'DATA_UNAVAILABLE',
  latitude DECIMAL(9,6) NULL,
  longitude DECIMAL(9,6) NULL,
  current_station_id VARCHAR(64) NULL,
  next_station_id VARCHAR(64) NULL,
  last_reported_location VARCHAR(180) NULL,
  estimated_arrival VARCHAR(32) NULL,
  estimated_departure VARCHAR(32) NULL,
  delay_minutes INT NULL,
  progress_percentage TINYINT UNSIGNED NULL,
  direction_bearing DECIMAL(6,2) NULL,
  speed_kmh DECIMAL(6,2) NULL,
  tracking_available TINYINT(1) NOT NULL DEFAULT 0,
  reliability_label ENUM('Officially Verified', 'Provider Reported', 'Schedule Based', 'Live Data Unavailable') NOT NULL DEFAULT 'Live Data Unavailable',
  source_id VARCHAR(64) NULL,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  fetched_at DATETIME NULL,
  last_updated_at DATETIME NULL,
  CONSTRAINT fk_live_train FOREIGN KEY (train_id) REFERENCES railway_trains(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_live_curr_st FOREIGN KEY (current_station_id) REFERENCES railway_stations(id) ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT fk_live_next_st FOREIGN KEY (next_station_id) REFERENCES railway_stations(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Historical Tracking Log (Separated from Live Position)
CREATE TABLE IF NOT EXISTS railway_tracking_history (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  train_id VARCHAR(64) NOT NULL,
  station_id VARCHAR(64) NULL,
  tracking_state ENUM('LIVE', 'DELAYED', 'ON_TIME', 'APPROACHING_STATION', 'AT_STATION', 'DATA_UNAVAILABLE', 'STALE_DATA') NOT NULL,
  latitude DECIMAL(9,6) NULL,
  longitude DECIMAL(9,6) NULL,
  delay_minutes INT NULL,
  progress_percentage TINYINT UNSIGNED NULL,
  reported_location_text VARCHAR(180) NOT NULL,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  reported_at DATETIME NOT NULL,
  recorded_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  verification_status ENUM('officially_verified', 'provider_reported', 'schedule_based', 'needs_review') NOT NULL DEFAULT 'provider_reported',
  KEY idx_hist_train_time (train_id, reported_at),
  CONSTRAINT fk_hist_train FOREIGN KEY (train_id) REFERENCES railway_trains(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Delay Intelligence Reports
CREATE TABLE IF NOT EXISTS railway_delay_reports (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  train_id VARCHAR(64) NOT NULL,
  station_id VARCHAR(64) NOT NULL,
  scheduled_arrival CHAR(5) NOT NULL,
  estimated_arrival CHAR(5) NULL,
  actual_arrival CHAR(5) NULL,
  delay_minutes INT NULL,
  reason_bn VARCHAR(255) NOT NULL,
  reason_en VARCHAR(255) NOT NULL,
  reported_at DATETIME NOT NULL,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  verification_status ENUM('officially_verified', 'provider_reported', 'schedule_based', 'needs_review') NOT NULL DEFAULT 'provider_reported',
  KEY idx_delay_train_time (train_id, reported_at),
  CONSTRAINT fk_delay_train FOREIGN KEY (train_id) REFERENCES railway_trains(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_delay_station FOREIGN KEY (station_id) REFERENCES railway_stations(id) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. User Train Alerts (User-Consented)
CREATE TABLE IF NOT EXISTS railway_alerts (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  owner_key VARCHAR(96) NOT NULL,
  train_id VARCHAR(64) NOT NULL,
  station_id VARCHAR(64) NULL,
  alert_type ENUM('delay_update', 'departure_reminder', 'arrival_notice', 'platform_change', 'service_interruption') NOT NULL,
  browser_push_consented TINYINT(1) NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_alert_owner (owner_key, is_active),
  CONSTRAINT fk_alert_train FOREIGN KEY (train_id) REFERENCES railway_trains(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Official Railway Notices
CREATE TABLE IF NOT EXISTS railway_notices (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  title_bn VARCHAR(220) NOT NULL,
  title_en VARCHAR(220) NOT NULL,
  summary_bn TEXT NOT NULL,
  summary_en TEXT NOT NULL,
  notice_type ENUM('schedule_change', 'special_train', 'interruption', 'ticketing_advisory', 'safety') NOT NULL DEFAULT 'ticketing_advisory',
  severity ENUM('info', 'warning', 'critical') NOT NULL DEFAULT 'info',
  published_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at DATETIME NULL,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  verification_status ENUM('officially_verified', 'provider_reported', 'schedule_based', 'needs_review') NOT NULL DEFAULT 'officially_verified',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  KEY idx_notice_active_date (is_active, published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. User Favorites
CREATE TABLE IF NOT EXISTS railway_favorites (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  owner_key VARCHAR(96) NOT NULL,
  train_id VARCHAR(64) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_fav_owner_train (owner_key, train_id),
  CONSTRAINT fk_fav_train FOREIGN KEY (train_id) REFERENCES railway_trains(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Search History
CREATE TABLE IF NOT EXISTS railway_search_history (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  owner_key VARCHAR(96) NOT NULL,
  query_text VARCHAR(120) NOT NULL,
  filter_category VARCHAR(32) NOT NULL DEFAULT 'all',
  result_count INT UNSIGNED NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_srch_owner_time (owner_key, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. External Telemetry API Sync & Error Logs
CREATE TABLE IF NOT EXISTS railway_api_logs (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  source_id VARCHAR(64) NOT NULL,
  request_url VARCHAR(255) NOT NULL,
  http_status SMALLINT UNSIGNED NULL,
  outcome ENUM('success', 'error', 'timeout', 'ssrf_blocked', 'unconfigured') NOT NULL,
  latency_ms INT UNSIGNED NOT NULL DEFAULT 0,
  error_message TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_apilog_source_time (source_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. Citizen Discrepancy Reports & Audit Logs
CREATE TABLE IF NOT EXISTS railway_citizen_reports (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  entity_type ENUM('train', 'station', 'schedule', 'delay') NOT NULL,
  entity_id VARCHAR(64) NOT NULL,
  entity_title VARCHAR(180) NOT NULL,
  issue_description TEXT NOT NULL,
  suggested_correction TEXT NULL,
  source_reference VARCHAR(255) NULL,
  status ENUM('pending', 'verified_fixed', 'rejected') NOT NULL DEFAULT 'pending',
  reviewer_notes TEXT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS railway_audit_logs (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  actor_username VARCHAR(80) NOT NULL,
  actor_role VARCHAR(40) NOT NULL,
  action VARCHAR(80) NOT NULL,
  target_type VARCHAR(48) NOT NULL,
  target_id VARCHAR(64) NOT NULL,
  details TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_rwaudit_time (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. Train Status Change Events (Push & SSE Feed Ledger)
CREATE TABLE IF NOT EXISTS railway_status_events (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  train_id VARCHAR(64) NULL,
  event_type ENUM('major_delay', 'delay_update', 'station_update', 'approaching_station', 'live_active', 'stale_or_unavailable', 'schedule_change', 'official_notice') NOT NULL,
  severity ENUM('info', 'warning', 'critical') NOT NULL DEFAULT 'info',
  previous_state ENUM('LIVE', 'DELAYED', 'ON_TIME', 'APPROACHING_STATION', 'AT_STATION', 'DATA_UNAVAILABLE', 'STALE_DATA') NULL,
  new_state ENUM('LIVE', 'DELAYED', 'ON_TIME', 'APPROACHING_STATION', 'AT_STATION', 'DATA_UNAVAILABLE', 'STALE_DATA') NULL,
  delay_minutes INT NULL,
  station_id VARCHAR(64) NULL,
  title_bn VARCHAR(220) NOT NULL,
  title_en VARCHAR(220) NOT NULL,
  message_bn TEXT NOT NULL,
  message_en TEXT NOT NULL,
  source_name VARCHAR(160) NOT NULL,
  source_url VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_rw_status_ev_created (created_at),
  KEY idx_rw_status_ev_train (train_id, created_at),
  CONSTRAINT fk_rw_ev_train FOREIGN KEY (train_id) REFERENCES railway_trains(id) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT fk_rw_ev_station FOREIGN KEY (station_id) REFERENCES railway_stations(id) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================================
-- VERIFIED SEED DATA (Bangladesh Railway Key Stations, Routes, Trains & Gateway)
-- ============================================================================

INSERT IGNORE INTO railway_stations
(id, code, name_bn, name_en, district_bn, district_en, division_bn, division_en, latitude, longitude, is_junction, zone, facilities_json, source_name, source_url, verification_status)
VALUES
('st-da', 'DA', 'ঢাকা (কমলাপুর) রেলওয়ে স্টেশন', 'Dhaka (Kamalapur)', 'ঢাকা', 'Dhaka', 'ঢাকা', 'Dhaka', 23.731900, 90.426400, 1, 'East', '["e-Ticket Counter","Waiting Lounge","First Aid","GRP Security","MRT Transit Link"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-daap', 'DAAP', 'ঢাকা বিমানবন্দর রেলওয়ে স্টেশন', 'Dhaka Airport', 'ঢাকা', 'Dhaka', 'ঢাকা', 'Dhaka', 23.851500, 90.408300, 0, 'East', '["Ticket Counter","Passenger Shed","Airport Access"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-jyd', 'JYD', 'জয়দেবপুর জংশন', 'Joydebpur Junction', 'গাজীপুর', 'Gazipur', 'ঢাকা', 'Dhaka', 24.002300, 90.426500, 1, 'East', '["Junction Signaling","e-Ticket Counter","Waiting Area"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-bhb', 'BHB', 'ভৈরব বাজার জংশন', 'Bhairab Bazar Junction', 'কিশোরগঞ্জ', 'Kishoreganj', 'ঢাকা', 'Dhaka', 24.052400, 90.986600, 1, 'East', '["Junction Platform","Ticket Counter","Refreshments"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-akha', 'AKHA', 'আখাউড়া জংশন', 'Akhaura Junction', 'ব্রাহ্মণবাড়িয়া', 'Brahmanbaria', 'চট্টগ্রাম', 'Chattogram', 23.880500, 91.209800, 1, 'East', '["Major Junction","GRP Post","Waiting Room"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-cml', 'CML', 'কুমিল্লা রেলওয়ে স্টেশন', 'Cumilla', 'কুমিল্লা', 'Cumilla', 'চট্টগ্রাম', 'Chattogram', 23.457300, 91.169500, 0, 'East', '["e-Ticket Counter","Waiting Lounge"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-fni', 'FNI', 'ফেনী জংশন', 'Feni Junction', 'ফেনী', 'Feni', 'চট্টগ্রাম', 'Chattogram', 23.018500, 91.404100, 1, 'East', '["Junction Counter","Waiting Shed"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-ctg', 'CTG', 'চট্টগ্রাম রেলওয়ে স্টেশন', 'Chattogram', 'চট্টগ্রাম', 'Chattogram', 'চট্টগ্রাম', 'Chattogram', 22.334100, 91.830600, 1, 'East', '["e-Ticket Counter","Tourist Lounge","GRP Security"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-cox', 'COX', 'কক্সবাজার আইকনিক রেলওয়ে স্টেশন', 'Cox''s Bazar', 'কক্সবাজার', 'Cox''s Bazar', 'চট্টগ্রাম', 'Chattogram', 21.434200, 92.008600, 0, 'East', '["Iconic Terminal","Automated Gates","Baggage Hall"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-syt', 'SYT', 'সিলেট রেলওয়ে স্টেশন', 'Sylhet', 'সিলেট', 'Sylhet', 'সিলেট', 'Sylhet', 24.882500, 91.869800, 0, 'East', '["Modern Terminal","e-Ticket Counter","Waiting Hall"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-rjs', 'RJS', 'রাজশাহী রেলওয়ে স্টেশন', 'Rajshahi', 'রাজশাহী', 'Rajshahi', 'রাজশাহী', 'Rajshahi', 24.374900, 88.610400, 1, 'West', '["Modern Terminal","e-Ticket Counter","GRP Security"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-khl', 'KHL', 'খুলনা রেলওয়ে স্টেশন', 'Khulna', 'খুলনা', 'Khulna', 'খুলনা', 'Khulna', 22.820600, 89.555300, 1, 'West', '["Terminal Building","e-Ticket Counter"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-rnp', 'RNP', 'রংপুর রেলওয়ে স্টেশন', 'Rangpur', 'রংপুর', 'Rangpur', 'রংপুর', 'Rangpur', 25.736800, 89.257700, 0, 'West', '["Ticket Counter","Passenger Lounge"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-mym', 'MYM', 'ময়মনসিংহ জংশন', 'Mymensingh Junction', 'ময়মনসিংহ', 'Mymensingh', 'ময়মনসিংহ', 'Mymensingh', 24.750100, 90.409400, 1, 'East', '["Junction Station","Waiting Room"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-bnga', 'BNGA', 'ভাঙ্গা জংশন', 'Bhanga Junction', 'ফরিদপুর', 'Faridpur', 'ঢাকা', 'Dhaka', 23.385400, 89.983900, 1, 'West', '["Padma Rail Junction","Ticket Counter"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-dnp', 'DNP', 'দিনাজপুর রেলওয়ে স্টেশন', 'Dinajpur', 'দিনাজপুর', 'Dinajpur', 'রংপুর', 'Rangpur', 25.622400, 88.636800, 0, 'West', '["Major North Bengal Terminal","Waiting Room"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-pnc', 'PNC', 'পঞ্চগড় (বীর মুক্তিযোদ্ধা সিরাজুল ইসলাম) স্টেশন', 'Panchagarh (BMSIS)', 'পঞ্চগড়', 'Panchagarh', 'রংপুর', 'Rangpur', 26.327400, 88.556200, 0, 'West', '["Northernmost Broad-Gauge Terminal","e-Ticket Counter"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-mhg', 'MHG', 'মোহনগঞ্জ রেলওয়ে স্টেশন', 'Mohanganj', 'নেত্রকোণা', 'Netrokona', 'ময়মনসিংহ', 'Mymensingh', 24.868700, 90.961900, 0, 'East', '["Haor Basin Rail Terminal","Ticket Counter"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-nkl', 'NKL', 'নোয়াখালী রেলওয়ে স্টেশন', 'Noakhali', 'নোয়াখালী', 'Noakhali', 'চট্টগ্রাম', 'Chattogram', 22.872600, 91.097200, 0, 'East', '["Terminal Station","e-Ticket Counter"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-cnd', 'CND', 'চাঁদপুর রেলওয়ে স্টেশন', 'Chandpur', 'চাঁদপুর', 'Chandpur', 'চট্টগ্রাম', 'Chattogram', 23.224800, 90.648600, 0, 'East', '["River-Rail Terminal","Waiting Room"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('st-cnwg', 'CNWG', 'চাঁপাইনবাবগঞ্জ রেলওয়ে স্টেশন', 'Chapainawabganj', 'চাঁপাইনবাবগঞ্জ', 'Chapainawabganj', 'রাজশাহী', 'Rajshahi', 24.596400, 88.273800, 0, 'West', '["Terminal Station","Ticket Counter"]', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified');

INSERT IGNORE INTO railway_routes
(id, code, name_bn, name_en, origin_station_id, destination_station_id, zone, distance_km, corridor_note_bn, corridor_note_en, source_name, source_url, verification_status)
VALUES
('rt-dhaka-ctg', 'DHAKA-CTG', 'ঢাকা – চট্টগ্রাম মেইন লাইন', 'Dhaka - Chattogram Corridor', 'st-da', 'st-ctg', 'East', 321.00, 'ভৈরব বাজার, আখাউড়া, কুমিল্লা ও ফেনী হয়ে ঢাকা-চট্টগ্রাম করিডোর', 'Mainline East Zone corridor via Bhairab Bazar, Akhaura, Cumilla & Feni', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-dhaka-cox', 'DHAKA-COX', 'ঢাকা – কক্সবাজার রেলপথ', 'Dhaka - Cox''s Bazar Corridor', 'st-da', 'st-cox', 'East', 475.00, 'চট্টগ্রাম হয়ে দোহাজারী-কক্সবাজার রেলপথ করিডোর', 'Eastern mainline extended via Chattogram to Cox''s Bazar', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-dhaka-syt', 'DHAKA-SYT', 'ঢাকা – সিলেট রেলপথ', 'Dhaka - Sylhet Corridor', 'st-da', 'st-syt', 'East', 319.00, 'ভৈরব, আখাউড়া ও শ্রীমঙ্গল হয়ে সিলেট করিডোর', 'Northeastern corridor via Bhairab, Akhaura & Srimangal', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-dhaka-rjs', 'DHAKA-RJS', 'ঢাকা – রাজশাহী (যমুনা সেতু রুট)', 'Dhaka - Rajshahi via Jamuna Bridge', 'st-da', 'st-rjs', 'West', 343.00, 'জয়দেবপুর ও বঙ্গবন্ধু যমুনা সেতু হয়ে রাজশাহী', 'West Zone corridor across Bangabandhu Jamuna Bridge to Rajshahi', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-dhaka-khl', 'DHAKA-KHL', 'ঢাকা – খুলনা (পদ্মা সেতু ও যমুনা রুট)', 'Dhaka - Khulna Rail Corridor', 'st-da', 'st-khl', 'West', 274.00, 'পদ্মা সেতু ও ভাঙ্গা জংশন হয়ে দক্ষিণ-পশ্চিমাঞ্চল করিডোর', 'Padma Bridge & Western rail corridor to Khulna', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-dhaka-rnp', 'DHAKA-RNP', 'ঢাকা – রংপুর – লালমনিরহাট রুট', 'Dhaka - Rangpur Corridor', 'st-da', 'st-rnp', 'West', 402.00, 'বগুড়া-সান্তাহার-গাইবান্ধা বা পার্বতীপুর হয়ে উত্তরবঙ্গ করিডোর', 'Northern corridor serving Rangpur Division', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-dhaka-pnc', 'DA-PNC', 'ঢাকা – দিনাজপুর – পঞ্চগড় রুট', 'Dhaka - Dinajpur - Panchagarh Corridor', 'st-da', 'st-pnc', 'West', 639.00, 'সান্তাহার, পার্বতীপুর ও দিনাজপুর হয়ে পঞ্চগড় করিডোর', 'Longest broad-gauge corridor serving northern districts', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-dhaka-mhg', 'DA-MHG', 'ঢাকা – নেত্রকোণা – মোহনগঞ্জ রুট', 'Dhaka - Netrokona - Mohanganj Corridor', 'st-da', 'st-mhg', 'East', 189.00, 'ময়মনসিংহ ও নেত্রকোণা হয়ে মোহনগঞ্জ হাওর করিডোর', 'Haor basin corridor via Mymensingh and Netrokona', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-dhaka-nkl', 'DA-NKL', 'ঢাকা – লাকসাম – নোয়াখালী রুট', 'Dhaka - Laksam - Noakhali Corridor', 'st-da', 'st-nkl', 'East', 224.00, 'কুমিল্লা ও লাকসাম হয়ে নোয়াখালী করিডোর', 'Southeastern corridor via Cumilla and Laksam Junction', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified'),
('rt-ctg-cnd', 'CTG-CND', 'চট্টগ্রাম – লাকসাম – চাঁদপুর রুট', 'Chattogram - Laksam - Chandpur Corridor', 'st-ctg', 'st-cnd', 'East', 175.00, 'ফেনী ও লাকসাম জংশন হয়ে চাঁদপুর', 'Connects Chattogram via Laksam to Chandpur river terminal', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified');

INSERT IGNORE INTO railway_trains
(id, train_number, pair_number, name_bn, name_en, category, zone, route_id, origin_station_id, destination_station_id, departure_time, arrival_time, duration_text_bn, duration_text_en, operating_days_json, off_day_bn, off_day_en, classes_json, sms_tracking_code, official_booking_url, is_popular, is_active, source_name, source_url, verification_status)
VALUES
('tr-701', '701', '702', 'সুবর্ণ এক্সপ্রেস', 'Subarna Express', 'intercity', 'East', 'rt-dhaka-ctg', 'st-da', 'st-ctg', '16:30', '21:50', '৫ ঘণ্টা ২০ মিনিট', '5h 20m', '[0,2,3,4,5,6]', 'সোমবার বন্ধ', 'Monday Off', '["S_CHAIR","SNIGDHA","AC_S"]', 'TR 701', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-702', '702', '701', 'সুবর্ণ এক্সপ্রেস (চট্টগ্রাম → ঢাকা)', 'Subarna Express (Return Non-Stop)', 'intercity', 'East', 'rt-dhaka-ctg', 'st-ctg', 'st-da', '07:30', '12:55', '৫ ঘণ্টা ২৫ মিনিট', '5h 25m', '[0,2,3,4,5,6]', 'সোমবার বন্ধ', 'Monday Off', '["S_CHAIR","SNIGDHA","AC_S"]', 'TR 702', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-813', '813', '814', 'কক্সবাজার এক্সপ্রেস', 'Cox''s Bazar Express', 'intercity', 'East', 'rt-dhaka-cox', 'st-da', 'st-cox', '22:30', '06:40', '৮ ঘণ্টা ১০ মিনিট', '8h 10m', '[0,1,3,4,5,6]', 'মঙ্গলবার বন্ধ (ঢাকা থেকে)', 'Tuesday Off (from Dhaka)', '["S_CHAIR","SNIGDHA","AC_B"]', 'TR 813', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-814', '814', '813', 'কক্সবাজার এক্সপ্রেস (কক্সবাজার → ঢাকা)', 'Cox''s Bazar Express (Return)', 'intercity', 'East', 'rt-dhaka-cox', 'st-cox', 'st-da', '12:30', '21:00', '৮ ঘণ্টা ৩০ মিনিট', '8h 30m', '[0,2,3,4,5,6]', 'সোমবার বন্ধ (কক্সবাজার থেকে)', 'Monday Off (from Cox''s Bazar)', '["S_CHAIR","SNIGDHA","AC_B"]', 'TR 814', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-709', '709', '710', 'পারাবত এক্সপ্রেস', 'Parabat Express', 'intercity', 'East', 'rt-dhaka-syt', 'st-da', 'st-syt', '06:20', '13:00', '৬ ঘণ্টা ৪০ মিনিট', '6h 40m', '[0,1,3,4,5,6]', 'মঙ্গলবার বন্ধ', 'Tuesday Off', '["S_CHAIR","SNIGDHA","AC_S"]', 'TR 709', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-753', '753', '754', 'সিল্কসিটি এক্সপ্রেস', 'Silkcity Express', 'intercity', 'West', 'rt-dhaka-rjs', 'st-da', 'st-rjs', '14:40', '20:10', '৫ ঘণ্টা ৩০ মিনিট', '5h 30m', '[1,2,3,4,5,6]', 'রবিবার বন্ধ', 'Sunday Off', '["S_CHAIR","SNIGDHA","AC_S"]', 'TR 753', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-791', '791', '792', 'বনলতা এক্সপ্রেস (নন-স্টপ)', 'Banalata Express (Non-Stop)', 'intercity', 'West', 'rt-dhaka-rjs', 'st-da', 'st-cnwg', '13:30', '19:15', '৫ ঘণ্টা ৪৫ মিনিট', '5h 45m', '[0,1,2,3,4,6]', 'শুক্রবার বন্ধ', 'Friday Off', '["S_CHAIR","SNIGDHA","AC_S"]', 'TR 791', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-705', '705', '706', 'একতা এক্সপ্রেস', 'Ekota Express', 'intercity', 'West', 'rt-dhaka-pnc', 'st-da', 'st-pnc', '10:15', '21:00', '১০ ঘণ্টা ৪৫ মিনিট', '10h 45m', '[0,1,2,3,4,5,6]', 'কোনো সাপ্তাহিক ছুটি নেই', 'Daily (No Off-Day)', '["S_CHAIR","SNIGDHA","AC_B"]', 'TR 705', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-805', '805', '806', 'জাহানাবাদ এক্সপ্রেস (পদ্মা সেতু)', 'Jahanabad Express (Padma Bridge)', 'intercity', 'West', 'rt-dhaka-khl', 'st-khl', 'st-da', '06:00', '09:45', '৩ ঘণ্টা ৪৫ মিনিট', '3h 45m', '[0,2,3,4,5,6]', 'সোমবার বন্ধ', 'Monday Off', '["S_CHAIR","SNIGDHA","AC_S"]', 'TR 805', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified'),
('tr-771', '771', '772', 'রংপুর এক্সপ্রেস', 'Rangpur Express', 'intercity', 'West', 'rt-dhaka-rnp', 'st-da', 'st-rnp', '09:10', '19:00', '৯ ঘণ্টা ৫০ মিনিট', '9h 50m', '[0,2,3,4,5,6]', 'সোমবার বন্ধ', 'Monday Off', '["AC_B","SNIGDHA","S_CHAIR"]', 'TR 771', 'https://eticket.railway.gov.bd/', 1, 1, 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified');

INSERT IGNORE INTO railway_tracking_sources
(id, name, provider_type, adapter_class, endpoint_url, auth_header_name, poll_interval_seconds, stale_threshold_minutes, is_enabled, health_status, last_error_message, provenance_note)
VALUES
('trk-src-br-official', 'Bangladesh Railway Authorized Live Telemetry Gateway', 'official_api', 'ExternalJsonTrackingProvider', '', 'Authorization', 60, 15, 0, 'unconfigured', 'No authorized live railway telemetry API configured. Schedule-based mode is active.', 'Configure HTTPS endpoint and server-side API credentials via Railway Admin Console.');

INSERT IGNORE INTO railway_notices
(id, title_bn, title_en, summary_bn, summary_en, notice_type, severity, source_name, source_url, verification_status, is_active)
VALUES
('ntc-br-eticket-nid', 'রেলওয়ে ই-টিকেটের জন্য এনআইডি (NID) / জন্ম নিবন্ধন যাচাই বাধ্যতামূলক', 'Mandatory NID / BRN Verification for Bangladesh Railway E-Tickets', 'eticket.railway.gov.bd থেকে টিকিট সংগ্রহের পূর্বে প্রতিটি যাত্রীর এনআইডি বা জন্ম নিবন্ধন দিয়ে অ্যাকাউন্ট যাচাই আবশ্যক।', 'Passengers must verify NID/Birth Registration on eticket.railway.gov.bd before booking tickets.', 'ticketing_advisory', 'info', 'Bangladesh Railway Official Portal', 'https://eticket.railway.gov.bd/', 'officially_verified', 1),
('ntc-br-sms-tracking', 'অফিশিয়াল বাংলাদেশ রেলওয়ে এসএমএস ট্র্যাকিং নির্দেশিকা (১৬৩১৮)', 'Official Bangladesh Railway SMS Train Tracking Service (16318)', 'লাইভ জিপিএস এপিআই অনুপস্থিত থাকলে মোবাইল থেকে TR <স্পেস> ট্রেন নম্বর লিখে 16318 নম্বরে এসএমএস করুন।', 'Send TR <space> Train Number to 16318 for official Bangladesh Railway SMS train tracking.', 'ticketing_advisory', 'info', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified', 1),
('ntc-br-barishal-access', 'বরিশাল বিভাগের নিকটবর্তী রেলওয়ে সংযোগ নির্দেশিকা', 'Barishal Division Closest Railway Access Advisory', 'বরিশাল বিভাগে এখনো সরাসরি যাত্রীবাহী রেলওয়ে স্টেশন চালু হয়নি। পদ্মা সেতু লিংকে ভাঙ্গা জংশন (BNGA) নিকটতম রেলহেড।', 'Barishal Division does not yet have active passenger rail stations; Bhanga Junction (BNGA) serves as closest Padma Link railhead.', 'schedule_change', 'info', 'Bangladesh Railway Official Portal', 'https://railway.gov.bd/', 'officially_verified', 1);
