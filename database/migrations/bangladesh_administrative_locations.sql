-- =============================================================================
-- ONEBD: Bangladesh Administrative Location Database Migration
-- Product: ONEBD (One Bangladesh. One Place.)
-- Developer: Mehedi364 (Md. Mehedi Hasan)
-- Target: MySQL 5.7+ / MariaDB 10.3+ (Compatible with InfinityFree / cPanel hosting)
-- Character Set: utf8mb4 (Bengali Unicode support)
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- -----------------------------------------------------------------------------
-- 1. Table: administrative_locations
-- Normalized hierarchy supporting Division, District, Upazila, Thana,
-- City Corporation, Municipality, Union Parishad, and Ward.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `administrative_locations` (
  `id` VARCHAR(64) NOT NULL,
  `parent_id` VARCHAR(64) NULL DEFAULT NULL,
  `name_bn` VARCHAR(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `name_en` VARCHAR(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `admin_type` ENUM(
    'division',
    'district',
    'upazila',
    'thana',
    'city_corporation',
    'municipality',
    'union_parishad',
    'ward'
  ) NOT NULL,
  `bbs_geocode` VARCHAR(32) NULL DEFAULT NULL COMMENT 'BBS 2/4/6/8-digit geocode',
  `postal_code` VARCHAR(16) NULL DEFAULT NULL,
  `headquarters_bn` VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `headquarters_en` VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `lat` DECIMAL(10, 7) NULL DEFAULT NULL,
  `lng` DECIMAL(10, 7) NULL DEFAULT NULL,
  `area_sq_km` DECIMAL(10, 2) NULL DEFAULT NULL,
  `population_2022` BIGINT UNSIGNED NULL DEFAULT NULL COMMENT 'BBS 2022 Census population',
  `official_website` VARCHAR(255) NULL DEFAULT NULL,
  `chairman_or_admin_bn` VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL,
  `contact_number` VARCHAR(64) NULL DEFAULT NULL,
  `source` VARCHAR(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'বাংলাদেশ জাতীয় তথ্য বাতায়ন',
  `source_url` VARCHAR(255) NULL DEFAULT NULL,
  `verification_status` ENUM('verified', 'provisional', 'under_review') NOT NULL DEFAULT 'verified',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `effective_date` DATE NULL DEFAULT NULL,
  `metadata_json` JSON NULL DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_parent_id` (`parent_id`),
  INDEX `idx_admin_type` (`admin_type`),
  INDEX `idx_bbs_geocode` (`bbs_geocode`),
  INDEX `idx_is_active` (`is_active`),
  INDEX `idx_name_bn` (`name_bn`),
  INDEX `idx_name_en` (`name_en`),
  -- Prevent exact duplicate names under the same administrative parent and type
  UNIQUE KEY `uk_parent_name_type` (`parent_id`, `name_bn`, `admin_type`),
  CONSTRAINT `fk_admin_loc_parent`
    FOREIGN KEY (`parent_id`) REFERENCES `administrative_locations` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 2. Table: location_audit_logs
-- Immutable tamper-evident audit trail for data integrity
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `location_audit_logs` (
  `id` VARCHAR(64) NOT NULL,
  `location_id` VARCHAR(64) NOT NULL,
  `location_name` VARCHAR(191) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `action` ENUM('CREATE', 'UPDATE', 'DEACTIVATE', 'ACTIVATE', 'IMPORT') NOT NULL,
  `actor_role` ENUM('admin', 'editor', 'system') NOT NULL DEFAULT 'admin',
  `actor_name` VARCHAR(128) NOT NULL,
  `details_bn` TEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `details_en` TEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL,
  `changed_fields_json` JSON NULL DEFAULT NULL,
  `ip_address` VARCHAR(45) NULL DEFAULT NULL,
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  INDEX `idx_audit_location_id` (`location_id`),
  INDEX `idx_audit_action` (`action`),
  INDEX `idx_audit_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 3. Seed Verified Data: Divisions (বিভাগ)
-- -----------------------------------------------------------------------------
INSERT INTO `administrative_locations` 
  (`id`, `parent_id`, `name_bn`, `name_en`, `admin_type`, `bbs_geocode`, `headquarters_bn`, `headquarters_en`, `lat`, `lng`, `area_sq_km`, `population_2022`, `official_website`, `source`, `source_url`, `verification_status`, `is_active`)
VALUES
  ('div-30', NULL, 'ঢাকা', 'Dhaka', 'division', '30', 'ঢাকা', 'Dhaka', 23.8103, 90.4125, 20593.74, 44215107, 'https://dhakadiv.gov.bd', 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ও বিবিএস শুমারি ২০২২', 'https://dhakadiv.gov.bd', 'verified', 1),
  ('div-20', NULL, 'চট্টগ্রাম', 'Chattogram', 'division', '20', 'চট্টগ্রাম', 'Chattogram', 22.3569, 91.7832, 33908.55, 33202326, 'https://chittagongdiv.gov.bd', 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ও বিবিএস শুমারি ২০২২', 'https://chittagongdiv.gov.bd', 'verified', 1),
  ('div-50', NULL, 'রাজশাহী', 'Rajshahi', 'division', '50', 'রাজশাহী', 'Rajshahi', 24.3636, 88.6241, 18153.08, 20353119, 'https://rajshahidiv.gov.bd', 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ও বিবিএস শুমারি ২০২২', 'https://rajshahidiv.gov.bd', 'verified', 1),
  ('div-40', NULL, 'খুলনা', 'Khulna', 'division', '40', 'খুলনা', 'Khulna', 22.8456, 89.5403, 22284.22, 17416645, 'https://khulnadiv.gov.bd', 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ও বিবিএস শুমারি ২০২২', 'https://khulnadiv.gov.bd', 'verified', 1),
  ('div-10', NULL, 'বরিশাল', 'Barishal', 'division', '10', 'বরিশাল', 'Barishal', 22.7010, 90.3535, 13225.20, 9100102, 'https://barisaldiv.gov.bd', 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ও বিবিএস শুমারি ২০২২', 'https://barisaldiv.gov.bd', 'verified', 1),
  ('div-60', NULL, 'সিলেট', 'Sylhet', 'division', '60', 'সিলেট', 'Sylhet', 24.8949, 91.8687, 12635.22, 11034863, 'https://sylhetdiv.gov.bd', 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ও বিবিএস শুমারি ২০২২', 'https://sylhetdiv.gov.bd', 'verified', 1),
  ('div-55', NULL, 'রংপুর', 'Rangpur', 'division', '55', 'রংপুর', 'Rangpur', 25.7439, 89.2752, 16184.99, 17610956, 'https://rangpurdiv.gov.bd', 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ও বিবিএস শুমারি ২০২২', 'https://rangpurdiv.gov.bd', 'verified', 1),
  ('div-45', NULL, 'ময়মনসিংহ', 'Mymensingh', 'division', '45', 'ময়মনসিংহ', 'Mymensingh', 24.7471, 90.4203, 10584.06, 12225498, 'https://mymensinghdiv.gov.bd', 'বাংলাদেশ জাতীয় তথ্য বাতায়ন ও বিবিএস শুমারি ২০২২', 'https://mymensinghdiv.gov.bd', 'verified', 1)
ON DUPLICATE KEY UPDATE `updated_at` = NOW();

SET FOREIGN_KEY_CHECKS = 1;
