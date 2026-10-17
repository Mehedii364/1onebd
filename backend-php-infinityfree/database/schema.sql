-- ====================================================================
-- ONEBD: Bangladesh Government Information & Citizen Services Platform
-- Database Schema for MySQL 8.x / MariaDB 10.x
-- Optimized for InfinityFree / cPanel Shared Hosting
-- Collation: utf8mb4_unicode_ci (Full Bangla script support)
-- Developer: Mehedi364 (Md. Mehedi Hasan)
-- ====================================================================

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `audit_logs`;
DROP TABLE IF EXISTS `correction_reports`;
DROP TABLE IF EXISTS `public_notices`;
DROP TABLE IF EXISTS `statistics_metrics`;
DROP TABLE IF EXISTS `citizen_services`;
DROP TABLE IF EXISTS `service_categories`;
DROP TABLE IF EXISTS `gov_agencies`;
DROP TABLE IF EXISTS `upazilas`;
DROP TABLE IF EXISTS `districts`;
DROP TABLE IF EXISTS `divisions`;
DROP TABLE IF EXISTS `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Administrative Divisions
CREATE TABLE `divisions` (
  `id` VARCHAR(32) NOT NULL,
  `name_bn` VARCHAR(100) NOT NULL,
  `name_en` VARCHAR(100) NOT NULL,
  `headquarters_bn` VARCHAR(100) NOT NULL,
  `headquarters_en` VARCHAR(100) NOT NULL,
  `area_sq_km` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `population_2022` BIGINT NOT NULL DEFAULT 0,
  `latitude` DECIMAL(10,6) NOT NULL,
  `longitude` DECIMAL(10,6) NOT NULL,
  `districts_count` INT NOT NULL DEFAULT 0,
  `upazilas_count` INT NOT NULL DEFAULT 0,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Districts (64 Districts)
CREATE TABLE `districts` (
  `id` VARCHAR(64) NOT NULL,
  `division_id` VARCHAR(32) NOT NULL,
  `name_bn` VARCHAR(100) NOT NULL,
  `name_en` VARCHAR(100) NOT NULL,
  `headquarters_bn` VARCHAR(100) NOT NULL,
  `headquarters_en` VARCHAR(100) NOT NULL,
  `latitude` DECIMAL(10,6) NOT NULL,
  `longitude` DECIMAL(10,6) NOT NULL,
  `area_sq_km` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  `population_2022` BIGINT NOT NULL DEFAULT 0,
  `portal_url` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_division` (`division_id`),
  CONSTRAINT `fk_districts_division` FOREIGN KEY (`division_id`) REFERENCES `divisions` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Upazilas
CREATE TABLE `upazilas` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `district_id` VARCHAR(64) NOT NULL,
  `name_bn` VARCHAR(100) NOT NULL,
  `name_en` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_district` (`district_id`),
  CONSTRAINT `fk_upazilas_district` FOREIGN KEY (`district_id`) REFERENCES `districts` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Government Agencies
CREATE TABLE `gov_agencies` (
  `id` VARCHAR(64) NOT NULL,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `short_code` VARCHAR(32) NOT NULL,
  `parent_ministry_bn` VARCHAR(255) NOT NULL,
  `parent_ministry_en` VARCHAR(255) NOT NULL,
  `type_bn` VARCHAR(100) NOT NULL,
  `type_en` VARCHAR(100) NOT NULL,
  `website` VARCHAR(255) NOT NULL,
  `address_bn` TEXT NOT NULL,
  `address_en` TEXT NOT NULL,
  `hotline` VARCHAR(64) NOT NULL,
  `email` VARCHAR(128) NOT NULL,
  `citizen_charter_url` VARCHAR(255) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Service Categories
CREATE TABLE `service_categories` (
  `id` VARCHAR(32) NOT NULL,
  `name_bn` VARCHAR(100) NOT NULL,
  `name_en` VARCHAR(100) NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Citizen Services
CREATE TABLE `citizen_services` (
  `id` VARCHAR(64) NOT NULL,
  `slug` VARCHAR(128) NOT NULL UNIQUE,
  `category_id` VARCHAR(32) NOT NULL,
  `agency_id` VARCHAR(64) NOT NULL,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `description_bn` TEXT NOT NULL,
  `description_en` TEXT NOT NULL,
  `eligibility_json` JSON NOT NULL,
  `documents_json` JSON NOT NULL,
  `procedure_steps_json` JSON NOT NULL,
  `official_fee_bn` VARCHAR(255) NOT NULL,
  `official_fee_en` VARCHAR(255) NOT NULL,
  `official_timeline_bn` VARCHAR(255) NOT NULL,
  `official_timeline_en` VARCHAR(255) NOT NULL,
  `official_portal_url` VARCHAR(255) NOT NULL,
  `helpline` VARCHAR(64) NOT NULL,
  `source_name` VARCHAR(255) NOT NULL,
  `source_url` VARCHAR(255) NOT NULL,
  `last_verified_date` DATE NOT NULL,
  `verification_status` ENUM('verified', 'updated', 'under_review') NOT NULL DEFAULT 'verified',
  PRIMARY KEY (`id`),
  KEY `idx_cat` (`category_id`),
  KEY `idx_agency` (`agency_id`),
  CONSTRAINT `fk_service_category` FOREIGN KEY (`category_id`) REFERENCES `service_categories` (`id`),
  CONSTRAINT `fk_service_agency` FOREIGN KEY (`agency_id`) REFERENCES `gov_agencies` (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Public Statistics Metrics (BBS)
CREATE TABLE `statistics_metrics` (
  `id` VARCHAR(64) NOT NULL,
  `indicator_bn` VARCHAR(255) NOT NULL,
  `indicator_en` VARCHAR(255) NOT NULL,
  `category` ENUM('demographic', 'economic', 'education', 'agriculture', 'health') NOT NULL,
  `metric_value` VARCHAR(128) NOT NULL,
  `unit_bn` VARCHAR(100) NOT NULL,
  `unit_en` VARCHAR(100) NOT NULL,
  `reference_year` VARCHAR(64) NOT NULL,
  `source` VARCHAR(255) NOT NULL,
  `source_url` VARCHAR(255) NOT NULL,
  `details_bn` TEXT NOT NULL,
  `details_en` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Public Notices & Circulars
CREATE TABLE `public_notices` (
  `id` VARCHAR(64) NOT NULL,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `publisher_bn` VARCHAR(255) NOT NULL,
  `publisher_en` VARCHAR(255) NOT NULL,
  `category` ENUM('circular', 'recruitment', 'tender', 'gazette', 'holiday') NOT NULL,
  `publish_date` DATE NOT NULL,
  `deadline` DATE DEFAULT NULL,
  `reference_no` VARCHAR(128) NOT NULL,
  `official_doc_url` VARCHAR(255) NOT NULL,
  `source_url` VARCHAR(255) NOT NULL,
  `summary_bn` TEXT NOT NULL,
  `summary_en` TEXT NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_notice_date` (`publish_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Correction Reports
CREATE TABLE `correction_reports` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `entity_type` VARCHAR(64) NOT NULL,
  `entity_title` VARCHAR(255) NOT NULL,
  `reported_error` TEXT NOT NULL,
  `suggested_correction` TEXT NOT NULL,
  `reporter_contact` VARCHAR(128) DEFAULT NULL,
  `submitted_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `status` ENUM('pending', 'audited', 'rejected') NOT NULL DEFAULT 'pending',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Audit Logs
CREATE TABLE `audit_logs` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `target_entity` VARCHAR(128) NOT NULL,
  `entity_name` VARCHAR(255) NOT NULL,
  `action` ENUM('verified', 'updated', 'audited') NOT NULL,
  `auditor` VARCHAR(128) NOT NULL,
  `timestamp` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `notes` TEXT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Seed Data: Service Categories
INSERT INTO `service_categories` (`id`, `name_bn`, `name_en`) VALUES
('nid', 'এনআইডি ও পরিচয়', 'NID & Identity'),
('passport', 'পাসপোর্ট ও ভ্রমণ', 'Passport & Travel'),
('birth_death', 'জন্ম ও মৃত্যু নিবন্ধন', 'Birth & Death'),
('land', 'ভূমি ও দলিল সেবা', 'Land Records'),
('tax_revenue', 'আয়কর ও রাজস্ব', 'Tax & Revenue'),
('transport', 'পরিবহন ও বিআরটিএ', 'Transport & BRTA'),
('education', 'শিক্ষা ও পরীক্ষা', 'Education'),
('healthcare', 'স্বাস্থ্য ও চিকিৎসা', 'Healthcare'),
('utility', 'জরুরি সেবা ও হটলাইন', 'Emergency & Utility'),
('agriculture', 'কৃষি ও মৎস্য-প্রাণিসম্পদ', 'Agriculture'),
('recruitment', 'সরকারি নিয়োগ', 'Govt Recruitment'),
('tenders', 'দরপত্র ও প্রকিউরমেন্ট', 'e-GP Tenders');

-- Seed Data: 8 Divisions
INSERT INTO `divisions` (`id`, `name_bn`, `name_en`, `headquarters_bn`, `headquarters_en`, `area_sq_km`, `population_2022`, `latitude`, `longitude`, `districts_count`, `upazilas_count`) VALUES
('dhaka', 'ঢাকা', 'Dhaka', 'ঢাকা', 'Dhaka', 20593.74, 44215107, 23.810300, 90.412500, 13, 93),
('chattogram', 'চট্টগ্রাম', 'Chattogram', 'চট্টগ্রাম', 'Chattogram', 33908.55, 33202326, 22.356900, 91.783200, 11, 103),
('rajshahi', 'রাজশাহী', 'Rajshahi', 'রাজশাহী', 'Rajshahi', 18153.08, 20353119, 24.363600, 88.624100, 8, 67),
('khulna', 'খুলনা', 'Khulna', 'খুলনা', 'Khulna', 22284.22, 17416645, 22.845600, 89.540300, 10, 59),
('barishal', 'বরিশাল', 'Barishal', 'বরিশাল', 'Barishal', 13225.20, 9100102, 22.701000, 90.353500, 6, 42),
('sylhet', 'সিলেট', 'Sylhet', 'সিলেট', 'Sylhet', 12635.22, 11034863, 24.894900, 91.868700, 4, 41),
('rangpur', 'রংপুর', 'Rangpur', 'রংপুর', 'Rangpur', 16184.99, 17610956, 25.743900, 89.275200, 8, 58),
('mymensingh', 'ময়মনসিংহ', 'Mymensingh', 'ময়মনসিংহ', 'Mymensingh', 10584.06, 12225498, 24.747100, 90.420300, 4, 35);
