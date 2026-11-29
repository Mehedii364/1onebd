-- =====================================================================
-- ONEBD: Bangladesh Government, Parliament & Election Intelligence System
-- Database Schema: Normalized MySQL 8.x / MariaDB (PHP 8.2 & PDO compatible)
-- Developer: Md. Mehedi Hasan (Mehedi364)
-- =====================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- 1. GOVERNMENT TERMS & CONSTITUTIONAL PERIODS
CREATE TABLE IF NOT EXISTS `government_terms` (
  `id` VARCHAR(64) PRIMARY KEY,
  `term_number` INT NOT NULL,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `system_type` ENUM('parliamentary', 'presidential', 'caretaker', 'interim') NOT NULL DEFAULT 'parliamentary',
  `start_date` DATE NOT NULL,
  `end_date` DATE NULL,
  `is_active` TINYINT(1) NOT NULL DEFAULT 0,
  `head_of_state_bn` VARCHAR(255) NOT NULL,
  `head_of_gov_bn` VARCHAR(255) NOT NULL,
  `description_bn` TEXT NULL,
  `description_en` TEXT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. NATIONAL PARLIAMENTS (জাতীয় সংসদ পরিক্রমা)
CREATE TABLE IF NOT EXISTS `parliaments` (
  `id` VARCHAR(64) PRIMARY KEY,
  `parliament_number` INT NOT NULL UNIQUE,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `election_date` DATE NULL,
  `first_sitting_date` DATE NULL,
  `dissolution_date` DATE NULL,
  `total_seats` INT NOT NULL DEFAULT 350,
  `general_seats` INT NOT NULL DEFAULT 300,
  `reserved_women_seats` INT NOT NULL DEFAULT 50,
  `speaker_name_bn` VARCHAR(255) NULL,
  `deputy_speaker_name_bn` VARCHAR(255) NULL,
  `leader_of_house_bn` VARCHAR(255) NULL,
  `leader_of_opposition_bn` VARCHAR(255) NULL,
  `status` ENUM('active', 'dissolved', 'upcoming_roadmap') NOT NULL DEFAULT 'dissolved',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. PERSONS (ব্যক্তি প্রোফাইল ও পরিচিতি)
CREATE TABLE IF NOT EXISTS `persons` (
  `id` VARCHAR(64) PRIMARY KEY,
  `full_name_bn` VARCHAR(255) NOT NULL,
  `full_name_en` VARCHAR(255) NOT NULL,
  `birth_date` DATE NULL,
  `gender` ENUM('male', 'female', 'other') DEFAULT 'male',
  `education_bn` VARCHAR(255) NULL,
  `profession_bn` VARCHAR(255) NULL,
  `home_district_bn` VARCHAR(100) NULL,
  `home_district_en` VARCHAR(100) NULL,
  `official_bio_bn` TEXT NULL,
  `official_bio_en` TEXT NULL,
  `photo_url` VARCHAR(500) NULL,
  `verification_status` ENUM('DRAFT', 'PENDING_VERIFICATION', 'VERIFIED', 'PUBLISHED', 'REJECTED', 'ARCHIVED') NOT NULL DEFAULT 'VERIFIED',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_person_name` (`full_name_bn`, `full_name_en`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. PERSON ALIASES & OTHER NAMES
CREATE TABLE IF NOT EXISTS `person_aliases` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `person_id` VARCHAR(64) NOT NULL,
  `alias_bn` VARCHAR(255) NOT NULL,
  `alias_en` VARCHAR(255) NULL,
  `alias_type` VARCHAR(50) DEFAULT 'honorific',
  FOREIGN KEY (`person_id`) REFERENCES `persons`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. MINISTRIES & DIVISIONS (মন্ত্রণালয় ও বিভাগ)
CREATE TABLE IF NOT EXISTS `ministries` (
  `id` VARCHAR(64) PRIMARY KEY,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `short_code` VARCHAR(50) NOT NULL UNIQUE,
  `secretariat_building` VARCHAR(100) NULL,
  `official_website` VARCHAR(255) NULL,
  `official_email` VARCHAR(150) NULL,
  `hotline_phone` VARCHAR(50) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `ministry_divisions` (
  `id` VARCHAR(64) PRIMARY KEY,
  `ministry_id` VARCHAR(64) NOT NULL,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `senior_secretary_bn` VARCHAR(255) NULL,
  `official_website` VARCHAR(255) NULL,
  FOREIGN KEY (`ministry_id`) REFERENCES `ministries`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. POSITIONS & APPOINTMENTS (পদবী ও নিযুক্তি)
CREATE TABLE IF NOT EXISTS `positions` (
  `id` VARCHAR(64) PRIMARY KEY,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `category` ENUM('constitutional', 'executive_minister', 'judicial', 'civil_service', 'legislative', 'local_gov') NOT NULL,
  `rank_order` INT NOT NULL DEFAULT 100
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `appointments` (
  `id` VARCHAR(64) PRIMARY KEY,
  `person_id` VARCHAR(64) NOT NULL,
  `position_id` VARCHAR(64) NOT NULL,
  `ministry_id` VARCHAR(64) NULL,
  `portfolio_bn` VARCHAR(255) NULL,
  `portfolio_en` VARCHAR(255) NULL,
  `appointment_date` DATE NOT NULL,
  `resignation_date` DATE NULL,
  `is_acting` TINYINT(1) NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `gazette_reference` VARCHAR(255) NULL,
  `source_url` VARCHAR(500) NULL,
  `verification_status` ENUM('DRAFT', 'PENDING_VERIFICATION', 'VERIFIED', 'PUBLISHED', 'REJECTED') NOT NULL DEFAULT 'VERIFIED',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`person_id`) REFERENCES `persons`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`position_id`) REFERENCES `positions`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. POLITICAL PARTIES (রাজনৈতিক দল)
CREATE TABLE IF NOT EXISTS `political_parties` (
  `id` VARCHAR(64) PRIMARY KEY,
  `party_code` VARCHAR(50) NOT NULL UNIQUE,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `electoral_symbol_bn` VARCHAR(100) NOT NULL,
  `electoral_symbol_en` VARCHAR(100) NOT NULL,
  `registration_number` VARCHAR(50) NULL,
  `registration_date` DATE NULL,
  `central_office_address_bn` VARCHAR(300) NULL,
  `party_chief_bn` VARCHAR(255) NULL,
  `secretary_general_bn` VARCHAR(255) NULL,
  `official_website` VARCHAR(255) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. PARLIAMENTARY CONSTITUENCIES (৩০০ সংসদীয় আসন)
CREATE TABLE IF NOT EXISTS `constituencies` (
  `id` VARCHAR(64) PRIMARY KEY,
  `seat_number` INT NOT NULL UNIQUE,
  `seat_code` VARCHAR(50) NOT NULL,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `division_bn` VARCHAR(100) NOT NULL,
  `division_en` VARCHAR(100) NOT NULL,
  `district_bn` VARCHAR(100) NOT NULL,
  `district_en` VARCHAR(100) NOT NULL,
  `covered_upazilas_bn` TEXT NOT NULL,
  `covered_upazilas_en` TEXT NOT NULL,
  `total_voters` INT NOT NULL DEFAULT 0,
  `returning_officer_bn` VARCHAR(255) NULL,
  `office_phone` VARCHAR(50) NULL,
  `office_email` VARCHAR(150) NULL,
  `status_2026` ENUM('valid_final', 'delimitation_review') NOT NULL DEFAULT 'valid_final',
  INDEX `idx_constituency_seat` (`seat_number`),
  INDEX `idx_constituency_dist` (`district_bn`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. PARLIAMENT MEMBERS (সংসদ সদস্য রেকর্ড)
CREATE TABLE IF NOT EXISTS `parliament_members` (
  `id` VARCHAR(64) PRIMARY KEY,
  `parliament_id` VARCHAR(64) NOT NULL,
  `constituency_id` VARCHAR(64) NOT NULL,
  `person_id` VARCHAR(64) NOT NULL,
  `party_id` VARCHAR(64) NULL,
  `is_independent` TINYINT(1) NOT NULL DEFAULT 0,
  `oath_date` DATE NULL,
  `status` ENUM('active', 'resigned', 'vacant', 'unseated', 'former') NOT NULL DEFAULT 'active',
  `term_bn` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`parliament_id`) REFERENCES `parliaments`(`id`),
  FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`),
  FOREIGN KEY (`person_id`) REFERENCES `persons`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. PARLIAMENTARY COMMITTEES (সংসদীয় স্থায়ী ও বিশেষ কমিটি)
CREATE TABLE IF NOT EXISTS `parliamentary_committees` (
  `id` VARCHAR(64) PRIMARY KEY,
  `parliament_id` VARCHAR(64) NOT NULL,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `committee_type` ENUM('standing_ministry', 'financial', 'inquiry', 'special') NOT NULL DEFAULT 'standing_ministry',
  `chairman_person_id` VARCHAR(64) NULL,
  `mandate_bn` TEXT NULL,
  FOREIGN KEY (`parliament_id`) REFERENCES `parliaments`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `committee_members` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `committee_id` VARCHAR(64) NOT NULL,
  `person_id` VARCHAR(64) NOT NULL,
  `member_role` ENUM('chairman', 'member', 'secretary_ex_officio') NOT NULL DEFAULT 'member',
  FOREIGN KEY (`committee_id`) REFERENCES `parliamentary_committees`(`id`),
  FOREIGN KEY (`person_id`) REFERENCES `persons`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. CONSTITUTIONAL & STATUTORY INSTITUTIONS (সাংবিধানিক প্রতিষ্ঠান)
CREATE TABLE IF NOT EXISTS `institutions` (
  `id` VARCHAR(64) PRIMARY KEY,
  `name_bn` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NOT NULL,
  `constitutional_status` ENUM('constitutional', 'statutory_commission', 'regulatory_board') NOT NULL,
  `article_reference` VARCHAR(100) NULL,
  `head_title_bn` VARCHAR(255) NOT NULL,
  `current_head_name_bn` VARCHAR(255) NOT NULL,
  `office_address_bn` VARCHAR(300) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `website` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. GOVERNMENT OFFICIALS & FIELD ADMINISTRATION (সরকারি কর্মকর্তা ও মাঠ প্রশাসন)
CREATE TABLE IF NOT EXISTS `government_officials` (
  `id` VARCHAR(64) PRIMARY KEY,
  `official_name_bn` VARCHAR(255) NOT NULL,
  `official_name_en` VARCHAR(255) NOT NULL,
  `designation_level` ENUM('senior_secretary', 'secretary', 'additional_secretary', 'joint_secretary', 'deputy_secretary', 'divisional_commissioner', 'deputy_commissioner', 'uno', 'ac_land') NOT NULL,
  `designation_title_bn` VARCHAR(255) NOT NULL,
  `designation_title_en` VARCHAR(255) NOT NULL,
  `cadre_service` VARCHAR(100) DEFAULT 'BCS (Administration)',
  `current_posting_location_bn` VARCHAR(255) NOT NULL,
  `current_posting_location_en` VARCHAR(255) NOT NULL,
  `division_bn` VARCHAR(100) NOT NULL,
  `district_bn` VARCHAR(100) NOT NULL,
  `office_address_bn` VARCHAR(300) NOT NULL,
  `office_phone` VARCHAR(50) NOT NULL,
  `office_email` VARCHAR(150) NOT NULL,
  `joining_date_current_post` DATE NULL,
  `verification_status` ENUM('VERIFIED', 'PENDING_VERIFICATION') NOT NULL DEFAULT 'VERIFIED',
  `verified_source_url` VARCHAR(500) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_official_level` (`designation_level`),
  INDEX `idx_official_dist` (`district_bn`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. ELECTIONS & REFERENDUMS (জাতীয় ও স্থানীয় নির্বাচন পরিক্রমা)
CREATE TABLE IF NOT EXISTS `elections` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_type` ENUM('national_parliament', 'city_corporation', 'upazila_parishad', 'pourashava', 'union_parishad', 'by_election', 'referendum') NOT NULL,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `polling_date` DATE NOT NULL,
  `status` ENUM('scheduled', 'completed', 'cancelled') NOT NULL DEFAULT 'completed',
  `chief_election_commissioner_bn` VARCHAR(255) NULL,
  `total_registered_voters` INT NOT NULL DEFAULT 0,
  `total_votes_cast` INT NOT NULL DEFAULT 0,
  `turnout_percentage` DECIMAL(5,2) NULL,
  `official_gazette_url` VARCHAR(500) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. ELECTION CANDIDATES (নির্বাচনী প্রার্থী)
CREATE TABLE IF NOT EXISTS `candidates` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NOT NULL,
  `constituency_id` VARCHAR(64) NOT NULL,
  `person_id` VARCHAR(64) NOT NULL,
  `party_id` VARCHAR(64) NULL,
  `electoral_symbol_bn` VARCHAR(100) NOT NULL,
  `votes_received` INT NOT NULL DEFAULT 0,
  `is_winner` TINYINT(1) NOT NULL DEFAULT 0,
  `affidavit_url` VARCHAR(500) NULL,
  `tax_return_url` VARCHAR(500) NULL,
  FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`),
  FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`),
  FOREIGN KEY (`person_id`) REFERENCES `persons`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. POLLING CENTRES DIRECTORY (ভোটকেন্দ্র ডাটাবেজ)
CREATE TABLE IF NOT EXISTS `polling_centres` (
  `id` VARCHAR(64) PRIMARY KEY,
  `constituency_id` VARCHAR(64) NOT NULL,
  `centre_code` INT NOT NULL,
  `centre_name_bn` VARCHAR(255) NOT NULL,
  `centre_name_en` VARCHAR(255) NOT NULL,
  `division_bn` VARCHAR(100) NOT NULL,
  `district_bn` VARCHAR(100) NOT NULL,
  `upazila_bn` VARCHAR(100) NOT NULL,
  `union_or_ward_bn` VARCHAR(100) NOT NULL,
  `total_voters` INT NOT NULL DEFAULT 0,
  `male_booths` INT NOT NULL DEFAULT 0,
  `female_booths` INT NOT NULL DEFAULT 0,
  `presiding_officer_title_bn` VARCHAR(255) NULL,
  `is_accessible_disability` TINYINT(1) NOT NULL DEFAULT 1,
  FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. ELECTION RESULTS ARCHIVE (ফলাফল সংরক্ষণাগার)
CREATE TABLE IF NOT EXISTS `election_results` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NOT NULL,
  `constituency_id` VARCHAR(64) NOT NULL,
  `total_electors` INT NOT NULL,
  `votes_cast` INT NOT NULL,
  `valid_votes` INT NOT NULL,
  `rejected_votes` INT NOT NULL DEFAULT 0,
  `turnout_pct` DECIMAL(5,2) NOT NULL,
  `winning_candidate_name_bn` VARCHAR(255) NOT NULL,
  `winning_party_bn` VARCHAR(255) NOT NULL,
  `winning_votes` INT NOT NULL,
  `runner_up_name_bn` VARCHAR(255) NOT NULL,
  `runner_up_party_bn` VARCHAR(255) NOT NULL,
  `runner_up_votes` INT NOT NULL,
  `victory_margin` INT NOT NULL,
  `published_gazette_url` VARCHAR(500) NULL,
  `verified_date` DATE NOT NULL,
  FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`),
  FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 17. GOVERNMENT NOTICES & OFFICIAL GAZETTES (গেজেট ও প্রজ্ঞাপন)
CREATE TABLE IF NOT EXISTS `government_notices` (
  `id` VARCHAR(64) PRIMARY KEY,
  `memo_number` VARCHAR(150) NOT NULL UNIQUE,
  `title_bn` VARCHAR(300) NOT NULL,
  `title_en` VARCHAR(300) NOT NULL,
  `issuing_authority_bn` VARCHAR(255) NOT NULL,
  `category` ENUM('appointment', 'transfer', 'election_notification', 'gazette', 'policy_rule') NOT NULL,
  `published_date` DATE NOT NULL,
  `effective_date` DATE NULL,
  `gazette_pdf_url` VARCHAR(500) NOT NULL,
  `verified_source_url` VARCHAR(500) NOT NULL,
  `verification_status` ENUM('DRAFT', 'PENDING_VERIFICATION', 'VERIFIED', 'PUBLISHED') NOT NULL DEFAULT 'PUBLISHED',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 18. DATA VERIFICATION & AUDIT LOGS (তথ্য যাচাই ও অডিট লগ)
CREATE TABLE IF NOT EXISTS `data_verification_logs` (
  `id` VARCHAR(64) PRIMARY KEY,
  `entity_table` VARCHAR(100) NOT NULL,
  `record_id` VARCHAR(64) NOT NULL,
  `source_name` VARCHAR(255) NOT NULL,
  `source_url` VARCHAR(500) NOT NULL,
  `source_document_ref` VARCHAR(255) NULL,
  `verification_status` ENUM('DRAFT', 'PENDING_VERIFICATION', 'VERIFIED', 'PUBLISHED', 'REJECTED', 'ARCHIVED') NOT NULL,
  `verified_by_user` VARCHAR(100) NOT NULL,
  `verification_notes` TEXT NULL,
  `verified_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================================
-- INITIAL SEED RECORDS: 2026 ROADMAP, PARLIAMENTS, CABINET, & INSTITUTIONS
-- =====================================================================

INSERT IGNORE INTO `government_terms` (`id`, `term_number`, `title_bn`, `title_en`, `system_type`, `start_date`, `end_date`, `is_active`, `head_of_state_bn`, `head_of_gov_bn`, `description_bn`, `description_en`) VALUES
('term-13-roadmap', 13, 'ত্রয়োদশ জাতীয় সংসদ ও সংস্কার নির্বাহী পরিষদ ২০২৬', '13th Parliament & 2026 Executive Roadmap', 'interim', '2024-08-08', '2026-12-31', 1, 'মোঃ সাহাবুদ্দিন (রাষ্ট্রপতি)', 'ড. মুহাম্মদ ইউনূস (প্রধান উপদেষ্টা)', 'রাষ্ট্রীয় সংস্কার, নির্বাচনী রোডম্যাপ ও অবাধ সুষ্ঠু নির্বাচনের নির্বাহী নেতৃত্ব।', 'Executive leadership focused on democratic transition, good governance, and 2026 free elections.');

INSERT IGNORE INTO `parliaments` (`id`, `parliament_number`, `title_bn`, `title_en`, `election_date`, `first_sitting_date`, `dissolution_date`, `total_seats`, `general_seats`, `reserved_women_seats`, `speaker_name_bn`, `status`) VALUES
('parl-13-2026', 13, 'ত্রয়োদশ জাতীয় সংসদ (২০২৬ নির্বাচনী রোডম্যাপ)', '13th National Parliament (2026 Roadmap)', '2026-11-15', NULL, NULL, 350, 300, 50, 'প্রস্তাবিত আসন বিন্যাস', 'upcoming_roadmap'),
('parl-12', 12, 'দ্বাদশ জাতীয় সংসদ', '12th National Parliament', '2024-01-07', '2024-01-30', '2024-08-06', 350, 300, 50, 'ড. শিরীন শারমিন চৌধুরী (সাবেক)', 'dissolved'),
('parl-11', 11, 'একাদশ জাতীয় সংসদ', '11th National Parliament', '2018-12-30', '2019-01-30', '2024-01-10', 350, 300, 50, 'ড. শিরীন শারমিন চৌধুরী', 'dissolved');

INSERT IGNORE INTO `institutions` (`id`, `name_bn`, `name_en`, `constitutional_status`, `article_reference`, `head_title_bn`, `current_head_name_bn`, `office_address_bn`, `phone`, `website`) VALUES
('inst-ec', 'বাংলাদেশ নির্বাচন কমিশন', 'Bangladesh Election Commission', 'constitutional', 'অনুচ্ছেদ ১১৮', 'প্রধান নির্বাচন কমিশনার', 'নির্বাচন কমিশন সচিবালয়', 'নির্বাচন ভবন, প্লট- ই-১৪/জেড, আগারগাঁও, ঢাকা ১২০৭', '০২-৫৫০০৭৬০০', 'https://ecs.gov.bd/'),
('inst-sc', 'বাংলাদেশ সুপ্রিম কোর্ট', 'Supreme Court of Bangladesh', 'constitutional', 'অনুচ্ছেদ ৯৪', 'প্রধান বিচারপতি', 'বিচারপতি সৈয়দ রেফাত আহমেদ', 'হাইকোর্ট মাজার রোড, সেগুনবাগিচা, ঢাকা ১০০০', '০২-৯৫৬২৭৯১', 'https://supremecourt.gov.bd/'),
('inst-psc', 'বাংলাদেশ সরকারি কর্ম কমিশন (বিপিএসসি)', 'Bangladesh Public Service Commission', 'constitutional', 'অনুচ্ছেদ ১৩৭', 'চেয়ারম্যান', 'প্রফেসর ড. মোবাশ্বের মোনেম', 'বিপিএসসি ভবন, আগারগাঁও, শেরেবাংলা নগর, ঢাকা ১২০৭', '০২-৫৫০০৬৬০১', 'https://bpsc.gov.bd/'),
('inst-cag', 'ভারতের ও বাংলাদেশের মহাহিসাব নিরীক্ষক ও নিয়ন্ত্রক (সিএজি)', 'Comptroller and Auditor General of Bangladesh', 'constitutional', 'অনুচ্ছেদ ১২৭', 'মহাহিসাব নিরীক্ষক ও নিয়ন্ত্রক', 'সিএজি কার্যালয়', 'অডিট ভবন, ৭ম তলা, সেগুনবাগিচা, ঢাকা ১০০০', '০২-৮৩১৮০৫১', 'https://cag.org.bd/'),
('inst-acc', 'দুর্নীতি দমন কমিশন (দুদক)', 'Anti-Corruption Commission (ACC)', 'statutory_commission', 'আইন ২০০৪', 'চেয়ারম্যান', 'দুদক সচিবালয়', 'দুদক ভবন, ১ সেগুনবাগিচা, ঢাকা ১০০০', '১০৬ (টোল-ফ্রি)', 'https://acc.org.bd/');
