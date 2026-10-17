import React, { useState } from 'react';
import {
  Download,
  Languages,
  Moon,
  Search,
  Sun,
  ShieldCheck,
  Menu,
  X,
  FileCode2,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSearch: () => void;
  onOpenExportModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  activeTab,
  onTabChange,
  isDarkMode,
  onToggleDarkMode,
  onOpenSearch,
  onOpenExportModal,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', labelBn: 'হোম', labelEn: 'Home' },
    { id: 'emergency', labelBn: 'জরুরি সেবা ও এসওএস', labelEn: 'Emergency & SOS' },
    { id: 'calculators', labelBn: 'ফি ক্যালকুলেটর', labelEn: 'Fee Calculators' },
    { id: 'drafts', labelBn: 'জিডি ও দরখাস্ত ড্রাফট', labelEn: 'GD & Drafts' },
    { id: 'services', labelBn: 'নাগরিক সেবা', labelEn: 'Services' },
    { id: 'dailyhub', labelBn: 'দৈনন্দিন হাব', labelEn: 'Daily Hub' },
    { id: 'megahub', labelBn: 'মেগা হাব (১০০+ ফিচার)', labelEn: 'Mega Hub (100+)' },
    { id: 'tickets', labelBn: 'ভ্রমণ ও টিকিট', labelEn: 'Travel & Tickets' },
    { id: 'police', labelBn: 'পুলিশ ডিরেক্টরি', labelEn: 'Police Directory' },
    { id: 'representatives', labelBn: 'জনপ্রতিনিধি (MP/মেয়র)', labelEn: 'Representatives' },
    { id: 'superhub', labelBn: 'সুপার প্ল্যাটফর্ম', labelEn: 'Super Platform' },
    { id: 'locations', labelBn: 'লোকেশন ডাটাবেজ', labelEn: 'Locations DB' },
    { id: 'administration', labelBn: 'প্রশাসনিক ম্যাপ', labelEn: 'Interactive Map' },
    { id: 'encyclopedia', labelBn: 'বিশ্বকোষ', labelEn: 'Encyclopedia' },
    { id: 'directory', labelBn: 'মন্ত্রণালয় ও সংস্থা', labelEn: 'Agencies' },
    { id: 'statistics', labelBn: 'পরিসংখ্যান', labelEn: 'Statistics' },
    { id: 'notices', labelBn: 'বিজ্ঞপ্তি', labelEn: 'Notices' },
    { id: 'feedback', labelBn: 'নাগরিক মতামত ও রিপোর্ট', labelEn: 'Feedback & Reports' },
    { id: 'verifier', labelBn: 'অডিট লগ', labelEn: 'Integrity Log' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      {/* Top Banner: Independence & Disclosures */}
      <div className="bg-[#006A4E] text-white px-4 py-1 text-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-[#F42A41] inline-block shrink-0" />
            <span className="font-semibold tracking-wide">
              {language === 'bn' ? 'ওয়ানবিডি' : 'ONEBD'}
            </span>
            <span className="hidden sm:inline text-emerald-200">|</span>
            <span className="hidden sm:inline text-emerald-100">
              {language === 'bn' ? 'এক বাংলাদেশ · এক ঠিকানা' : 'One Bangladesh. One Place.'}
            </span>
            <span className="hidden md:inline text-emerald-300 text-[11px]">
              ({language === 'bn' ? 'স্বাধীন তথ্যভিত্তিক নাগরিক প্ল্যাটফর্ম — ডেভেলপার: Mehedi364' : 'Independent Citizen Portal — Developed by Mehedi364'})
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onOpenExportModal}
              className="flex items-center gap-1 text-[11px] bg-white/10 hover:bg-white/20 text-white px-2 py-0.5 rounded transition"
            >
              <FileCode2 className="w-3 h-3 text-emerald-300" />
              <span className="hidden sm:inline">{language === 'bn' ? 'cPanel / InfinityFree ও Android' : 'Hosting & Android Bundle'}</span>
              <span className="sm:hidden">Export</span>
            </button>
            <div className="flex items-center text-emerald-100 text-[11px]">
              <ShieldCheck className="w-3 h-3 mr-1 text-emerald-300" />
              <span>{language === 'bn' ? 'যাচাইকৃত তথ্য' : 'Verified'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand Identity */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => onTabChange('home')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#006A4E] to-[#004D38] p-1.5 flex items-center justify-center shadow-sm relative overflow-hidden">
              <div className="w-4 h-4 rounded-full bg-[#F42A41] absolute -top-1 -right-1" />
              <div className="text-white font-extrabold text-sm tracking-tighter z-10">1BD</div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                  ONEBD
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.2 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded">
                  PROD
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-none">
                {language === 'bn' ? 'বাংলাদেশ নাগরিক সেবা ও সরকারি তথ্য' : 'Bangladesh Citizen & Govt Directory'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors ${
                    isActive
                      ? 'bg-slate-100 dark:bg-slate-800 text-[#006A4E] dark:text-emerald-400 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {language === 'bn' ? item.labelBn : item.labelEn}
                </button>
              );
            })}
          </nav>

          {/* Controls: Search, Lang, Theme, PWA Install */}
          <div className="flex items-center gap-2">
            {/* Quick Global Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 px-3 py-1.5 text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              title="Search ONEBD"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {language === 'bn' ? 'অনুসন্ধান করুন...' : 'Search...'}
              </span>
              <kbd className="hidden md:inline text-[10px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-1">
                ⌘K
              </kbd>
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => onLanguageChange(language === 'bn' ? 'en' : 'bn')}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              title={language === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
            >
              <Languages className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'bn' ? 'English' : 'বাংলা'}</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
              title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* In-App PWA Install Button */}
            {!isInstalled && isInstallable && (
              <button
                onClick={install}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-semibold rounded-lg shadow-sm transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'অ্যাপ ইনস্টল' : 'Install PWA'}</span>
              </button>
            )}

            {!isInstalled && isIOS && (
              <button
                onClick={() => setShowIOSGuide(true)}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>iOS App</span>
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-3 border-t border-slate-200 dark:border-slate-800 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2 text-sm font-medium rounded-lg transition ${
                  activeTab === item.id
                    ? 'bg-slate-100 dark:bg-slate-800 text-[#006A4E] dark:text-emerald-400 font-bold'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {language === 'bn' ? item.labelBn : item.labelEn}
              </button>
            ))}

            {!isInstalled && isInstallable && (
              <div className="pt-2">
                <button
                  onClick={install}
                  className="w-full flex items-center justify-center gap-2 py-2 bg-[#006A4E] text-white text-xs font-semibold rounded-lg"
                >
                  <Download className="w-4 h-4" />
                  <span>{language === 'bn' ? 'হোমস্ক্রিনে অ্যাপ ইনস্টল করুন' : 'Install PWA to Home Screen'}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* iOS Safari Guide Modal */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {language === 'bn' ? 'আইফোন / আইপ্যাডে ইনস্টল করুন' : 'Install on iPhone / iPad'}
            </h3>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {language === 'bn' ? (
                <>
                  ১. সাফারির নিচে শেয়ার <strong>(Share)</strong> বাটনে ট্যাপ করুন।<br />
                  ২. তালিকায় নিচে স্ক্রল করে <strong>'Add to Home Screen'</strong> নির্বাচন করুন।<br />
                  ৩. উপরে ডানে <strong>'Add'</strong> ট্যাপ করলেই অফলাইনে ব্যবহারের সুবিধা সহ অ্যাপ যুক্ত হবে।
                </>
              ) : (
                <>
                  1. Tap the <strong>Share</strong> button in Safari toolbar.<br />
                  2. Scroll down and tap <strong>Add to Home Screen</strong>.<br />
                  3. Tap <strong>Add</strong> to install ONEBD for offline access.
                </>
              )}
            </p>
            <button
              onClick={() => setShowIOSGuide(false)}
              className="mt-4 w-full rounded-xl bg-slate-100 dark:bg-slate-800 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              {language === 'bn' ? 'বুঝেছি' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
