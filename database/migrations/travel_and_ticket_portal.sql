-- ====================================================================
-- ONEBD: Travel & Ticket Portal Module
-- Database Schema for MySQL 8.x / MariaDB 10.x
-- InfinityFree / cPanel Shared Hosting Compatible
-- Collation: utf8mb4_unicode_ci (Full Bangla Script Support)
-- Developer: Mehedi364 (Md. Mehedi Hasan)
-- ====================================================================

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `ticket_provider_audit_logs`;
DROP TABLE IF EXISTS `ticket_providers`;
DROP TABLE IF EXISTS `ticket_categories`;
SET FOREIGN_KEY_CHECKS = 1;

-- 1. Ticket Categories Table (18 Categories, Expandable by Admin)
CREATE TABLE `ticket_categories` (
  `id` VARCHAR(64) NOT NULL,
  `group_name` ENUM('transportation', 'entertainment_events') NOT NULL DEFAULT 'transportation',
  `name_bn` VARCHAR(191) NOT NULL,
  `name_en` VARCHAR(191) NOT NULL,
  `description_bn` TEXT DEFAULT NULL,
  `description_en` TEXT DEFAULT NULL,
  `icon_name` VARCHAR(64) NOT NULL DEFAULT 'Ticket',
  `sort_order` INT NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Ticket Providers Directory Table
CREATE TABLE `ticket_providers` (
  `id` VARCHAR(64) NOT NULL,
  `name_bn` VARCHAR(191) NOT NULL,
  `name_en` VARCHAR(191) NOT NULL,
  `category_id` VARCHAR(64) NOT NULL,
  `subcategory_bn` VARCHAR(191) DEFAULT NULL,
  `subcategory_en` VARCHAR(191) DEFAULT NULL,
  `official_website_url` VARCHAR(500) NOT NULL,
  `direct_booking_url` VARCHAR(500) NOT NULL,
  `description_bn` TEXT DEFAULT NULL,
  `description_en` TEXT DEFAULT NULL,
  `classification` ENUM('official', 'authorized_reseller', 'marketplace', 'unverified') NOT NULL DEFAULT 'official',
  `verification_status` ENUM('verified', 'partially_verified', 'requires_manual_review', 'not_found') NOT NULL DEFAULT 'verified',
  `last_verification_date` DATE NOT NULL,
  `source_url` VARCHAR(500) DEFAULT NULL,
  `evidence_notes` TEXT DEFAULT NULL,
  `service_scope` ENUM('domestic', 'international', 'both') NOT NULL DEFAULT 'domestic',
  `country` VARCHAR(100) NOT NULL DEFAULT 'Bangladesh',
  `routes_or_coverage_bn` TEXT DEFAULT NULL,
  `routes_or_coverage_en` TEXT DEFAULT NULL,
  `booking_method` ENUM('website', 'app', 'counter_or_web', 'online_marketplace') NOT NULL DEFAULT 'website',
  `supported_currencies` VARCHAR(100) NOT NULL DEFAULT 'BDT',
  `supported_languages` VARCHAR(100) NOT NULL DEFAULT 'bn,en',
  `helpline` VARCHAR(100) DEFAULT NULL,
  `official_app_android_url` VARCHAR(500) DEFAULT NULL,
  `official_app_ios_url` VARCHAR(500) DEFAULT NULL,
  `is_featured` TINYINT(1) NOT NULL DEFAULT 0,
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `admin_notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_category` (`category_id`),
  KEY `idx_classification` (`classification`),
  KEY `idx_status` (`verification_status`),
  KEY `idx_active` (`is_active`),
  CONSTRAINT `fk_provider_category` FOREIGN KEY (`category_id`) REFERENCES `ticket_categories` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Ticket Provider Audit Logs Table
CREATE TABLE `ticket_provider_audit_logs` (
  `id` VARCHAR(64) NOT NULL,
  `provider_id` VARCHAR(64) NOT NULL,
  `provider_name` VARCHAR(191) NOT NULL,
  `action` ENUM('create', 'edit', 'verify', 'toggle_status', 'deactivate') NOT NULL,
  `performed_by` VARCHAR(100) NOT NULL,
  `details` TEXT DEFAULT NULL,
  `timestamp` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_provider` (`provider_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ====================================================================
-- SEED DATA: 18 Categories
-- ====================================================================
INSERT INTO `ticket_categories` (`id`, `group_name`, `name_bn`, `name_en`, `description_bn`, `description_en`, `icon_name`, `sort_order`) VALUES
('bus', 'transportation', 'আন্তঃনগর ও দূরপাল্লার বাস', 'Intercity & Long-Distance Bus', 'গ্রীন লাইন, হানিফ, শ্যামলী, এনা সহ সকল বৈধ বাস অপারেটর।', 'Verified intercity coach operators and bus ticketing portals.', 'Bus', 1),
('train', 'transportation', 'বাংলাদেশ রেলওয়ে ট্রেন টিকিট', 'Railway & Train Tickets', 'বাংলাদেশ রেলওয়ে অফিশিয়াল ই-টিকেটিং ও আন্তঃনগর ট্রেনের আসন সংরক্ষণ।', 'Official Bangladesh Railway e-ticketing portal (eticket.railway.gov.bd).', 'Train', 2),
('flight', 'transportation', 'অভ্যন্তরীণ ও আন্তর্জাতিক বিমান', 'Domestic & International Flights', 'বিমান বাংলাদেশ এয়ারলাইন্স, ইউএস-বাংলা, এয়ার অ্যাস্ট্রা সহ সকল এয়ারলাইন্স।', 'Biman Bangladesh Airlines, US-Bangla, Air Astra, and global airlines.', 'Plane', 3),
('launch', 'transportation', 'লঞ্চ ও যাত্রীবাহী নৌযান', 'Launch & Passenger Vessels', 'ঢাকা-বরিশাল, ভোলা, পটুয়াখালী নৌরুটের লঞ্চ কেবিন ও টিকিট পোর্টাল।', 'Inland water transport, launch cabin booking, and river vessels.', 'Ship', 4),
('ferry', 'transportation', 'বিআইডব্লিউটিসি ফেরি পারাপার', 'Ferry Crossing & Vehicle Booking', 'BIWTC ফেরি সার্ভিস, যানবাহন পারাপার ও সরকারি স্টিমার বুকিং পোর্টাল।', 'BIWTC official ferry service, vehicle crossing reservation.', 'Anchor', 5),
('international_transport', 'transportation', 'আন্তর্জাতিক বাস ও ট্রেন সার্ভিস', 'International Bus & Railway', 'ঢাকা-কলকাতা মৈত্রী এক্সপ্রেস ও আন্তর্জাতিক বাস সার্ভিস।', 'Maitree Express railway and cross-border bus services.', 'Globe', 6),
('metro_urban', 'transportation', 'মেট্রোরেল ও নগর পরিবহন', 'Metro Rail & Urban Rapid Transit', 'ঢাকা ম্যাস ট্রানজিট (DMTCL) এমআরটি লাইন-৬ পাস ও তথ্য।', 'Dhaka Mass Rapid Transit (MRT-6) single trip & MRT Pass.', 'Zap', 7),
('cruise_ship', 'transportation', 'ক্রুজ, পর্যটন জাহাজ ও সুন্দরবন', 'Cruise & Tourist Ships', 'সেন্টমার্টিন বিলাসবহুল জাহাজ ও সুন্দরবন ক্রুজ জাহাজ।', 'Saint Martin sea cruise liners and Sundarban river vessels.', 'Compass', 8),
('helicopter', 'transportation', 'হেলিকপ্টার চার্টার ও এয়ার অ্যাম্বুলেন্স', 'Helicopter Charter & Air Ambulance', 'সাউথ এশিয়ান এয়ারলাইন্স ও অনুমোদিত এয়ার অ্যাম্বুলেন্স সার্ভিস।', 'Authorized civil helicopter charter & medical air evacuation.', 'Navigation', 9),
('cinema', 'entertainment_events', 'সিনেপ্লেক্স ও চলচ্চিত্র টিকিট', 'Cinema & Movie Theatres', 'স্টার সিনেপ্লেক্স, ব্লকবাস্টার সিনেমাস সহ সিনেমা হল বুকিং।', 'Star Cineplex, Blockbuster Cinemas multiplex tickets.', 'Film', 10),
('concert_event', 'entertainment_events', 'কনসার্ট ও সাংস্কৃতিক অনুষ্ঠান', 'Concerts & Cultural Events', 'গেট সেট রক ও নিবন্ধিত লাইভ ইভেন্ট পোর্টাল।', 'Verified live music concerts, cultural festivals, and shows.', 'Music', 11),
('sports', 'entertainment_events', 'ক্রিকেট ও ফুটবল ম্যাচ টিকিট', 'Sports Matches & Tournaments', 'বিসিবি (BCB) ক্রিকেট ও বাফুফে (BFF) ফুটবল ম্যাচ টিকিট।', 'Bangladesh Cricket Board & tournament match tickets.', 'Trophy', 12),
('theatre', 'entertainment_events', 'মঞ্চনাটক ও থিয়েটার পরিবেশনা', 'Theatre & Stage Performances', 'বাংলাদেশ শিল্পকলা একাডেমি ও মহিলা সমিতি মঞ্চনাটক টিকিট।', 'Shilpakala Academy and registered dramatic society plays.', 'Sparkles', 13),
('theme_park', 'entertainment_events', 'থিম পার্ক ও বিনোদন কেন্দ্র', 'Theme Parks & Attractions', 'ফ্যান্টাসি কিংডম, নন্দন পার্ক সহ এন্ট্রি টিকিট।', 'Fantasy Kingdom, Nandan Park, Dream Holiday Park passes.', 'Smile', 14),
('museum_fair', 'entertainment_events', 'জাদুঘর, প্রদর্শনী ও জাতীয় মেলা', 'Museums, Exhibitions & Fairs', 'জাতীয় জাদুঘর, সামরিক জাদুঘর ও বাণিজ্য মেলা টিকিট।', 'Bangladesh National Museum, Military Museum, Novotheatre.', 'Landmark', 15),
('tourist_attraction', 'entertainment_events', 'পর্যটন আকর্ষণ ও সাফারি পার্ক', 'Tourist Attractions & Safari Parks', 'বঙ্গবন্ধু সাফারি পার্ক গাজীপুর ও জাতীয় চিড়িয়াখানা ই-টিকেটিং।', 'Safari parks, national zoological gardens, and sanctuaries.', 'Trees', 16),
('travel_marketplace', 'transportation', 'টিকিট মার্কেটপ্লেস ও এগ্রিগেটর', 'Ticket Marketplaces & Aggregators', 'সহজ (Shohoz), বিডিটিকেটস (bdtickets), বাসবিডি হাব।', 'Shohoz, bdtickets, and verified multi-modal aggregators.', 'Layers', 17),
('other_ticket', 'entertainment_events', 'অন্যান্য বৈধ টিকিট সেবা', 'Other Legitimate Ticketing', 'অনুমোদিত ভ্রমণ প্যাকেজ ও হেরিটেজ সাইট বুকিং।', 'Other verified authorized ticket reservations.', 'Ticket', 18);

-- ====================================================================
-- SEED DATA: Core Verified Providers
-- ====================================================================
INSERT INTO `ticket_providers` (
  `id`, `name_bn`, `name_en`, `category_id`, `subcategory_bn`, `subcategory_en`,
  `official_website_url`, `direct_booking_url`, `description_bn`, `description_en`,
  `classification`, `verification_status`, `last_verification_date`, `source_url`,
  `evidence_notes`, `service_scope`, `country`, `routes_or_coverage_bn`, `routes_or_coverage_en`,
  `booking_method`, `supported_currencies`, `supported_languages`, `helpline`,
  `is_featured`, `is_active`
) VALUES
('prov-bd-railway', 'বাংলাদেশ রেলওয়ে ই-টিকেটিং সেবা', 'Bangladesh Railway E-Ticketing', 'train', 'সরকারি আন্তঃনগর ট্রেন টিকিট', 'Government Intercity Train Tickets', 'https://railway.gov.bd', 'https://eticket.railway.gov.bd', 'বাংলাদেশ সরকারের রেলপথ মন্ত্রণালয়ের আওতাধীন সকল আন্তঃনগর ট্রেনের অফিশিয়াল অনলাইন টিকিট ক্রয় পোর্টাল।', 'Official government ticketing portal for Bangladesh Railway intercity trains. NID/BRN verification mandatory.', 'official', 'verified', '2026-04-10', 'https://railway.gov.bd', 'Official Ministry of Railways portal.', 'domestic', 'Bangladesh', 'সারাদেশে সকল রেলপথ ও আন্তঃনগর ট্রেন সংযোগ', 'All railway corridors across East & West Zones', 'website', 'BDT', 'bn,en', '16422 / 131', 1, 1),
('prov-dmtcl-metro', 'ঢাকা ম্যাস ট্রানজিট কোম্পানি লিমিটেড (DMTCL - মেট্রোরেল)', 'Dhaka Mass Transit Company Limited (Metro Rail MRT-6)', 'metro_urban', 'এমআরটি লাইন-৬ নগর দ্রুত পরিবহন', 'MRT Line-6 Urban Rapid Transit', 'https://dmtcl.gov.bd', 'https://dmtcl.gov.bd', 'উত্তরা উত্তর হতে মতিঝিল পর্যন্ত ১৬টি আধুনিক স্টেশনে দ্রুত যাতায়াতের জন্য MRT Pass নিবন্ধন ও সিঙ্গেল জার্নি টিকিট তথ্য নির্দেশিকা।', 'Official entity operating Dhaka Metro Rail MRT-6 line. MRT Pass guidelines.', 'official', 'verified', '2026-04-10', 'https://dmtcl.gov.bd', '100% government-owned company under Ministry of Road Transport.', 'domestic', 'Bangladesh', 'উত্তরা উত্তর থেকে মতিঝিল (এমআরটি লাইন-৬)', 'Uttara North to Motijheel via Mirpur, Farmgate', 'counter_or_web', 'BDT', 'bn,en', '16107', 1, 1),
('prov-biman-airlines', 'বিমান বাংলাদেশ এয়ারলাইন্স', 'Biman Bangladesh Airlines', 'flight', 'জাতীয় পতাকাবাহী বিমান সংস্থা', 'National Flag Carrier Airline', 'https://www.biman-airlines.com', 'https://www.biman-airlines.com', 'বাংলাদেশের রাষ্ট্রীয় পতাকাবাহী এয়ারলাইন্স। অভ্যন্তরীণ ৮টি বিমানবন্দর ও ২৩টি আন্তর্জাতিক গন্তব্যে সরাসরি ফ্লাইট বুকিং।', 'National flag carrier of Bangladesh providing domestic flights and 23+ international destinations.', 'official', 'verified', '2026-04-10', 'https://www.biman-airlines.com', 'State-owned aviation company, IATA certified.', 'both', 'Bangladesh', 'অভ্যন্তরীণ ৮টি বিমানবন্দর ও ২৩+ আন্তর্জাতিক শহর', '8 domestic airports and 23+ global hubs', 'website', 'BDT,USD', 'bn,en', '13636', 1, 1),
('prov-shohoz', 'সহজ (Shohoz) ট্রাভেল ও টিকিট পোর্টাল', 'Shohoz Travel & Ticketing Portal', 'travel_marketplace', 'অনলাইন বাস, লঞ্চ ও ইভেন্ট মার্কেটপ্লেস', 'Bus, Launch, and Event Ticketing Marketplace', 'https://www.shohoz.com', 'https://www.shohoz.com/bus-tickets', 'বাংলাদেশের শীর্ষস্থানীয় অনলাইন টিকিটিং প্ল্যাটফর্ম। ১০০+ বাস অপারেটর, লঞ্চ এবং ইভেন্টের অনলাইন টিকিট কাটার ব্যবস্থা।', 'Pioneering Bangladesh ticketing marketplace aggregating over 100 bus operators.', 'marketplace', 'verified', '2026-04-10', 'https://www.shohoz.com', 'Registered private tech entity.', 'domestic', 'Bangladesh', 'সারাদেশে সকল প্রধান জেলা ও আন্তঃজেলা বাস রুট', 'Intercity routes connecting all major districts', 'online_marketplace', 'BDT', 'bn,en', '16374', 1, 1),
('prov-green-line', 'গ্রীন লাইন পরিবহন', 'Green Line Paribahan', 'bus', 'প্রিমিয়াম স্ক্যানিয়া ও ম্যান এসি বাস', 'Premium Scania & MAN AC Intercity Bus', 'https://greenlinebd.com', 'https://greenlinebd.com', 'বাংলাদেশের শীর্ষস্থানীয় বিলাসবহুল দূরপাল্লার বাস সার্ভিস।', 'Leading premium bus operator in Bangladesh operating Scania multi-axle coaches.', 'official', 'verified', '2026-04-10', 'https://greenlinebd.com', 'BRTA route permitted coach fleet.', 'domestic', 'Bangladesh', 'ঢাকা, চট্টগ্রাম, কক্সবাজার, সিলেট, বেনাপোল', 'Dhaka to Chattogram, Cox’s Bazar, Sylhet', 'website', 'BDT', 'bn,en', '09613-445566', 1, 1),
('prov-star-cineplex', 'স্টার সিনেপ্লেক্স (Star Cineplex)', 'Star Cineplex', 'cinema', 'মাল্টিপ্লেক্স সিনেমা চেইন', 'Leading Multiplex Cinema Chain', 'https://cineplexbd.com', 'https://cineplexbd.com', 'বাংলাদেশের প্রথম ও সর্ববৃহৎ আধুনিক মাল্টিপ্লেক্স সিনেমা হল চেইন।', 'Premier multiplex cinema chain in Bangladesh with state-of-the-art screens in Dhaka & Chattogram.', 'official', 'verified', '2026-04-10', 'https://cineplexbd.com', 'Show Motion Limited registered entity.', 'domestic', 'Bangladesh', 'ঢাকা ও চট্টগ্রাম মাল্টিপ্লেক্স শাখা', 'Dhaka and Chattogram multiplex branches', 'website', 'BDT', 'bn,en', '02-9138650', 1, 1);
