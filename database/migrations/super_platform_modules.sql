-- ====================================================================
-- ONEBD: 15 Super Platform Production Modules Migration
-- Compatible with MySQL 8.x / MariaDB 10.x (InfinityFree / cPanel)
-- Collation: utf8mb4_unicode_ci (Full Bengali Script Support)
-- Developer: Mehedi364
-- ====================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- 1. ONEBD Citizen Wallet (Client-side encrypted reference table)
CREATE TABLE IF NOT EXISTS `onebd_wallet_documents` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_id` VARCHAR(64) NULL,
  `doc_type` ENUM('nid_smart', 'nid_regular', 'passport', 'driving_license', 'birth_certificate', 'tin_certificate', 'academic_certificate', 'covid_health_card', 'trade_license') NOT NULL,
  `title_bn` VARCHAR(191) NOT NULL,
  `title_en` VARCHAR(191) NOT NULL,
  `holder_name_bn` VARCHAR(191) NOT NULL,
  `holder_name_en` VARCHAR(191) NOT NULL,
  `document_number_masked` VARCHAR(100) NOT NULL,
  `issue_date` DATE NULL,
  `expiry_date` DATE NULL,
  `issuing_authority_bn` VARCHAR(191) NOT NULL,
  `issuing_authority_en` VARCHAR(191) NOT NULL,
  `is_verified_format` TINYINT(1) DEFAULT 1,
  `notes` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_user_doctype` (`user_id`, `doc_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. ONEBD Application Tracker
CREATE TABLE IF NOT EXISTS `onebd_application_trackings` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `tracking_number` VARCHAR(100) NOT NULL UNIQUE,
  `service_category` VARCHAR(50) NOT NULL,
  `service_name_bn` VARCHAR(191) NOT NULL,
  `service_name_en` VARCHAR(191) NOT NULL,
  `applicant_name` VARCHAR(191) NOT NULL,
  `submission_date` DATE NOT NULL,
  `expected_delivery_date` DATE NULL,
  `official_portal_url` VARCHAR(255) NOT NULL,
  `current_status` VARCHAR(50) NOT NULL DEFAULT 'submitted',
  `status_notes_bn` TEXT NOT NULL,
  `status_notes_en` TEXT NOT NULL,
  `milestones_json` JSON NOT NULL,
  `last_checked_date` DATE NOT NULL,
  `helpline` VARCHAR(20) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. ONEBD Civic Reports
CREATE TABLE IF NOT EXISTS `onebd_civic_reports` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `tracking_token` VARCHAR(64) NOT NULL UNIQUE,
  `title_bn` VARCHAR(191) NOT NULL,
  `title_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_bn` VARCHAR(100) NOT NULL,
  `category_en` VARCHAR(100) NOT NULL,
  `division_id` VARCHAR(50) NOT NULL,
  `district_id` VARCHAR(50) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `upazila_name_bn` VARCHAR(100) NOT NULL,
  `ward_or_union_bn` VARCHAR(100) NOT NULL,
  `specific_location_bn` VARCHAR(255) NOT NULL,
  `description_bn` TEXT NOT NULL,
  `severity` ENUM('low', 'medium', 'high', 'urgent') NOT NULL DEFAULT 'medium',
  `responsible_authority_bn` VARCHAR(191) NOT NULL,
  `responsible_authority_en` VARCHAR(191) NOT NULL,
  `status` ENUM('submitted', 'forwarded_to_authority', 'investigating', 'in_progress', 'resolved', 'rejected') NOT NULL DEFAULT 'submitted',
  `status_update_bn` TEXT NOT NULL,
  `upvotes` INT UNSIGNED NOT NULL DEFAULT 1,
  `reported_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `resolved_at` TIMESTAMP NULL,
  INDEX `idx_civic_district_status` (`district_id`, `status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. ONEBD Smart Routes
CREATE TABLE IF NOT EXISTS `onebd_smart_routes` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `from_city_bn` VARCHAR(100) NOT NULL,
  `from_city_en` VARCHAR(100) NOT NULL,
  `to_city_bn` VARCHAR(100) NOT NULL,
  `to_city_en` VARCHAR(100) NOT NULL,
  `distance_km` INT UNSIGNED NOT NULL,
  `total_duration_bn` VARCHAR(100) NOT NULL,
  `total_estimated_fare_bn` VARCHAR(100) NOT NULL,
  `route_highlights_bn` TEXT NOT NULL,
  `safety_advisory_bn` TEXT NOT NULL,
  `legs_json` JSON NOT NULL,
  `last_verified_date` DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. ONEBD Smart Reminders
CREATE TABLE IF NOT EXISTS `onebd_smart_reminders` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `title_bn` VARCHAR(191) NOT NULL,
  `title_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `due_date` DATE NOT NULL,
  `reminder_days_before` INT NOT NULL DEFAULT 7,
  `penalty_risk_bn` TEXT NULL,
  `official_renew_url` VARCHAR(255) NULL,
  `is_default_citizen_rule` TINYINT(1) DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. ONEBD Price Compare (TCB & DAM Sourced)
CREATE TABLE IF NOT EXISTS `onebd_commodity_prices` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `item_bn` VARCHAR(100) NOT NULL,
  `item_en` VARCHAR(100) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_bn` VARCHAR(100) NOT NULL,
  `unit_bn` VARCHAR(50) NOT NULL,
  `tcb_retail_min` DECIMAL(8,2) NOT NULL,
  `tcb_retail_max` DECIMAL(8,2) NOT NULL,
  `open_market_average` DECIMAL(8,2) NOT NULL,
  `price_trend` ENUM('stable', 'rising', 'falling') NOT NULL DEFAULT 'stable',
  `price_change_percent` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `source_org_bn` VARCHAR(191) NOT NULL,
  `source_url` VARCHAR(255) NOT NULL,
  `as_of_date` DATE NOT NULL,
  `market_notes_bn` TEXT NOT NULL,
  `verification_status` VARCHAR(20) NOT NULL DEFAULT 'verified',
  INDEX `idx_category_date` (`category`, `as_of_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. ONEBD Skills & Training Directory
CREATE TABLE IF NOT EXISTS `onebd_skills_training` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `course_title_bn` VARCHAR(191) NOT NULL,
  `course_title_en` VARCHAR(191) NOT NULL,
  `institute_bn` VARCHAR(191) NOT NULL,
  `institute_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `duration_bn` VARCHAR(100) NOT NULL,
  `fee_type` ENUM('free', 'stipend_provided', 'subsidized', 'paid') NOT NULL DEFAULT 'free',
  `fee_details_bn` VARCHAR(191) NOT NULL,
  `eligibility_bn` VARCHAR(191) NOT NULL,
  `circular_url` VARCHAR(255) NOT NULL,
  `contact_phone` VARCHAR(50) NOT NULL,
  `district_bn` VARCHAR(100) NOT NULL,
  `last_verified_date` DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. ONEBD Legal Aid Centers (NLASO 16430)
CREATE TABLE IF NOT EXISTS `onebd_legal_aid_centers` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `office_name_bn` VARCHAR(191) NOT NULL,
  `office_name_en` VARCHAR(191) NOT NULL,
  `division_id` VARCHAR(50) NOT NULL,
  `district_id` VARCHAR(50) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `location_details_bn` VARCHAR(255) NOT NULL,
  `helpline` VARCHAR(20) NOT NULL DEFAULT '16430',
  `office_phone` VARCHAR(50) NOT NULL,
  `focal_person_bn` VARCHAR(100) NOT NULL,
  `services_json` JSON NOT NULL,
  `official_portal_url` VARCHAR(255) NOT NULL,
  `last_verified_date` DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. ONEBD Utility Providers
CREATE TABLE IF NOT EXISTS `onebd_utility_providers` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `provider_name_bn` VARCHAR(191) NOT NULL,
  `provider_name_en` VARCHAR(191) NOT NULL,
  `type` ENUM('electricity', 'water', 'gas', 'telecom_internet') NOT NULL,
  `type_bn` VARCHAR(50) NOT NULL,
  `coverage_area_bn` VARCHAR(255) NOT NULL,
  `bill_check_url` VARCHAR(255) NOT NULL,
  `online_payment_url` VARCHAR(255) NOT NULL,
  `emergency_call_center` VARCHAR(50) NOT NULL,
  `recent_notice_bn` TEXT NULL,
  `last_verified_date` DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. ONEBD Tenders & Procurement
CREATE TABLE IF NOT EXISTS `onebd_tender_procurements` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `tender_id` VARCHAR(100) NOT NULL UNIQUE,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `procuring_entity_bn` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_bn` VARCHAR(100) NOT NULL,
  `closing_date` DATE NOT NULL,
  `district_bn` VARCHAR(100) NOT NULL,
  `estimated_budget_range_bn` VARCHAR(100) NOT NULL,
  `egp_url` VARCHAR(255) NOT NULL,
  `eligibility_criteria_bn` TEXT NOT NULL,
  `last_verified_date` DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. ONEBD Accessibility Facilities
CREATE TABLE IF NOT EXISTS `onebd_accessibility_facilities` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `facility_name_bn` VARCHAR(191) NOT NULL,
  `facility_name_en` VARCHAR(191) NOT NULL,
  `facility_type` VARCHAR(50) NOT NULL,
  `facility_type_bn` VARCHAR(100) NOT NULL,
  `division_id` VARCHAR(50) NOT NULL,
  `district_id` VARCHAR(50) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `address_bn` VARCHAR(255) NOT NULL,
  `wheelchair_ramp` TINYINT(1) NOT NULL DEFAULT 0,
  `elevator_available` TINYINT(1) NOT NULL DEFAULT 0,
  `tactile_paving` TINYINT(1) NOT NULL DEFAULT 0,
  `braille_signage` TINYINT(1) NOT NULL DEFAULT 0,
  `accessibility_rating` TINYINT UNSIGNED NOT NULL DEFAULT 3,
  `audit_notes_bn` TEXT NOT NULL,
  `last_audit_date` DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. ONEBD SME Business Guides
CREATE TABLE IF NOT EXISTS `onebd_sme_business_guides` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `title_bn` VARCHAR(191) NOT NULL,
  `title_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_bn` VARCHAR(100) NOT NULL,
  `summary_bn` TEXT NOT NULL,
  `steps_json` JSON NOT NULL,
  `estimated_cost_bn` VARCHAR(100) NOT NULL,
  `estimated_timeline_bn` VARCHAR(100) NOT NULL,
  `official_portal_url` VARCHAR(255) NOT NULL,
  `last_verified_date` DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. ONEBD Lost & Found Desk
CREATE TABLE IF NOT EXISTS `onebd_lost_and_found` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `token_number` VARCHAR(64) NOT NULL UNIQUE,
  `report_type` ENUM('lost', 'found') NOT NULL,
  `item_type` VARCHAR(50) NOT NULL,
  `title_bn` VARCHAR(191) NOT NULL,
  `masked_identifier` VARCHAR(100) NOT NULL,
  `district_id` VARCHAR(50) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `upazila_name_bn` VARCHAR(100) NOT NULL,
  `incident_location_bn` VARCHAR(255) NOT NULL,
  `incident_date` DATE NOT NULL,
  `description_bn` TEXT NOT NULL,
  `gd_number` VARCHAR(100) NULL,
  `thana_name_bn` VARCHAR(100) NULL,
  `contact_phone_masked` VARCHAR(50) NOT NULL,
  `status` ENUM('active', 'matched', 'resolved') NOT NULL DEFAULT 'active',
  `reported_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. ONEBD Data Intelligence Rules
CREATE TABLE IF NOT EXISTS `onebd_data_intelligence_rules` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `document_type_bn` VARCHAR(100) NOT NULL,
  `format_description_bn` TEXT NOT NULL,
  `regex_pattern` VARCHAR(191) NOT NULL,
  `sample_valid` VARCHAR(100) NOT NULL,
  `official_issuing_body_bn` VARCHAR(191) NOT NULL,
  `verification_portal_url` VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. ONEBD Citizen Support Tickets
CREATE TABLE IF NOT EXISTS `onebd_support_tickets` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `user_name` VARCHAR(191) NOT NULL,
  `user_email` VARCHAR(191) NOT NULL,
  `user_phone` VARCHAR(50) NOT NULL,
  `subject` VARCHAR(255) NOT NULL,
  `category` VARCHAR(50) NOT NULL DEFAULT 'general_inquiry',
  `priority` ENUM('low', 'medium', 'high', 'urgent') NOT NULL DEFAULT 'medium',
  `message` TEXT NOT NULL,
  `status` ENUM('open', 'in_progress', 'resolved', 'closed') NOT NULL DEFAULT 'open',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================================================================
-- SEED DATA INSERTION
-- ====================================================================

INSERT INTO `onebd_commodity_prices` (`id`, `item_bn`, `item_en`, `category`, `category_bn`, `unit_bn`, `tcb_retail_min`, `tcb_retail_max`, `open_market_average`, `price_trend`, `price_change_percent`, `source_org_bn`, `source_url`, `as_of_date`, `market_notes_bn`) VALUES
('prc-001', 'মিনিকেট / নাজিরশাইল চাল (উন্নত মান)', 'Miniket / Nazirshail Rice', 'rice', 'চাল', 'কেজি', 72.00, 80.00, 76.00, 'stable', 0.00, 'টিসিবি ও কৃষি বিপণন অধিদপ্তর (DAM)', 'https://tcb.gov.bd/', '2026-03-01', 'নতুন বোরো চাল বাজারে আসার পূর্বে সরবরাহ স্থিতিশীল।'),
('prc-002', 'সয়াবিন তেল (বোতলজাত)', 'Soybean Oil (Bottled)', 'oil', 'ভোজ্যতেল', 'লিটার', 165.00, 172.00, 168.00, 'stable', -1.20, 'বাণিজ্য মন্ত্রণালয় ও টিসিবি বাজারদর মনিটরিং সেল', 'https://tcb.gov.bd/', '2026-03-01', 'বাণিজ্য মন্ত্রণালয় নির্ধারিত MRP মূল্যের মধ্যে বিক্রিত।'),
('prc-003', 'দেশি পেঁয়াজ', 'Local Onion (Deshi)', 'vegetable', 'পেঁয়াজ ও মশলা', 'কেজি', 55.00, 65.00, 60.00, 'falling', -7.50, 'কৃষি বিপণন অধিদপ্তর (DAM) দৈনিক বুলেটিন', 'https://dam.gov.bd/', '2026-03-01', 'নতুন মৌসুমের পেঁয়াজের সরবরাহ বৃদ্ধি পাওয়ায় দাম নিম্নমুখী।')
ON DUPLICATE KEY UPDATE `as_of_date`=VALUES(`as_of_date`);

INSERT INTO `onebd_legal_aid_centers` (`id`, `office_name_bn`, `office_name_en`, `division_id`, `district_id`, `district_name_bn`, `location_details_bn`, `helpline`, `office_phone`, `focal_person_bn`, `services_json`, `official_portal_url`, `last_verified_date`) VALUES
('leg-001', 'জাতীয় আইনগত সহায়তা প্রদান সংস্থা (প্রধান কার্যালয় ও ১৬৪৩০)', 'National Legal Aid Services Organization', 'dhaka', 'dhaka', 'ঢাকা', '১৪৫, নিউ বেইলি রোড, ঢাকা-১০০০', '16430', '০২-৮৩৩৩১৪১', 'পরিচালক (যুগ্ম জেলা জজ)', '["২৪/৭ টোল ফ্রি আইনি পরামর্শ (১৬৪৩০)", "বিনামূল্যে সরকারি খরচে আইনজীবী নিয়োগ", "বিকল্প বিরোধ নিষ্পত্তি (ADR)"]', 'https://nlaso.gov.bd/', '2026-02-28'),
('leg-002', 'জেলা লিগ্যাল এইড অফিস, গাইবান্ধা', 'District Legal Aid Office, Gaibandha', 'rangpur', 'gaibandha', 'গাইবান্ধা', 'জেলা ও দায়রা জজ আদালত ভবন (দোতলা), গাইবান্ধা সদর', '16430', '০৫৪১-৬১৫৮২', 'জেলা লিগ্যাল এইড অফিসার', '["বিনামূল্যে দেওয়ানি ও ফৌজদারি প্যানেল আইনজীবী", "পারিবারিক দেনমোহর ও ভরণপোষণ সালিশি"]', 'https://nlaso.gaibandha.gov.bd/', '2026-02-28')
ON DUPLICATE KEY UPDATE `last_verified_date`=VALUES(`last_verified_date`);

SET FOREIGN_KEY_CHECKS = 1;
