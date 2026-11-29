-- =============================================================================
-- ONEBD: COMPLETE BANGLADESH ELECTION ECOSYSTEM (1973 - 2026+)
-- Database Schema: Normalized MySQL 8.x / MariaDB (PHP 8.2+ & PDO compatible)
-- Owner & Developer: Md. Mehedi Hasan (Mehedi364)
-- Primary Sources: ecs.gov.bd, parliament.gov.bd, cabinet.gov.bd, bangladesh.gov.bd
-- =============================================================================

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- 1. ELECTION TYPES
CREATE TABLE IF NOT EXISTS `election_types` (
  `id` VARCHAR(64) PRIMARY KEY,
  `code` VARCHAR(64) NOT NULL UNIQUE,
  `name_bn` VARCHAR(160) NOT NULL,
  `name_en` VARCHAR(160) NOT NULL,
  `scope_level` ENUM('national', 'constituency', 'district', 'city_corp', 'municipality', 'upazila', 'union') NOT NULL,
  `legal_authority_bn` VARCHAR(255) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 10,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. ELECTIONS MASTER REGISTRY
CREATE TABLE IF NOT EXISTS `elections` (
  `id` VARCHAR(64) PRIMARY KEY,
  `slug` VARCHAR(140) NOT NULL UNIQUE,
  `election_type_id` VARCHAR(64) NOT NULL,
  `parliament_number` INT NULL,
  `election_year` INT NOT NULL,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `geographical_scope_bn` VARCHAR(255) NOT NULL,
  `geographical_scope_en` VARCHAR(255) NOT NULL,
  `announcement_date` DATE NULL,
  `voting_date` DATE NULL,
  `total_seats_or_offices` INT NULL,
  `registered_voters` BIGINT NULL,
  `votes_cast` BIGINT NULL,
  `turnout_pct` DECIMAL(5,2) NULL,
  `status` ENUM('Scheduled','Nomination Open','Scrutiny','Withdrawal','Voting','Counting','Result Published','Gazette Published','Cancelled','Postponed','Historical Archive') NOT NULL DEFAULT 'Scheduled',
  `result_verification_level` ENUM('provisional','unofficial_media','declared','gazetted') NOT NULL DEFAULT 'provisional',
  `summary_bn` TEXT NULL,
  `summary_en` TEXT NULL,
  `source_url` VARCHAR(500) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_elections_year_type` (`election_year`, `election_type_id`),
  INDEX `idx_elections_status` (`status`),
  CONSTRAINT `fk_elections_type` FOREIGN KEY (`election_type_id`) REFERENCES `election_types`(`id`) ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. ELECTION SCHEDULES (তফসিল)
CREATE TABLE IF NOT EXISTS `election_schedules` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NOT NULL,
  `stage_code` VARCHAR(64) NOT NULL,
  `stage_label_bn` VARCHAR(180) NOT NULL,
  `stage_label_en` VARCHAR(180) NOT NULL,
  `scheduled_date` DATE NOT NULL,
  `notes_bn` TEXT NULL,
  `is_completed` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uq_schedule_stage` (`election_id`, `stage_code`),
  CONSTRAINT `fk_schedule_election` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. POLITICAL PARTIES
CREATE TABLE IF NOT EXISTS `political_parties` (
  `id` VARCHAR(64) PRIMARY KEY,
  `slug` VARCHAR(140) NOT NULL UNIQUE,
  `party_code` VARCHAR(32) NOT NULL UNIQUE,
  `name_bn` VARCHAR(220) NOT NULL,
  `name_en` VARCHAR(220) NOT NULL,
  `historical_names_json` JSON NULL,
  `registration_number` VARCHAR(64) NULL,
  `registration_date` DATE NULL,
  `is_registered_ec` TINYINT(1) NOT NULL DEFAULT 1,
  `electoral_symbol_bn` VARCHAR(120) NOT NULL,
  `electoral_symbol_en` VARCHAR(120) NOT NULL,
  `leadership_president_bn` VARCHAR(180) NULL,
  `leadership_secretary_bn` VARCHAR(180) NULL,
  `headquarters_bn` VARCHAR(255) NULL,
  `website` VARCHAR(255) NULL,
  `founded_year` INT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_party_name` (`name_bn`, `name_en`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. CONSTITUENCIES (300 General Seats + Historical Delimitations)
CREATE TABLE IF NOT EXISTS `constituencies` (
  `id` VARCHAR(64) PRIMARY KEY,
  `slug` VARCHAR(120) NOT NULL UNIQUE,
  `seat_number` INT NOT NULL,
  `seat_code` VARCHAR(32) NOT NULL UNIQUE,
  `name_bn` VARCHAR(160) NOT NULL,
  `name_en` VARCHAR(160) NOT NULL,
  `district_bn` VARCHAR(100) NOT NULL,
  `district_en` VARCHAR(100) NOT NULL,
  `division_bn` VARCHAR(100) NOT NULL,
  `division_en` VARCHAR(100) NOT NULL,
  `current_mp_candidate_id` VARCHAR(64) NULL,
  `registered_voters_2026` BIGINT NULL,
  `polling_centres_count` INT NULL,
  `is_reserved_women` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_const_seat` (`seat_number`),
  INDEX `idx_const_geo` (`division_bn`, `district_bn`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. CONSTITUENCY BOUNDARY VERSIONS
CREATE TABLE IF NOT EXISTS `constituency_boundaries` (
  `id` VARCHAR(64) PRIMARY KEY,
  `constituency_id` VARCHAR(64) NOT NULL,
  `effective_year` INT NOT NULL,
  `parliament_number` INT NULL,
  `covered_areas_bn` TEXT NOT NULL,
  `covered_areas_en` TEXT NOT NULL,
  `gazette_ref` VARCHAR(200) NULL,
  `is_current` TINYINT(1) NOT NULL DEFAULT 1,
  INDEX `idx_boundary_const` (`constituency_id`, `effective_year`),
  CONSTRAINT `fk_boundary_const` FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. CANDIDATES MASTER IDENTITY (Non-duplicated person record)
CREATE TABLE IF NOT EXISTS `candidates` (
  `id` VARCHAR(64) PRIMARY KEY,
  `slug` VARCHAR(160) NOT NULL UNIQUE,
  `name_bn` VARCHAR(200) NOT NULL,
  `name_en` VARCHAR(200) NOT NULL,
  `photo_url` VARCHAR(500) NULL,
  `biography_bn` TEXT NULL,
  `biography_en` TEXT NULL,
  `education_bn` VARCHAR(255) NULL,
  `occupation_bn` VARCHAR(255) NULL,
  `public_phone` VARCHAR(64) NULL,
  `public_email` VARCHAR(150) NULL,
  `office_address_bn` VARCHAR(255) NULL,
  `home_district_bn` VARCHAR(100) NULL,
  `verified_source_ref` VARCHAR(500) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX `idx_cand_name` (`name_bn`, `name_en`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. ELECTION CANDIDATES (Per-election participation record)
CREATE TABLE IF NOT EXISTS `election_candidates` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NOT NULL,
  `candidate_id` VARCHAR(64) NOT NULL,
  `constituency_id` VARCHAR(64) NULL,
  `party_id` VARCHAR(64) NULL,
  `is_independent` TINYINT(1) NOT NULL DEFAULT 0,
  `symbol_bn` VARCHAR(120) NULL,
  `nomination_status` ENUM('submitted','valid','rejected','appeal_reinstated') NOT NULL DEFAULT 'valid',
  `scrutiny_status` ENUM('approved','rejected','pending') NOT NULL DEFAULT 'approved',
  `withdrawal_status` ENUM('active','withdrawn') NOT NULL DEFAULT 'active',
  `final_ballot_status` ENUM('contesting','withdrawn','rejected','uncontested') NOT NULL DEFAULT 'contesting',
  `votes_received` BIGINT NULL,
  `vote_percentage` DECIMAL(6,2) NULL,
  `result_position` INT NULL,
  `winning_status` ENUM('winner','defeated','independent_winner','independent_defeated','rejected','withdrawn','pending') NOT NULL DEFAULT 'pending',
  `gazette_reference` VARCHAR(255) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uq_elec_cand_seat` (`election_id`, `candidate_id`, `constituency_id`),
  INDEX `idx_ec_winning` (`election_id`, `winning_status`),
  CONSTRAINT `fk_ec_election` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ec_candidate` FOREIGN KEY (`candidate_id`) REFERENCES `candidates`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_ec_const` FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_ec_party` FOREIGN KEY (`party_id`) REFERENCES `political_parties`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. CANDIDATE PARTY HISTORY (Dated affiliation without overwriting history)
CREATE TABLE IF NOT EXISTS `candidate_party_history` (
  `id` VARCHAR(64) PRIMARY KEY,
  `candidate_id` VARCHAR(64) NOT NULL,
  `party_id` VARCHAR(64) NULL,
  `party_label_bn` VARCHAR(180) NOT NULL,
  `effective_from` DATE NOT NULL,
  `effective_to` DATE NULL,
  `election_id` VARCHAR(64) NULL,
  `notes_bn` TEXT NULL,
  INDEX `idx_cph_cand` (`candidate_id`, `effective_from`),
  CONSTRAINT `fk_cph_cand` FOREIGN KEY (`candidate_id`) REFERENCES `candidates`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_cph_party` FOREIGN KEY (`party_id`) REFERENCES `political_parties`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. ELECTION RESULTS (Constituency / Election Summary)
CREATE TABLE IF NOT EXISTS `election_results` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NOT NULL,
  `constituency_id` VARCHAR(64) NULL,
  `registered_voters` BIGINT NOT NULL DEFAULT 0,
  `total_ballots_cast` BIGINT NOT NULL DEFAULT 0,
  `valid_votes` BIGINT NOT NULL DEFAULT 0,
  `invalid_votes` BIGINT NOT NULL DEFAULT 0,
  `turnout_pct` DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  `winner_candidate_id` VARCHAR(64) NULL,
  `winner_party_id` VARCHAR(64) NULL,
  `winner_votes` BIGINT NULL,
  `runner_up_candidate_id` VARCHAR(64) NULL,
  `runner_up_votes` BIGINT NULL,
  `victory_margin` BIGINT NULL,
  `result_status` ENUM('provisional','unofficial','declared','gazetted') NOT NULL DEFAULT 'provisional',
  `official_sheet_url` VARCHAR(500) NULL,
  `gazette_url` VARCHAR(500) NULL,
  `published_date` DATE NULL,
  UNIQUE KEY `uq_result_elec_const` (`election_id`, `constituency_id`),
  CONSTRAINT `fk_res_election` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_res_const` FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. POLLING CENTRES
CREATE TABLE IF NOT EXISTS `polling_centres` (
  `id` VARCHAR(64) PRIMARY KEY,
  `constituency_id` VARCHAR(64) NOT NULL,
  `centre_code` INT NOT NULL,
  `centre_name_bn` VARCHAR(255) NOT NULL,
  `centre_name_en` VARCHAR(255) NULL,
  `upazila_bn` VARCHAR(120) NULL,
  `union_or_ward_bn` VARCHAR(150) NULL,
  `registered_voters` INT NOT NULL DEFAULT 0,
  `male_booths` INT NOT NULL DEFAULT 0,
  `female_booths` INT NOT NULL DEFAULT 0,
  `is_accessible` TINYINT(1) NOT NULL DEFAULT 1,
  INDEX `idx_pc_const` (`constituency_id`, `centre_code`),
  CONSTRAINT `fk_pc_const` FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. POLLING CENTRE RESULTS
CREATE TABLE IF NOT EXISTS `polling_centre_results` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NOT NULL,
  `polling_centre_id` VARCHAR(64) NOT NULL,
  `election_candidate_id` VARCHAR(64) NOT NULL,
  `votes_count` INT NOT NULL DEFAULT 0,
  `result_status` ENUM('provisional','unofficial','declared','gazetted') NOT NULL DEFAULT 'provisional',
  UNIQUE KEY `uq_pcr` (`election_id`, `polling_centre_id`, `election_candidate_id`),
  CONSTRAINT `fk_pcr_elec` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pcr_pc` FOREIGN KEY (`polling_centre_id`) REFERENCES `polling_centres`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_pcr_ec` FOREIGN KEY (`election_candidate_id`) REFERENCES `election_candidates`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. BY-ELECTIONS REGISTRY (Permanent By-Election History)
CREATE TABLE IF NOT EXISTS `by_elections` (
  `id` VARCHAR(64) PRIMARY KEY,
  `slug` VARCHAR(140) NOT NULL UNIQUE,
  `election_id` VARCHAR(64) NULL,
  `election_name_bn` VARCHAR(255) NOT NULL,
  `election_name_en` VARCHAR(255) NOT NULL,
  `election_type_scope` ENUM('parliamentary_by_election','local_by_election') NOT NULL DEFAULT 'parliamentary_by_election',
  `constituency_id` VARCHAR(64) NULL,
  `district_bn` VARCHAR(100) NOT NULL,
  `division_bn` VARCHAR(100) NOT NULL,
  `previous_officeholder_bn` VARCHAR(200) NOT NULL,
  `vacancy_date` DATE NULL,
  `vacancy_reason_bn` VARCHAR(255) NOT NULL,
  `announcement_date` DATE NULL,
  `nomination_deadline` DATE NULL,
  `scrutiny_date` DATE NULL,
  `appeal_deadline` DATE NULL,
  `withdrawal_deadline` DATE NULL,
  `symbol_allocation_date` DATE NULL,
  `voting_date` DATE NULL,
  `counting_date` DATE NULL,
  `polling_centres_count` INT NULL,
  `turnout_pct` DECIMAL(5,2) NULL,
  `winner_candidate_id` VARCHAR(64) NULL,
  `winner_name_bn` VARCHAR(200) NULL,
  `winner_party_bn` VARCHAR(160) NULL,
  `gazette_publication_ref` VARCHAR(255) NULL,
  `result_status` ENUM('provisional','unofficial_media','declared','gazetted') NOT NULL DEFAULT 'unofficial_media',
  `current_status` ENUM('Scheduled','Nomination Open','Scrutiny','Withdrawal','Voting','Counting','Result Published','Gazette Published','Cancelled','Postponed') NOT NULL DEFAULT 'Result Published',
  `source_url` VARCHAR(500) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_by_const` (`constituency_id`, `voting_date`),
  CONSTRAINT `fk_by_election` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE SET NULL,
  CONSTRAINT `fk_by_const` FOREIGN KEY (`constituency_id`) REFERENCES `constituencies`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. CANDIDATE AFFIDAVITS (হলফনামা)
CREATE TABLE IF NOT EXISTS `candidate_affidavits` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_candidate_id` VARCHAR(64) NOT NULL,
  `candidate_id` VARCHAR(64) NOT NULL,
  `election_id` VARCHAR(64) NOT NULL,
  `education_declared_bn` VARCHAR(255) NULL,
  `profession_declared_bn` VARCHAR(255) NULL,
  `annual_income_bdt` DECIMAL(16,2) NULL,
  `tax_paid_last_yr_bdt` DECIMAL(16,2) NULL,
  `annual_expenditure_bdt` DECIMAL(16,2) NULL,
  `criminal_cases_summary_bn` TEXT NULL,
  `submission_date` DATE NULL,
  `official_pdf_url` VARCHAR(500) NOT NULL,
  `verification_status` ENUM('DRAFT','PENDING_VERIFICATION','VERIFIED','PUBLISHED') NOT NULL DEFAULT 'VERIFIED',
  CONSTRAINT `fk_aff_ec` FOREIGN KEY (`election_candidate_id`) REFERENCES `election_candidates`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_aff_cand` FOREIGN KEY (`candidate_id`) REFERENCES `candidates`(`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_aff_elec` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. CANDIDATE ASSETS
CREATE TABLE IF NOT EXISTS `candidate_assets` (
  `id` VARCHAR(64) PRIMARY KEY,
  `affidavit_id` VARCHAR(64) NOT NULL,
  `asset_category` ENUM('movable','immovable','cash_bank','gold_ornaments','land_building','dependent_assets') NOT NULL,
  `description_bn` VARCHAR(255) NOT NULL,
  `declared_value_bdt` DECIMAL(16,2) NULL,
  CONSTRAINT `fk_asset_aff` FOREIGN KEY (`affidavit_id`) REFERENCES `candidate_affidavits`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. CANDIDATE LIABILITIES & LOANS
CREATE TABLE IF NOT EXISTS `candidate_liabilities` (
  `id` VARCHAR(64) PRIMARY KEY,
  `affidavit_id` VARCHAR(64) NOT NULL,
  `liability_type` ENUM('bank_loan','institutional_debt','personal_liability') NOT NULL,
  `institution_bn` VARCHAR(200) NOT NULL,
  `amount_bdt` DECIMAL(16,2) NULL,
  `repayment_status_bn` VARCHAR(120) NULL,
  CONSTRAINT `fk_liab_aff` FOREIGN KEY (`affidavit_id`) REFERENCES `candidate_affidavits`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 17. CANDIDATE ELECTION EXPENSES
CREATE TABLE IF NOT EXISTS `candidate_expenses` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_candidate_id` VARCHAR(64) NOT NULL,
  `expense_limit_bdt` DECIMAL(16,2) NOT NULL DEFAULT 2500000.00,
  `declared_spent_bdt` DECIMAL(16,2) NULL,
  `funding_sources_bn` TEXT NULL,
  `return_filed_date` DATE NULL,
  `ec_return_url` VARCHAR(500) NULL,
  CONSTRAINT `fk_exp_ec` FOREIGN KEY (`election_candidate_id`) REFERENCES `election_candidates`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 18. ELECTION GAZETTES
CREATE TABLE IF NOT EXISTS `election_gazettes` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NULL,
  `memo_number` VARCHAR(160) NOT NULL,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `issuing_authority_bn` VARCHAR(200) NOT NULL,
  `gazette_type` ENUM('schedule','candidate_list','result_gazette','by_election_order','postal_voting','delimitation') NOT NULL,
  `published_date` DATE NOT NULL,
  `document_url` VARCHAR(500) NOT NULL,
  `verification_status` ENUM('DRAFT','VERIFIED','PUBLISHED') NOT NULL DEFAULT 'PUBLISHED',
  CONSTRAINT `fk_gaz_elec` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 19. ELECTION DISPUTES & PETITIONS
CREATE TABLE IF NOT EXISTS `election_disputes` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NOT NULL,
  `constituency_id` VARCHAR(64) NULL,
  `case_reference` VARCHAR(160) NOT NULL,
  `petitioner_bn` VARCHAR(200) NOT NULL,
  `forum_bn` VARCHAR(200) NOT NULL,
  `summary_bn` TEXT NOT NULL,
  `filing_date` DATE NOT NULL,
  `dispute_status` ENUM('Pending Hearing','Recount Ordered','Dismissed','Seat Declared Vacant','Disposed') NOT NULL DEFAULT 'Pending Hearing',
  `source_url` VARCHAR(500) NULL,
  CONSTRAINT `fk_disp_elec` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 20. REFERENDUMS
CREATE TABLE IF NOT EXISTS `referendums` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NOT NULL,
  `referendum_year` INT NOT NULL,
  `title_bn` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NOT NULL,
  `question_bn` TEXT NOT NULL,
  `question_en` TEXT NOT NULL,
  `voting_date` DATE NULL,
  `status` VARCHAR(64) NOT NULL,
  CONSTRAINT `fk_ref_elec` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 21. REFERENDUM RESULTS
CREATE TABLE IF NOT EXISTS `referendum_results` (
  `id` VARCHAR(64) PRIMARY KEY,
  `referendum_id` VARCHAR(64) NOT NULL,
  `yes_votes` BIGINT NULL,
  `no_votes` BIGINT NULL,
  `yes_pct` DECIMAL(5,2) NULL,
  `no_pct` DECIMAL(5,2) NULL,
  `turnout_pct` DECIMAL(5,2) NULL,
  `result_status` ENUM('provisional','unofficial_media','declared','gazetted') NOT NULL DEFAULT 'provisional',
  `official_declaration_bn` TEXT NULL,
  `source_url` VARCHAR(500) NULL,
  CONSTRAINT `fk_refr_ref` FOREIGN KEY (`referendum_id`) REFERENCES `referendums`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 22. LOCAL ELECTION OFFICES (Separated strictly from National MPs)
CREATE TABLE IF NOT EXISTS `local_election_offices` (
  `id` VARCHAR(64) PRIMARY KEY,
  `election_id` VARCHAR(64) NULL,
  `local_body_type` ENUM('city_corporation','municipality','upazila_parishad','union_parishad','district_council') NOT NULL,
  `body_name_bn` VARCHAR(200) NOT NULL,
  `body_name_en` VARCHAR(200) NOT NULL,
  `office_role` ENUM('Mayor','Chairman','Councillor','Member') NOT NULL,
  `ward_or_area_bn` VARCHAR(160) NULL,
  `district_bn` VARCHAR(100) NOT NULL,
  `division_bn` VARCHAR(100) NOT NULL,
  `officeholder_name_bn` VARCHAR(200) NULL,
  `political_affiliation_bn` VARCHAR(160) NULL,
  `election_year` INT NOT NULL,
  `term_start` DATE NULL,
  `term_end` DATE NULL,
  `election_result_summary_bn` VARCHAR(255) NULL,
  `has_by_election` TINYINT(1) NOT NULL DEFAULT 0,
  `source_url` VARCHAR(500) NULL,
  INDEX `idx_local_type_dist` (`local_body_type`, `district_bn`),
  CONSTRAINT `fk_local_elec` FOREIGN KEY (`election_id`) REFERENCES `elections`(`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 23. ELECTION OFFICIAL SOURCES
CREATE TABLE IF NOT EXISTS `election_sources` (
  `id` VARCHAR(64) PRIMARY KEY,
  `entity_type` VARCHAR(64) NOT NULL,
  `entity_id` VARCHAR(64) NOT NULL,
  `publisher_name_bn` VARCHAR(200) NOT NULL,
  `source_url` VARCHAR(500) NOT NULL,
  `document_type` ENUM('official_ec_portal','gazette_pdf','parliament_record','verified_news_report') NOT NULL,
  `verified_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_src_entity` (`entity_type`, `entity_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 24. ELECTION AUDIT LOGS
CREATE TABLE IF NOT EXISTS `election_audit_logs` (
  `id` BIGINT AUTO_INCREMENT PRIMARY KEY,
  `actor_username` VARCHAR(100) NOT NULL,
  `actor_role` VARCHAR(50) NOT NULL,
  `action_type` VARCHAR(80) NOT NULL,
  `target_table` VARCHAR(80) NOT NULL,
  `target_record_id` VARCHAR(80) NOT NULL,
  `previous_status` VARCHAR(50) NULL,
  `new_status` VARCHAR(50) NULL,
  `notes_bn` TEXT NULL,
  `ip_address` VARCHAR(64) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_audit_target` (`target_table`, `target_record_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================================
-- TRANSACTIONAL OFFICIAL SEED DATA
-- =============================================================================
START TRANSACTION;

INSERT IGNORE INTO `election_types` (`id`, `code`, `name_bn`, `name_en`, `scope_level`, `legal_authority_bn`, `sort_order`) VALUES
('etype-national', 'national_parliament', 'জাতীয় সংসদ নির্বাচন', 'National Parliamentary Election', 'national', 'গণপ্রতিনিধিত্ব আদেশ (RPO) ১৯৭২ ও সংবিধান অনুচ্ছেদ ৬৫', 1),
('etype-by', 'parliamentary_by_election', 'সংসদীয় উপনির্বাচন', 'Parliamentary By-Election', 'constituency', 'সংবিধান অনুচ্ছেদ ১২৩(৪) ও আরপিও ১৯৭২', 2),
('etype-women', 'reserved_women_seats', 'সংরক্ষিত নারী আসন নির্বাচন', 'Reserved Women''s Seats Election', 'national', 'সংবিধান অনুচ্ছেদ ৬৫(৩) ও জাতীয় সংসদ (সংরক্ষিত মহিলা আসন) নির্বাচন আইন', 3),
('etype-presidential', 'presidential', 'রাষ্ট্রপতি নির্বাচন', 'Presidential Election', 'national', 'সংবিধান অনুচ্ছেদ ৪৮ ও রাষ্ট্রপতি নির্বাচন আইন ১৯৯১', 4),
('etype-referendum', 'national_referendum', 'জাতীয় গণভোট', 'National Referendum', 'national', 'সংবিধানের অনুচ্ছেদ ১৪২ ও গণভোট অধ্যাদেশ', 5),
('etype-city', 'city_corporation', 'সিটি কর্পোরেশন নির্বাচন', 'City Corporation Election', 'city_corp', 'স্থানীয় সরকার (সিটি কর্পোরেশন) আইন ২০০৯', 6),
('etype-muni', 'municipality', 'পৌরসভা নির্বাচন', 'Municipality Election', 'municipality', 'স্থানীয় সরকার (পৌরসভা) আইন ২০০৯', 7),
('etype-upazila', 'upazila_parishad', 'উপজেলা পরিষদ নির্বাচন', 'Upazila Parishad Election', 'upazila', 'উপজেলা পরিষদ আইন ১৯৯৮', 8),
('etype-union', 'union_parishad', 'ইউনিয়ন পরিষদ নির্বাচন', 'Union Parishad Election', 'union', 'স্থানীয় সরকার (ইউনিয়ন পরিষদ) আইন ২০০৯', 9),
('etype-zila', 'district_council', 'জেলা পরিষদ নির্বাচন', 'District Council Election', 'district', 'জেলা পরিষদ আইন ২০০০', 10),
('etype-other', 'other_ec_election', 'অন্যান্য ইসি পরিচালিত নির্বাচন', 'Other Commission-Administered Elections', 'constituency', 'বাংলাদেশ নির্বাচন কমিশন আইন ও বিধিমালা', 11);

INSERT IGNORE INTO `elections` (`id`, `slug`, `election_type_id`, `parliament_number`, `election_year`, `title_bn`, `title_en`, `geographical_scope_bn`, `geographical_scope_en`, `voting_date`, `total_seats_or_offices`, `turnout_pct`, `status`, `result_verification_level`, `source_url`) VALUES
('elec-2026-nat', 'national-parliament-2026', 'etype-national', 13, 2026, 'ত্রয়োদশ জাতীয় সংসদ নির্বাচন ২০২৬', '13th National Parliamentary Election 2026', 'সমগ্র বাংলাদেশ (৩০০ সাধারণ আসন)', 'Nationwide (300 General Constituencies)', '2026-02-12', 300, 60.26, 'Result Published', 'declared', 'https://ecs.gov.bd/'),
('elec-2026-ref', 'national-referendum-2026', 'etype-referendum', NULL, 2026, 'জাতীয় গণভোট ২০২৬', 'National Referendum 2026', 'সমগ্র বাংলাদেশ', 'Nationwide Bangladesh', '2026-02-12', 1, 60.26, 'Result Published', 'declared', 'https://ecs.gov.bd/'),
('elec-2026-thk1-by', 'thakurgaon-1-by-election-oct-2026', 'etype-by', 13, 2026, 'ঠাকুরগাঁও-১ সংসদীয় উপনির্বাচন ২০২৬', 'Thakurgaon-1 Parliamentary By-Election 2026', 'ঠাকুরগাঁও-১ (আসন নং ৩, ঠাকুরগাঁও সদর)', 'Thakurgaon-1 (Constituency No. 3)', '2026-10-29', 1, 64.81, 'Result Published', 'unofficial_media', 'https://www.bssnews.net/others/439986'),
('elec-1973-nat', 'national-parliament-1973', 'etype-national', 1, 1973, 'প্রথম জাতীয় সংসদ নির্বাচন ১৯৭৩', '1st National Parliamentary Election 1973', 'সমগ্র বাংলাদেশ (৩০০ সাধারণ আসন)', 'Nationwide (300 General Constituencies)', '1973-03-07', 300, 54.90, 'Historical Archive', 'gazetted', 'https://ecs.gov.bd/');

COMMIT;
