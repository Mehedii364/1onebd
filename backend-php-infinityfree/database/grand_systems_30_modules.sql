-- ====================================================================
-- ONEBD: 30 Advanced & Future-Ready Grand System Production Modules
-- Compatible with MySQL 8.x / MariaDB 10.x (InfinityFree / cPanel)
-- Collation: utf8mb4_unicode_ci (Full Bengali Script Support)
-- Developer: Mehedi364 (Md. Mehedi Hasan)
-- ====================================================================

SET FOREIGN_KEY_CHECKS = 0;

-- 1. ONEBD Land & Property Guide (Module 26)
CREATE TABLE IF NOT EXISTS `onebd_land_property_guides` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `topic_bn` VARCHAR(255) NOT NULL,
  `topic_en` VARCHAR(255) NOT NULL,
  `category` ENUM('mutation', 'khatian_record', 'mouza_map', 'land_tax', 'registration') NOT NULL,
  `steps_json` JSON NOT NULL,
  `required_docs_json` JSON NOT NULL,
  `official_portal_url` VARCHAR(255) NOT NULL,
  `portal_name_bn` VARCHAR(191) NOT NULL,
  `tips_bn` TEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. ONEBD Life Events Guide (Module 27)
CREATE TABLE IF NOT EXISTS `onebd_life_events_guides` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `event_title_bn` VARCHAR(255) NOT NULL,
  `event_title_en` VARCHAR(255) NOT NULL,
  `event_type` ENUM('birth_registration', 'death_registration', 'marriage_registration', 'succession_warish', 'divorce_legal') NOT NULL,
  `authority_bn` VARCHAR(191) NOT NULL,
  `timeframe_limit_bn` VARCHAR(191) NOT NULL,
  `fees_bn` VARCHAR(191) NOT NULL,
  `steps_json` JSON NOT NULL,
  `required_docs_json` JSON NOT NULL,
  `portal_url` VARCHAR(255) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. ONEBD Passport & Visa Guide (Module 28)
CREATE TABLE IF NOT EXISTS `onebd_passport_visa_guides` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `pages_option` VARCHAR(50) NOT NULL,
  `fee_bn` VARCHAR(100) NOT NULL,
  `emergency_fee_bn` VARCHAR(100) NOT NULL,
  `required_documents_json` JSON NOT NULL,
  `official_apply_url` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. ONEBD Service Outage Map (Module 29)
CREATE TABLE IF NOT EXISTS `onebd_service_outages` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `service_type` ENUM('electricity', 'water', 'internet', 'gas') NOT NULL,
  `provider_name_bn` VARCHAR(191) NOT NULL,
  `district_id` VARCHAR(64) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `area_bn` VARCHAR(255) NOT NULL,
  `status` ENUM('active_outage', 'scheduled_maintenance', 'restored') NOT NULL DEFAULT 'active_outage',
  `start_time` TIMESTAMP NOT NULL,
  `expected_restore_time` TIMESTAMP NULL,
  `impact_scale` VARCHAR(50) NOT NULL,
  `official_notice_url` VARCHAR(255) NULL,
  `user_confirmation_count` INT NOT NULL DEFAULT 1,
  INDEX `idx_outage_lookup` (`district_id`, `service_type`, `status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. ONEBD Public Facilities Finder (Module 30)
CREATE TABLE IF NOT EXISTS `onebd_public_facilities` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `facility_type` VARCHAR(50) NOT NULL,
  `facility_type_bn` VARCHAR(100) NOT NULL,
  `name_bn` VARCHAR(191) NOT NULL,
  `name_en` VARCHAR(191) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `address_bn` TEXT NOT NULL,
  `operator_bn` VARCHAR(191) NOT NULL,
  `has_women_facility` TINYINT(1) DEFAULT 1,
  `has_disabled_access` TINYINT(1) DEFAULT 1,
  `operating_hours_bn` VARCHAR(100) NOT NULL,
  `fee_bn` VARCHAR(100) NOT NULL,
  INDEX `idx_facility_type` (`facility_type`, `district_name_bn`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. ONEBD Freelance Resources (Module 31)
CREATE TABLE IF NOT EXISTS `onebd_freelance_resources` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `platform_name` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `category_bn` VARCHAR(100) NOT NULL,
  `description_bn` TEXT NOT NULL,
  `accepted_payment_json` JSON NOT NULL,
  `skillsets_json` JSON NOT NULL,
  `official_url` VARCHAR(255) NOT NULL,
  `freelancer_id_supported` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. ONEBD Trade Suppliers (Module 32)
CREATE TABLE IF NOT EXISTS `onebd_trade_suppliers` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `company_name_bn` VARCHAR(191) NOT NULL,
  `company_name_en` VARCHAR(191) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `hub_location_bn` VARCHAR(255) NOT NULL,
  `district_name_bn` VARCHAR(100) NOT NULL,
  `products_supplied_json` JSON NOT NULL,
  `contact_person_bn` VARCHAR(100) NOT NULL,
  `phone` VARCHAR(50) NOT NULL,
  `trade_license_verified` TINYINT(1) DEFAULT 1,
  `minimum_order_qty_bn` VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. ONEBD Startup & Grants (Module 33)
CREATE TABLE IF NOT EXISTS `onebd_startup_grants` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `program_title_bn` VARCHAR(255) NOT NULL,
  `program_title_en` VARCHAR(255) NOT NULL,
  `offering_agency_bn` VARCHAR(191) NOT NULL,
  `fund_type` VARCHAR(50) NOT NULL,
  `amount_range_bn` VARCHAR(100) NOT NULL,
  `target_sectors_json` JSON NOT NULL,
  `application_deadline` VARCHAR(50) NOT NULL,
  `eligibility_json` JSON NOT NULL,
  `apply_url` VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. ONEBD Quotation RFQs (Module 34)
CREATE TABLE IF NOT EXISTS `onebd_quotation_rfqs` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `rfq_number` VARCHAR(50) NOT NULL UNIQUE,
  `title_bn` VARCHAR(255) NOT NULL,
  `category` VARCHAR(50) NOT NULL,
  `requested_by_district_bn` VARCHAR(100) NOT NULL,
  `quantity_or_scope_bn` TEXT NOT NULL,
  `deadline_date` DATE NOT NULL,
  `status` ENUM('open_for_bids', 'evaluating', 'awarded') NOT NULL DEFAULT 'open_for_bids',
  `budget_estimate_bn` VARCHAR(100) NOT NULL,
  `verification_badge` TINYINT(1) DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. ONEBD Citizen Legal Rights & Hotlines (Module 51)
CREATE TABLE IF NOT EXISTS `onebd_citizen_legal_rights` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `category` VARCHAR(50) NOT NULL,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `legal_act_bn` VARCHAR(255) NOT NULL,
  `remedy_steps_json` JSON NOT NULL,
  `hotline` VARCHAR(50) NOT NULL,
  `official_source_url` VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. ONEBD Hajj & Umrah Portal (Module 52)
CREATE TABLE IF NOT EXISTS `onebd_hajj_umrah_portal` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `title_bn` VARCHAR(255) NOT NULL,
  `service_type` VARCHAR(50) NOT NULL,
  `authority_bn` VARCHAR(191) NOT NULL,
  `required_documents_json` JSON NOT NULL,
  `official_portal_url` VARCHAR(255) NOT NULL,
  `key_instructions_json` JSON NOT NULL,
  `helpline` VARCHAR(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. ONEBD Overseas Remittance Channels (Module 53)
CREATE TABLE IF NOT EXISTS `onebd_remittance_channels` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `channel_name_bn` VARCHAR(191) NOT NULL,
  `channel_type` VARCHAR(50) NOT NULL,
  `incentive_percent` DECIMAL(4,2) NOT NULL DEFAULT 2.50,
  `processing_time_bn` VARCHAR(100) NOT NULL,
  `transfer_guide_json` JSON NOT NULL,
  `anti_hundi_warning_bn` TEXT NOT NULL,
  `official_portal_url` VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. ONEBD Krishi & Agro Desk (Module 54)
CREATE TABLE IF NOT EXISTS `onebd_krishi_advisories` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `crop_name_bn` VARCHAR(100) NOT NULL,
  `season_type` VARCHAR(50) NOT NULL,
  `common_diseases_json` JSON NOT NULL,
  `organic_remedies_json` JSON NOT NULL,
  `fertilizer_dose_guideline_bn` TEXT NOT NULL,
  `krishi_call_center_no` VARCHAR(20) NOT NULL DEFAULT '16123',
  `source_authority_bn` VARCHAR(191) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. ONEBD Universal Pension Desk (Module 55)
CREATE TABLE IF NOT EXISTS `onebd_pension_desk` (
  `id` VARCHAR(64) NOT NULL PRIMARY KEY,
  `scheme_name_bn` VARCHAR(191) NOT NULL,
  `scheme_name_en` VARCHAR(191) NOT NULL,
  `target_beneficiaries_bn` TEXT NOT NULL,
  `monthly_deposit_tiers_json` JSON NOT NULL,
  `eligible_age_range_bn` VARCHAR(100) NOT NULL,
  `benefits_summary_bn` TEXT NOT NULL,
  `official_enrollment_url` VARCHAR(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
