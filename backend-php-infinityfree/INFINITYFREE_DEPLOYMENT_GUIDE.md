# ONEBD: InfinityFree & cPanel Shared Hosting Deployment Guide

**Platform:** ONEBD (One Bangladesh. One Place.)  
**Developer:** Mehedi364 (Md. Mehedi Hasan)  
**Target Architecture:** PHP 8.2+ with MariaDB/MySQL 10.x  
**Free Host Compatibility:** InfinityFree / epizy.com / rf.gd / cPanel  

---

## 1. Hosting Requirements & InfinityFree Constraints

* **PHP Version:** Ensure PHP 8.1 or 8.2 is selected under vPanel / cPanel -> *Select PHP Version*.
* **Database:** MySQL 5.7+ or MariaDB 10.4+ (Provided by InfinityFree).
* **Document Root:** Files must be uploaded inside `htdocs` or `public_html`.
* **Important Hosting Limits:**
  * Free accounts do not permit outbound SSH or cron daemons.
  * Upload limit per file via web file manager is typically 10 MB. Use FileZilla FTP for uploading large directories.
  * External database connections from outside the hosting server are blocked (connect only via `localhost` or the specific internal MySQL host like `sqlXXX.epizy.com`).

---

## 2. Step-by-Step Deployment Instructions

### Step 1: Create the MySQL Database
1. Log into your InfinityFree client area and navigate to **Control Panel (vPanel)**.
2. Click **MySQL Databases**.
3. Under *Create a New Database*, enter `onebd_db` and click **Create Database**.
4. Note down your connection credentials:
   * **MySQL Hostname:** e.g., `sql308.epizy.com` (do not use `localhost` on InfinityFree)
   * **MySQL Database Name:** e.g., `epiz_12345678_onebd_db`
   * **MySQL Username:** e.g., `epiz_12345678`
   * **MySQL Password:** Your account vPanel password

### Step 2: Import the Database Schema
1. In vPanel, click **phpMyAdmin**.
2. Select your newly created database `epiz_12345678_onebd_db`.
3. Click the **Import** tab.
4. Upload `database/schema.sql` from this package.
5. Click **Go** to execute the table creation and seed data insertion.

### Step 3: Configure Database Connection
Edit `app/Database.php` or set your environment variables to match your credentials:
```php
$host = 'sqlXXX.epizy.com'; // Your specific MySQL hostname from vPanel
$dbName = 'epiz_12345678_onebd_db';
$user = 'epiz_12345678';
$pass = 'your_account_password';
```

### Step 4: Upload Website Files via FTP
1. Download [FileZilla Client](https://filezilla-project.org/).
2. Connect to InfinityFree FTP:
   * **Host:** `ftpupload.net`
   * **Username:** Your vPanel username (`epiz_12345678`)
   * **Password:** Your vPanel password
   * **Port:** `21`
3. Navigate to the `htdocs/` folder on the remote server.
4. Upload the contents of `public_html/` (including `index.php` and `.htaccess`) as well as the `app/` folder.

### Step 5: Enable Free SSL Certificate (HTTPS)
1. Go to the InfinityFree Client Area -> **Free SSL Certificates**.
2. Choose **Custom Domain** or your free subdomain.
3. Select **Let's Encrypt** or **ZeroSSL**.
4. Add the generated CNAME records in the DNS Management section of vPanel.
5. Once verified, click **Install SSL Certificate Automatically**.

---

## 3. Troubleshooting Common HTTP 500 & 404 Errors

* **HTTP 500 Internal Server Error:**
  * Check `.htaccess` syntax: Ensure there are no unsupported Apache modules.
  * Check PHP error logs in vPanel under *Error Logs*.
  * Ensure file permissions are set to `644` for files and `755` for directories.
* **Database Connection Failed:**
  * InfinityFree does NOT allow `localhost` for MySQL. Always use the full host `sqlXXX.infinityfree.com` or `sqlXXX.epizy.com`.
* **Bangla Characters Displaying as Question Marks (???):**
  * Confirm that `utf8mb4_unicode_ci` is applied to all tables as configured in `database/schema.sql` and `database/migrations/super_platform_modules.sql`.

---

## 4. 15 Super Platform Production Modules & Database Migrations

The platform includes 15 integrated production modules:
1. **Citizen Wallet (`onebd_wallet_documents`):** Client-side zero-knowledge encrypted storage with backup download.
2. **Application Tracker (`onebd_application_trackings`):** Track e-Passports, NID, Land Mutation, and Driving Licenses with milestone progress.
3. **Civic Reports (`onebd_civic_reports`):** Public issue submission, community upvotes, and public tracking tokens (`BD-CR-2026-XXXX`).
4. **Smart Routes (`onebd_smart_routes`):** Multimodal route planner combining trains, express buses, and MRT metro.
5. **Smart Reminders (`onebd_smart_reminders`):** Statutory citizen deadlines with `.ICS` calendar export.
6. **Price Compare (`onebd_commodity_prices`):** Daily TCB and Department of Agricultural Marketing (DAM) retail price monitor.
7. **Skills & Training (`onebd_skills_training`):** BTEB, BITAC, and Youth Development technical vocational circulars.
8. **Legal Aid Directory (`onebd_legal_aid_centers`):** National Legal Aid Services Organization (NLASO Toll-Free: 16430).
9. **Utility Hub (`onebd_utility_providers`):** DESCO, DPDC, BREB, WASA, Titas Gas bill checks and 24/7 call centers.
10. **Tender & Procurement (`onebd_tender_procurements`):** e-GP procurement circulars, budgets, and guidelines.
11. **Accessibility Map (`onebd_accessibility_facilities`):** Wheelchair ramps, tactile paving, and elevator facility audit.
12. **SME Business Desk (`onebd_sme_business_guides`):** Interactive Trade License fee estimator and 13-digit BIN guides.
13. **Lost & Found Desk (`onebd_lost_and_found`):** Lost ID reports and Bangladesh Police Online GD instructions.
14. **Document Tools:** In-browser canvas photo resizer (300×300 px) and signature resizer (300×80 px) for official government portals.
15. **Data Intelligence (`onebd_data_intelligence_rules`):** Regex checksum validator for 10-digit Smart NID, 17-digit BRN, e-Passport, and e-TIN.

### Database Import Sequence:
In phpMyAdmin, import the SQL files in this order:
1. `database/schema.sql` (Core Bangladesh administrative and citizen service tables)
2. `database/migrations/bangladesh_administrative_locations.sql` (8 divisions, 64 districts, 495 upazilas)
3. `database/migrations/gaibandha_census_indicators.sql` (BBS Gaibandha District census indicators)
4. `database/migrations/travel_and_ticket_portal.sql` (18 transport & ticket categories with verified seed data)
5. `database/migrations/super_platform_modules.sql` (15 Super Platform production tables and verified records)
6. `database/migrations/daily_digital_platform_modules.sql` (25 Daily Citizen Platform tables, EIIN institutions, blood donor directory, and API keys)
7. `database/migrations/grand_systems_30_modules.sql` (30 Advanced & Future-Ready Grand System modules: Land Mutation, e-Passport, Outages, Public Facilities, Freelance ID, Quotations RFQ, Study Planner, Disaster Ready 1090, Universal Pension, and Krishi Call Center 16123)
