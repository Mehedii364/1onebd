import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileCode,
  FolderGit2,
  Server,
  Smartphone,
  X,
  FileText,
} from 'lucide-react';
import { Language } from '../types';

interface ExportDeployModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
}

export const ExportDeployModal: React.FC<ExportDeployModalProps> = ({
  language,
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'php' | 'sql' | 'android' | 'guide'>('guide');
  const [copied, setCopied] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <span>{language === 'bn' ? 'হোস্টিং প্যাকেজ ও মোবাইল অ্যাপ' : 'Deployment & Mobile Package'}</span>
              <span>·</span>
              <span>InfinityFree & Android Studio</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-1">
              {language === 'bn' ? 'ONEBD ব্যাকএন্ড ও অ্যান্ড্রয়েড আর্কিটেকচার স্যুয়েট' : 'ONEBD Backend & Android Project Suite'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
              Developer: <strong>Mehedi364</strong> (Md. Mehedi Hasan)
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0 text-xs font-medium">
          <button
            onClick={() => setActiveTab('guide')}
            className={`pb-3 px-2 border-b-2 flex items-center gap-1.5 transition ${
              activeTab === 'guide'
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Server className="w-4 h-4" />
            <span>InfinityFree Guide</span>
          </button>
          <button
            onClick={() => setActiveTab('sql')}
            className={`pb-3 px-2 border-b-2 flex items-center gap-1.5 transition ${
              activeTab === 'sql'
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>MySQL Schema (schema.sql)</span>
          </button>
          <button
            onClick={() => setActiveTab('php')}
            className={`pb-3 px-2 border-b-2 flex items-center gap-1.5 transition ${
              activeTab === 'php'
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <FileCode className="w-4 h-4" />
            <span>PHP 8.x Router & .htaccess</span>
          </button>
          <button
            onClick={() => setActiveTab('android')}
            className={`pb-3 px-2 border-b-2 flex items-center gap-1.5 transition ${
              activeTab === 'android'
                ? 'border-emerald-600 text-emerald-700 dark:text-emerald-400 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>Android Studio (Kotlin)</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
          {activeTab === 'guide' && (
            <div className="space-y-4 leading-relaxed text-slate-700 dark:text-slate-300">
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 rounded-xl">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-300 text-sm mb-1">
                  {language === 'bn' ? 'ফ্রি হোস্টিং নির্দেশিকা (InfinityFree / cPanel)' : 'InfinityFree Shared Hosting Ready'}
                </h4>
                <p className="text-xs text-emerald-800 dark:text-emerald-400">
                  {language === 'bn'
                    ? 'প্রজেক্টটিতে সম্পূর্ণ পিএইচপি ৮.২ ইঞ্জিন, সিকিউর পিডিও ডাটাবেস ক্লাস এবং এপাচে রিরাইট রুলস অন্তর্ভুক্ত রয়েছে যা ইনফিনিটিফ্রি এবং যেকোনো সি-প্যানেলে সরাসরি আপলোডযোগ্য।'
                    : 'All backend files located in /backend-php-infinityfree with native PHP 8.2 compatibility, prepared statements, and Apache .htaccess URL rewriting.'}
                </p>
              </div>

              <div>
                <h5 className="font-bold text-slate-900 dark:text-white mb-2">
                  ১. ডাটাবেস সেটআপ ধাপসমূহ (Database Steps):
                </h5>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>InfinityFree vPanel এ প্রবেশ করে <strong>MySQL Databases</strong> মেনু থেকে নতুন ডাটাবেস তৈরি করুন।</li>
                  <li><strong>phpMyAdmin</strong> ওপেন করে <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">backend-php-infinityfree/database/schema.sql</code> ফাইলটি Import করুন।</li>
                  <li>utf8mb4_unicode_ci এনকোডিং নিশ্চিত হওয়ায় সকল বাংলা টেক্সট নিখুঁতভাবে সংরক্ষিত হবে।</li>
                </ol>
              </div>

              <div>
                <h5 className="font-bold text-slate-900 dark:text-white mb-2">
                  ২. ফাইল আপলোড (File Upload Steps):
                </h5>
                <ol className="list-decimal pl-5 space-y-1">
                  <li>FileZilla অথবা cPanel File Manager ব্যবহার করে <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">backend-php-infinityfree/public_html/</code> এর ভেতরের ফাইলসমূহ আপনার হোস্টিংয়ের <strong>htdocs</strong> ডিরেক্টরিতে আপলোড করুন।</li>
                  <li><code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">app/Database.php</code> ফাইলে আপনার ডাটাবেস ইউজার ও পাসওয়ার্ড কনফিগার করুন।</li>
                  <li>ফ্রি SSL সার্টিফিকেট অ্যাক্টিভ করে HTTPS এনফোর্স করুন।</li>
                </ol>
              </div>
            </div>
          )}

          {activeTab === 'sql' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-slate-500 text-[11px]">backend-php-infinityfree/database/schema.sql</span>
                <button
                  onClick={() => handleCopy('-- schema.sql located in project root at backend-php-infinityfree/database/schema.sql', 'sql')}
                  className="flex items-center gap-1 text-emerald-600 font-semibold text-xs"
                >
                  {copied === 'sql' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === 'sql' ? 'Copied' : 'Copy Path'}</span>
                </button>
              </div>
              <pre className="p-4 bg-slate-950 text-emerald-400 rounded-xl overflow-x-auto text-[11px] font-mono leading-relaxed max-h-96">
{`-- ONEBD: MySQL 8.x / MariaDB Database Schema
-- UTF-8 Bangla Supported (utf8mb4_unicode_ci)

CREATE TABLE IF NOT EXISTS divisions (
  id VARCHAR(32) PRIMARY KEY,
  name_bn VARCHAR(100) NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  headquarters_bn VARCHAR(100) NOT NULL,
  headquarters_en VARCHAR(100) NOT NULL,
  area_sq_km DECIMAL(10,2) NOT NULL,
  population_2022 BIGINT NOT NULL,
  latitude DECIMAL(10,6) NOT NULL,
  longitude DECIMAL(10,6) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS districts (
  id VARCHAR(64) PRIMARY KEY,
  division_id VARCHAR(32) NOT NULL,
  name_bn VARCHAR(100) NOT NULL,
  name_en VARCHAR(100) NOT NULL,
  headquarters_bn VARCHAR(100) NOT NULL,
  headquarters_en VARCHAR(100) NOT NULL,
  latitude DECIMAL(10,6) NOT NULL,
  longitude DECIMAL(10,6) NOT NULL,
  area_sq_km DECIMAL(10,2) NOT NULL,
  population_2022 BIGINT NOT NULL,
  portal_url VARCHAR(255) NOT NULL,
  FOREIGN KEY (division_id) REFERENCES divisions(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS citizen_services (
  id VARCHAR(64) PRIMARY KEY,
  slug VARCHAR(128) UNIQUE NOT NULL,
  name_bn VARCHAR(255) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  official_fee_bn VARCHAR(255) NOT NULL,
  official_timeline_bn VARCHAR(255) NOT NULL,
  official_portal_url VARCHAR(255) NOT NULL,
  helpline VARCHAR(64) NOT NULL,
  last_verified_date DATE NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`}
              </pre>
            </div>
          )}

          {activeTab === 'php' && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-slate-500 text-[11px]">backend-php-infinityfree/public_html/index.php</span>
                <button
                  onClick={() => handleCopy('backend-php-infinityfree/public_html/index.php', 'php')}
                  className="flex items-center gap-1 text-emerald-600 font-semibold text-xs"
                >
                  {copied === 'php' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied === 'php' ? 'Copied' : 'Copy Path'}</span>
                </button>
              </div>
              <pre className="p-4 bg-slate-950 text-slate-200 rounded-xl overflow-x-auto text-[11px] font-mono leading-relaxed max-h-96">
{`<?php
/**
 * ONEBD: PHP 8.x Router for InfinityFree / cPanel
 * Developer: Mehedi364 (Md. Mehedi Hasan)
 */

declare(strict_types=1);

header("Content-Type: application/json; charset=UTF-8");
header("X-Content-Type-Options: nosniff");
header("X-Frame-Options: SAMEORIGIN");
header("X-XSS-Protection: 1; mode=block");
header("Referrer-Policy: strict-origin-when-cross-origin");

$route = '/' . trim(str_replace(dirname($_SERVER['SCRIPT_NAME']), '', parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH)), '/');

if (str_starts_with($route, '/api/v1')) {
    $subRoute = trim(substr($route, 7), '/');
    switch ($subRoute) {
        case 'divisions':
            echo json_encode(['success' => true, 'count' => 8, 'developer' => 'Mehedi364']);
            break;
        case 'health':
            echo json_encode(['status' => 'healthy', 'php' => PHP_VERSION, 'platform' => 'ONEBD']);
            break;
        default:
            http_response_code(404);
            echo json_encode(['error' => 'Endpoint not found']);
    }
    exit;
}`}
              </pre>
            </div>
          )}

          {activeTab === 'android' && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-slate-900 dark:text-white mb-1">
                  Android Studio Project Files on Workspace:
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-slate-600 dark:text-slate-400">
                  <li><code className="font-mono text-emerald-600">android/app/src/main/AndroidManifest.xml</code></li>
                  <li><code className="font-mono text-emerald-600">android/app/src/main/java/com/mehedi364/onebd/MainActivity.kt</code></li>
                  <li><code className="font-mono text-emerald-600">android/app/src/main/res/xml/network_security_config.xml</code></li>
                  <li><code className="font-mono text-emerald-600">android/app/build.gradle.kts</code></li>
                  <li><code className="font-mono text-emerald-600">.github/workflows/android-build.yml</code></li>
                </ul>
              </div>

              <div className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                <strong>Android Studio তে খোলার নিয়ম:</strong><br />
                ১. Android Studio চালু করে <strong>Open Project</strong> নির্বাচন করুন এবং <code className="bg-slate-100 dark:bg-slate-800 px-1 py-0.5 rounded">android/</code> ফোল্ডারটি ওপেন করুন।<br />
                ২. Gradle Sync সম্পন্ন হলে <strong>Build {'>'} Build APK(s)</strong> এ ক্লিক করে অ্যান্ড্রয়েড ফোনের জন্য রেডি ইনস্টলেশন প্যাকেজ বিল্ড করুন।
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-500">
            All files created in workspace root directories
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#006A4E] text-white font-semibold text-xs rounded-xl hover:bg-[#00523C] transition"
          >
            {language === 'bn' ? 'ঠিক আছে' : 'Got it'}
          </button>
        </div>
      </div>
    </div>
  );
};
