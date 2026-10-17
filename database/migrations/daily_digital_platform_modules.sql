-- ====================================================================
-- ONEBD: Daily Digital Citizen Platform Database Migration
-- 25 New Production Features + 5 High-Leverage Capabilities
-- Compatible with MySQL 8.x / MariaDB 10.x (InfinityFree / cPanel)
-- Collation: utf8mb4_unicode_ci (Full Bengali Script Support)
-- Developer: Mehedi364
-- ====================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- 1. ONEBD Verify (Document Verification)
CREATE TABLE IF NOT EXISTS `onebd_verified_documents` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `reference_number` VARCHAR(100) NOT NULL UNIQUE,
  `document_type` VARCHAR(50) NOT NULL,
  `title_bn` VARCHAR(191) NOT NULL,
  `title_en` VARCHAR(191) NOT NULL,
  `issued_to_bn` VARCHAR(191) NOT NULL,
  `issued_to_en` VARCHAR(191) NOT NULL,
  `issuing_authority_bn` VARCHAR(191) NOT NULL,
  `issuing_authority_en` VARCHAR(191) NOT NULL,
  `issuing_date` DATE NOT NULL,
  `expiry_date` DATE NULL,
  `verification_status` ENUM('verified', 'pending', 'revoked') NOT NULL DEFAULT 'verified',
  `official_source_url` VARCHAR(255) NOT NULL,
  `digital_signature_hash` VARCHAR(128) NOT NULL,
  `verified_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. ONEBD Notice Feed
CREATE TABLE IF NOT EXISTS `onebd_notice_feed` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `source_org_bn` VARCHAR(191) NOT NULL,
  `source_org_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_bn` VARCHAR(100) NOT NULL,
  `publish_date` DATE NOT NULL,
  `reference_no` VARCHAR(100) NOT NULL,
  `summary_bn` TEXT NOT NULL,
  `summary_en` TEXT NOT NULL,
  `official_source_url` VARCHAR(255) NOT NULL,
  `is_urgent` TINYINT(1) DEFAULT 0,
  INDEX `idx_notice_cat_date` (`category`, `publish_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. ONEBD Result Portals
CREATE TABLE IF NOT EXISTS `onebd_result_portals` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `exam_name_bn` VARCHAR(191) NOT NULL,
  `exam_name_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_bn` VARCHAR(100) NOT NULL,
  `governing_body_bn` VARCHAR(191) NOT NULL,
  `governing_body_en` VARCHAR(191) NOT NULL,
  `result_published_date` VARCHAR(100) NOT NULL,
  `instructions_json` JSON NOT NULL,
  `official_result_url` VARCHAR(255) NOT NULL,
  `status` ENUM('published', 'upcoming', 'archived') NOT NULL DEFAULT 'published'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. ONEBD Queue Guides
CREATE TABLE IF NOT EXISTS `onebd_queue_guides` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `office_type_bn` VARCHAR(191) NOT NULL,
  `office_type_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `appointment_system` VARCHAR(50) NOT NULL,
  `token_booking_portal_url` VARCHAR(255) NULL,
  `counter_opening_time` VARCHAR(100) NOT NULL,
  `peak_hours_bn` VARCHAR(191) NOT NULL,
  `required_documents_json` JSON NOT NULL,
  `average_wait_time_bn` VARCHAR(100) NOT NULL,
  `tips_bn` TEXT NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. ONEBD Government Service Fee Rules
CREATE TABLE IF NOT EXISTS `onebd_fee_rules` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `service_id` VARCHAR(64) NOT NULL UNIQUE,
  `service_name_bn` VARCHAR(191) NOT NULL,
  `service_name_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `base_fee` DECIMAL(10,2) NOT NULL,
  `vat_rate_percent` DECIMAL(5,2) NOT NULL,
  `source_gazette_bn` VARCHAR(255) NOT NULL,
  `last_updated_date` DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. ONEBD Blood Connect (Voluntary Donor Network)
CREATE TABLE IF NOT EXISTS `onebd_blood_donors` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `full_name` VARCHAR(191) NOT NULL,
  `blood_group` ENUM('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-') NOT NULL,
  `division_id` VARCHAR(50) NOT NULL,
  `district_id` VARCHAR(50) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `upazila_name_bn` VARCHAR(100) NOT NULL,
  `contact_number` VARCHAR(50) NOT NULL,
  `last_donation_date` DATE NULL,
  `is_available` TINYINT(1) DEFAULT 1,
  `registered_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_blood_district` (`blood_group`, `district_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. ONEBD Verified Charities (NGO Affairs Bureau Verified)
CREATE TABLE IF NOT EXISTS `onebd_verified_charities` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `org_name_bn` VARCHAR(191) NOT NULL,
  `org_name_en` VARCHAR(191) NOT NULL,
  `ngoab_reg_number` VARCHAR(100) NOT NULL,
  `established_year` INT NOT NULL,
  `focus_areas_json` JSON NOT NULL,
  `operating_districts_json` JSON NOT NULL,
  `official_website_url` VARCHAR(255) NOT NULL,
  `verified_status` VARCHAR(50) NOT NULL DEFAULT 'ngoab_verified',
  `contact_phone` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. ONEBD Digital Library (Curriculum & Public Domain)
CREATE TABLE IF NOT EXISTS `onebd_digital_library` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `author_bn` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_bn` VARCHAR(100) NOT NULL,
  `publisher_bn` VARCHAR(191) NOT NULL,
  `language` VARCHAR(10) NOT NULL DEFAULT 'bn',
  `file_format` VARCHAR(10) NOT NULL DEFAULT 'PDF',
  `file_size_label` VARCHAR(50) NOT NULL,
  `download_url` VARCHAR(255) NOT NULL,
  `license_type` VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. ONEBD Educational Institutions (EIIN Sourced)
CREATE TABLE IF NOT EXISTS `onebd_institutions_eiin` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `eiin_number` VARCHAR(20) NOT NULL UNIQUE,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `type` VARCHAR(50) NOT NULL,
  `type_bn` VARCHAR(100) NOT NULL,
  `education_board` VARCHAR(100) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `upazila_name_bn` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `website` VARCHAR(255) NULL,
  `established_year` INT NOT NULL,
  INDEX `idx_eiin_name` (`eiin_number`, `name_bn`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. ONEBD Scholarships
CREATE TABLE IF NOT EXISTS `onebd_scholarships` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `program_title_bn` VARCHAR(255) NOT NULL,
  `program_title_en` VARCHAR(255) NOT NULL,
  `provider_org_bn` VARCHAR(191) NOT NULL,
  `target_level` VARCHAR(50) NOT NULL,
  `coverage_type` VARCHAR(50) NOT NULL,
  `coverage_type_bn` VARCHAR(100) NOT NULL,
  `application_deadline` DATE NOT NULL,
  `eligibility_json` JSON NOT NULL,
  `official_portal_url` VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. ONEBD Community Q&A Forum
CREATE TABLE IF NOT EXISTS `onebd_community_qa` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `question_bn` TEXT NOT NULL,
  `category` VARCHAR(100) NOT NULL,
  `author_name` VARCHAR(100) NOT NULL,
  `asked_date` DATE NOT NULL,
  `verified_answer_bn` TEXT NOT NULL,
  `answered_by` VARCHAR(100) NOT NULL,
  `upvotes` INT UNSIGNED NOT NULL DEFAULT 1,
  `official_reference_link` VARCHAR(255) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. ONEBD Open API Key Registry
CREATE TABLE IF NOT EXISTS `onebd_api_keys_registry` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `api_key` VARCHAR(64) NOT NULL UNIQUE,
  `developer_name` VARCHAR(191) NOT NULL,
  `developer_email` VARCHAR(191) NOT NULL,
  `rate_limit_per_minute` INT UNSIGNED DEFAULT 60,
  `is_active` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================================================================
-- SEED DATA INSERTION
-- ====================================================================

INSERT INTO `onebd_institutions_eiin` (`id`, `eiin_number`, `name_bn`, `name_en`, `type`, `type_bn`, `education_board`, `district_name_bn`, `upazila_name_bn`, `phone`, `website`, `established_year`) VALUES
('ins-001', '107977', 'ঢাকা কলেজ', 'Dhaka College', 'college', 'সরকারি কলেজ', 'ঢাকা শিক্ষা বোর্ড', 'ঢাকা', 'ধানমন্ডি', '০২-৯৬৬৮০৮০', 'https://dhakacollege.edu.bd/', 1841),
('ins-002', '108274', 'নটর ডেম কলেজ', 'Notre Dame College, Dhaka', 'college', 'বেসরকারি উচ্চ মাধ্যমিক কলেজ', 'ঢাকা শিক্ষা বোর্ড', 'ঢাকা', 'মতিঝিল', '০২-৭১৯২৩২৫', 'https://ndc.edu.bd/', 1949),
('ins-003', '121114', 'গাইবান্ধা সরকারি বালক উচ্চ বিদ্যালয়', 'Gaibandha Govt. Boys High School', 'school', 'সরকারি উচ্চ বিদ্যালয়', 'দিনাজপুর শিক্ষা বোর্ড', 'গাইবান্ধা', 'গাইবান্ধা সদর', '০৫৪১-৬১৬৮০', 'https://gghs.edu.bd/', 1885)
ON DUPLICATE KEY UPDATE `name_bn`=VALUES(`name_bn`);

INSERT INTO `onebd_blood_donors` (`id`, `full_name`, `blood_group`, `division_id`, `district_id`, `district_name_bn`, `upazila_name_bn`, `contact_number`, `last_donation_date`, `is_available`) VALUES
('bld-001', 'মো: তানভীর আহমেদ', 'O+', 'rangpur', 'gaibandha', 'গাইবান্ধা', 'গাইবান্ধা সদর', '০১৭১১-****২৪', '2025-11-10', 1),
('bld-002', 'আব্দুল্লাহ আল মামুন', 'A+', 'dhaka', 'dhaka', 'ঢাকা', 'মিরপুর', '০১৭২২-****৮৮', '2025-12-05', 1),
('bld-003', 'ফারজানা ইয়াসমিন', 'B+', 'rangpur', 'gaibandha', 'গাইবান্ধা', 'পলাশবাড়ী', '০১৮১৯-****১২', '2025-10-20', 1)
ON DUPLICATE KEY UPDATE `full_name`=VALUES(`full_name`);

SET FOREIGN_KEY_CHECKS = 1;
