import React, { useState, useRef, useEffect } from 'react';
import {
  Download,
  Languages,
  Moon,
  Search,
  Sun,
  ShieldCheck,
  Menu,
  X,
  ChevronDown,
  Layers,
  FileText,
  Calculator,
  Compass,
  Building,
  BarChart3,
  Bell,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  BookOpen,
  MapPin,
  Users,
  Newspaper,
  Vote,
  FileCheck2,
  TrainFront,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language, UserRole } from '../types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenSearch: () => void;
  onOpenExportModal?: () => void;
  currentRole?: UserRole;
  onOpenRoleModal?: () => void;
  unreadNotificationsCount?: number;
  onOpenNotifications?: () => void;
  userLocationLabel?: string;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  activeTab,
  onTabChange,
  isDarkMode,
  onToggleDarkMode,
  onOpenSearch,
  currentRole = 'user',
  onOpenRoleModal,
  unreadNotificationsCount = 0,
  onOpenNotifications,
  userLocationLabel,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Organized Mega-Dropdown Groups for desktop and mobile drawer
  const navDropdownSections = [
    {
      id: 'services-group',
      labelBn: 'নাগরিক সেবা ও ড্রাফট',
      labelEn: 'Citizen Services',
      items: [
        { id: 'services', icon: FileCheck2, labelBn: 'প্রধান নাগরিক সেবা গাইড', labelEn: 'Statutory Service Guides', descBn: 'এনআইডি, পাসপোর্ট, জন্ম ও ভূমি রেকর্ড' },
        { id: 'calculators', icon: Calculator, labelBn: 'সরকারি ফি ও শুল্ক ক্যালকুলেটর', labelEn: 'Govt Fee & Stamp Duty', descBn: 'খাজনা, স্ট্যাম্প শুল্ক ও ফি হিসাব' },
        { id: 'drafts', icon: FileText, labelBn: 'জিডি ও দরখাস্ত ড্রাফটার', labelEn: 'Police GD & Legal Drafts', descBn: 'আইনি ড্রাফট ও প্রিন্ট রেডি ফরম্যাট' },
        { id: 'bazar-utility', icon: Compass, labelBn: 'নিত্যবাজার ও ইউটিলিটি হাব', labelEn: 'Daily Market & Utility', descBn: 'বাজারদর, গ্যাস, বিদ্যুৎ ও ইউটিলিটি' },
      ],
    },
    {
      id: 'governance-group',
      labelBn: 'প্রশাসন ও সংসদ',
      labelEn: 'Gov & Parliament',
      items: [
        { id: 'elections', icon: Vote, labelBn: '🗳️ নির্বাচন ইকোসিস্টেম (/elections)', labelEn: 'Election Ecosystem (1973–2026)', descBn: '২০২৬ জাতীয়, উপনির্বাচন, হলফনামা, দল ও আর্কাইভ' },
        { id: 'gov-election', icon: Vote, labelBn: '🏛️ সরকার ও নির্বাচন ইন্টেলিজেন্স', labelEn: 'Gov & Election Intel', descBn: '১-৩০০ আসন, মন্ত্রী পরিষদ ও নির্বাচন উপাত্ত' },
        { id: 'representatives', icon: Users, labelBn: 'জনপ্রতিনিধি (২০২৬ এমপি/মন্ত্রী)', labelEn: '2026 MPs & Mayors', descBn: 'সংসদ সদস্য, মেয়র ও চেয়ারম্যান ডিরেক্টরি' },
        { id: 'locations', icon: MapPin, labelBn: '৬৪ জেলা ও উপজেলা ডাটাবেজ', labelEn: '64 Districts & Upazilas', descBn: 'প্রশাসনিক সীমানা ও লোকাল ডেটা' },
        { id: 'administration', icon: Layers, labelBn: 'প্রশাসনিক ম্যাপ ও পরিক্রমা', labelEn: '8 Divisions Digital Map', descBn: 'বিভাগীয় মানচিত্র ও প্রশাসনিক কাঠামো' },
        { id: 'directory', icon: Building, labelBn: 'মন্ত্রণালয় ও সরকারি সংস্থা', labelEn: 'Ministries & Agencies', descBn: 'সকল মন্ত্রণালয়, সচিব ও সরকারি অধিদপ্তর' },
      ],
    },
    {
      id: 'daily-travel-group',
      labelBn: 'দৈনন্দিন হাব ও ভ্রমণ',
      labelEn: 'Daily Hub & Travel',
      items: [
        { id: 'bd-railway', icon: TrainFront, labelBn: 'বিডি ট্রেন ট্র্যাকার ও রেলওয়ে', labelEn: 'BD Train Tracker & Railway', descBn: 'সময়সূচি, স্টেশন ম্যাপ, রুট ও লাইভ স্ট্যাটাস' },
        { id: 'emergency', icon: ShieldAlert, labelBn: '🚨 জরুরি সেবা ও এসওএস (৯৯৯)', labelEn: 'Emergency SOS 999', descBn: 'অ্যাম্বুলেন্স, ফায়ার ও রক্তের সন্ধান' },
        { id: 'tickets', icon: Compass, labelBn: 'ভ্রমণ ও টিকিট পোর্টাল', labelEn: 'Travel & Ticket Booking', descBn: 'রেলওয়ে, বাস, বিমান ও লঞ্চ টিকিট' },
        { id: 'police', icon: ShieldCheck, labelBn: 'বাংলাদেশ পুলিশ ডিরেক্টরি', labelEn: 'Police Directory', descBn: 'সকল থানা, ওসি ও এসপি যোগাযোগ নম্বর' },
        { id: 'megahub', icon: Sparkles, labelBn: 'মেগা সিটিজেন হাব (১০০+ ফিচার)', labelEn: 'Mega Citizen Hub 100+', descBn: 'প্রবাসী, আইসিটি, কৃষি ও কর্মসংস্থান' },
        { id: 'superhub', icon: Layers, labelBn: 'সুপার প্ল্যাটফর্ম ও ওয়ালেট', labelEn: 'Super Hub & Citizen Wallet', descBn: '১৫টি আধুনিক নাগরিক টুলস ও হেলথ' },
        { id: 'dailyhub', icon: Compass, labelBn: 'দৈনিক নাগরিক সেবা হাব', labelEn: 'Daily Citizen Hub', descBn: '৫৫টি প্রয়োজনীয় সেবা ও শর্টকাট' },
      ],
    },
    {
      id: 'data-news-group',
      labelBn: 'উপাত্ত ও গ্যাজেট',
      labelEn: 'Data & Gazette',
      items: [
        { id: 'newspapers', icon: Newspaper, labelBn: 'ফ্রি ই-পেপার ও সংবাদপত্র', labelEn: 'e-Papers & Newspapers', descBn: '২১+ জাতীয় ও আন্তর্জাতিক পত্রিকা' },
        { id: 'encyclopedia', icon: BookOpen, labelBn: 'বাংলাদেশ জাতীয় বিশ্বকোষ', labelEn: 'Bangladesh Encyclopedia', descBn: '১০টি গুরুত্বপূর্ণ ক্ষেত্রে ঐতিহাসিক উপাত্ত' },
        { id: 'statistics', icon: BarChart3, labelBn: 'বিবিএস জনশুমারি পরিসংখ্যান', labelEn: 'BBS Census & Indicators', descBn: 'জনসংখ্যা, সাক্ষরতা ও জাতীয় সূচক' },
        { id: 'notices', icon: Bell, labelBn: 'সরকারি বিজ্ঞপ্তি ও নোটিশ', labelEn: 'Official Public Notices', descBn: 'জরুরি নিয়োগ, সার্কুলার ও প্রজ্ঞাপন' },
        { id: 'notifications', icon: Bell, labelBn: 'লোকেশনভিত্তিক বিজ্ঞপ্তি কেন্দ্র', labelEn: 'Location Notification Center', descBn: 'আপনার জেলা ও বিভাগের প্রাসঙ্গিক সতর্কতা' },
        { id: 'feedback', icon: MessageSquare, labelBn: 'নাগরিক মতামত ও রিপোর্ট', labelEn: 'Citizen Feedback & Report', descBn: 'অসঙ্গতি রিপোর্ট ও উন্নয়ন প্রস্তাবনা' },
        { id: 'verifier', icon: ShieldCheck, labelBn: 'তথ্য যাচাই অডিট কনসোল', labelEn: 'Verification Audit Console', descBn: 'অ্যাডমিন ভেরিফিকেশন ও রিভিশন হিস্টোরি' },
      ],
    },
  ];

  // Flattened items for active lookup and mobile drawer
  const allNavItems = navDropdownSections.flatMap((s) => s.items);
  const activeNavItem = allNavItems.find((item) => item.id === activeTab);

  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);

  // Close dropdown on click outside or Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdownId(null);
      }
    };

    if (openDropdownId) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdownId]);

  const handleSelectTab = (tabId: string) => {
    onTabChange(tabId);
    setOpenDropdownId(null);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      {/* Top Banner: Independence & Disclosures (Clean: deploy package button completely removed from homepage) */}
      <div className="bg-[#006A4E] text-white px-4 py-1.5 text-xs">
        <div className="max-w-[1560px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-hidden text-ellipsis whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-[#F42A41] inline-block shrink-0 shadow-xs" />
            <span className="font-extrabold tracking-wide">
              {language === 'bn' ? 'ওয়ানবিডি' : 'ONEBD'}
            </span>
            <span className="hidden sm:inline text-emerald-200">|</span>
            <span className="hidden sm:inline text-emerald-100 font-medium">
              {language === 'bn' ? 'এক বাংলাদেশ · এক ঠিকানা' : 'One Bangladesh. One Place.'}
            </span>
            <span className="hidden lg:inline text-emerald-200/90 text-[11px]">
              ({language === 'bn' ? 'স্বাধীন তথ্যভিত্তিক নাগরিক প্ল্যাটফর্ম — ডেভেলপার: Mehedi364' : 'Independent Citizen Portal — Developed by Mehedi364'})
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center text-emerald-100 text-[11px] font-medium bg-emerald-800/40 px-2 py-0.5 rounded-full border border-emerald-600/40">
              <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-300" />
              <span>{language === 'bn' ? 'যাচাইকৃত অফিশিয়াল তথ্য' : 'Verified Information'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navbar: Max-width 1560px for graceful wide screen balance */}
      <div className="max-w-[1560px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-2 sm:gap-3">
          {/* Logo & Brand Identity */}
          <div
            className="flex items-center gap-2 sm:gap-3 cursor-pointer shrink-0"
            onClick={() => handleSelectTab('home')}
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#006A4E] to-[#004D38] p-1.5 flex items-center justify-center shadow-sm relative overflow-hidden">
              <div className="w-4 h-4 rounded-full bg-[#F42A41] absolute -top-1 -right-1" />
              <div className="text-white font-black text-xs sm:text-sm tracking-tighter z-10">1BD</div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-black text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
                  ONEBD
                </span>
                <span className="hidden xs:inline sm:inline text-[10px] font-extrabold px-1.5 py-0.2 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded">
                  PROD
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-none hidden xl:block">
                {language === 'bn' ? 'বাংলাদেশ নাগরিক সেবা ও সরকারি তথ্য' : 'Bangladesh Citizen & Govt Directory'}
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links: Fits cleanly at 1024px (lg) and expands generously at 1280px+ (xl) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 min-w-0" ref={dropdownRef}>
            {/* 1. Home Direct Button */}
            <button
              onClick={() => handleSelectTab('home')}
              className={`px-2.5 xl:px-3 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                activeTab === 'home'
                  ? 'bg-emerald-50 dark:bg-slate-800 text-[#006A4E] dark:text-emerald-400 font-extrabold border border-emerald-200 dark:border-emerald-800 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
            >
              {language === 'bn' ? 'হোম' : 'Home'}
            </button>

            {/* 2. Flagship Government & Election Intelligence Direct Button */}
            <button
              onClick={() => handleSelectTab('gov-election')}
              className={`flex items-center gap-1.5 px-2.5 xl:px-3 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
                activeTab === 'gov-election'
                  ? 'bg-[#006A4E] text-white font-extrabold shadow-sm'
                  : 'text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 border border-emerald-200/80 dark:border-emerald-800/80'
              }`}
            >
              <Vote className="w-3.5 h-3.5 shrink-0" />
              <span>{language === 'bn' ? 'সরকার ও নির্বাচন' : 'Gov & Election'}</span>
              <span className="hidden xl:inline text-[9px] px-1 py-0.2 rounded bg-amber-400 text-amber-950 font-black">
                ৩০০ আসন
              </span>
            </button>

            {/* 3. Dropdown Groups */}
            {navDropdownSections.map((section) => {
              const isSectionActive = section.items.some((it) => it.id === activeTab);
              const isOpen = openDropdownId === section.id;

              return (
                <div key={section.id} className="relative">
                  <button
                    onClick={() => setOpenDropdownId(isOpen ? null : section.id)}
                    className={`flex items-center gap-1 xl:gap-1.5 px-2 xl:px-3 py-2 text-xs font-semibold rounded-xl transition-colors whitespace-nowrap ${
                      isSectionActive || isOpen
                        ? 'bg-slate-100 dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 font-bold border border-slate-300 dark:border-slate-700'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                    aria-expanded={isOpen}
                  >
                    <span>{language === 'bn' ? section.labelBn : section.labelEn}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform shrink-0 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Mega-Dropdown Menu */}
                  {isOpen && (
                    <div className="absolute left-0 mt-2 w-80 sm:w-96 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 px-3 py-1.5 border-b border-slate-100 dark:border-slate-800 mb-1">
                        {language === 'bn' ? section.labelBn : section.labelEn}
                      </div>

                      <div className="space-y-1">
                        {section.items.map((item) => {
                          const IconComp = item.icon;
                          const isItemActive = activeTab === item.id;
                          return (
                            <button
                              key={item.id}
                              onClick={() => handleSelectTab(item.id)}
                              className={`w-full flex items-start gap-3 p-2.5 rounded-xl text-left transition ${
                                isItemActive
                                  ? 'bg-emerald-50 dark:bg-emerald-950/60 text-[#006A4E] dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800'
                                  : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                              }`}
                            >
                              <div className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${
                                isItemActive
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                              }`}>
                                <IconComp className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-xs font-bold truncate">
                                  {language === 'bn' ? item.labelBn : item.labelEn}
                                </div>
                                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                  {language === 'bn' ? item.descBn : item.labelEn}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Controls: Search, Lang, Theme, Notifications, Role, PWA Install */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Quick Global Search Trigger */}
            <button
              onClick={onOpenSearch}
              className="flex items-center justify-center gap-2 min-w-[40px] min-h-[40px] px-2.5 xl:px-3 py-1.5 text-xs text-slate-500 bg-slate-100 dark:bg-slate-800 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              title="Search ONEBD"
              aria-label="Search ONEBD"
            >
              <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              <span className="hidden xl:inline">
                {language === 'bn' ? 'অনুসন্ধান করুন...' : 'Search...'}
              </span>
              <kbd className="hidden xl:inline text-[10px] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-1">
                ⌘K
              </kbd>
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => onLanguageChange(language === 'bn' ? 'en' : 'bn')}
              className="flex items-center justify-center gap-1 min-h-[40px] px-2 sm:px-2.5 py-1.5 text-xs font-medium border border-slate-200 dark:border-slate-700 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition"
              title={language === 'bn' ? 'Switch to English' : 'বাংলায় দেখুন'}
            >
              <Languages className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="sm:hidden font-semibold">{language === 'bn' ? 'EN' : 'বাং'}</span>
              <span className="hidden sm:inline">{language === 'bn' ? 'English' : 'বাংলা'}</span>
            </button>

            {/* Dark / Light Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              className="flex items-center justify-center min-w-[40px] min-h-[40px] p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition"
              title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
              aria-label={isDarkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Location-Aware Notification Center Trigger */}
            {onOpenNotifications && (
              <button
                onClick={onOpenNotifications}
                className="relative flex items-center justify-center min-w-[40px] min-h-[40px] p-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                title={
                  language === 'bn'
                    ? `বিজ্ঞপ্তি কেন্দ্র${userLocationLabel ? ` (${userLocationLabel})` : ''}`
                    : `Notification Center${userLocationLabel ? ` (${userLocationLabel})` : ''}`
                }
                aria-label={
                  language === 'bn'
                    ? `বিজ্ঞপ্তি কেন্দ্র (${unreadNotificationsCount} অপঠিত)`
                    : `Notification Center (${unreadNotificationsCount} unread)`
                }
              >
                <Bell className="w-4 h-4 text-[#006A4E] dark:text-emerald-400" />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute top-0.5 right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#F42A41] text-white text-[10px] font-bold flex items-center justify-center leading-none tabular-nums shadow-xs">
                    {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
                  </span>
                )}
              </button>
            )}

            {/* User Role Badge & Switcher Trigger */}
            {onOpenRoleModal && (
              <button
                onClick={onOpenRoleModal}
                className={`flex items-center justify-center gap-1.5 min-w-[40px] min-h-[40px] px-2 sm:px-2.5 py-1.5 rounded-lg text-xs font-bold transition shadow-xs ${
                  currentRole === 'admin'
                    ? 'bg-rose-600 text-white'
                    : currentRole === 'moderator'
                    ? 'bg-purple-600 text-white'
                    : currentRole === 'editor'
                    ? 'bg-blue-600 text-white'
                    : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800'
                }`}
                title={language === 'bn' ? 'ব্যবহারকারী ভূমিকা (নাগরিক/সম্পাদক/মডারেটর/অ্যাডমিন)' : 'Switch Role (Citizen/Editor/Moderator/Admin)'}
              >
                <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden md:inline">
                  {currentRole === 'admin'
                    ? language === 'bn' ? 'অ্যাডমিন' : 'Admin'
                    : currentRole === 'moderator'
                    ? language === 'bn' ? 'মডারেটর' : 'Moderator'
                    : currentRole === 'editor'
                    ? language === 'bn' ? 'সম্পাদক' : 'Editor'
                    : language === 'bn' ? 'নাগরিক' : 'Citizen'}
                </span>
              </button>
            )}

            {/* In-App PWA Install Button */}
            {!isInstalled && isInstallable && (
              <button
                onClick={install}
                className="hidden xl:flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-semibold rounded-lg shadow-sm transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'অ্যাপ ইনস্টল' : 'Install PWA'}</span>
              </button>
            )}

            {!isInstalled && isIOS && (
              <button
                onClick={() => setShowIOSGuide(true)}
                className="hidden xl:flex items-center gap-1 min-h-[40px] px-2.5 py-1.5 border border-slate-300 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Download className="w-3.5 h-3.5 text-slate-500" />
                <span>iOS App</span>
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex items-center justify-center min-w-[42px] min-h-[42px] p-2 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-200 dark:border-slate-800 max-h-[75vh] overflow-y-auto space-y-3">
            {/* Direct Home and Flagship Button */}
            <div className="grid grid-cols-2 gap-2 px-1">
              <button
                onClick={() => handleSelectTab('home')}
                className={`w-full text-center py-2.5 px-2 rounded-xl text-xs font-bold transition ${
                  activeTab === 'home'
                    ? 'bg-emerald-50 dark:bg-slate-800 text-[#006A4E] dark:text-emerald-400 border border-emerald-300 dark:border-emerald-800'
                    : 'bg-slate-100 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                {language === 'bn' ? '🏠 হোম' : '🏠 Home'}
              </button>
              <button
                onClick={() => handleSelectTab('gov-election')}
                className={`w-full text-center py-2.5 px-2 rounded-xl text-xs font-bold transition ${
                  activeTab === 'gov-election'
                    ? 'bg-[#006A4E] text-white'
                    : 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                }`}
              >
                {language === 'bn' ? '🏛️ সংসদ/নির্বাচন' : '🏛️ Gov/Elec'}
              </button>
            </div>

            {navDropdownSections.map((section, idx) => (
              <div key={idx} className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 px-3 mb-1.5">
                  {language === 'bn' ? section.labelBn : section.labelEn}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 px-1">
                  {section.items.map((item) => {
                    const IconComponent = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleSelectTab(item.id)}
                        className={`w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition ${
                          activeTab === item.id
                            ? 'bg-emerald-50 dark:bg-slate-800 text-[#006A4E] dark:text-emerald-400 font-bold border border-emerald-200 dark:border-emerald-800'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        <IconComponent className="w-4 h-4 shrink-0 text-slate-500" />
                        <span className="truncate">{language === 'bn' ? item.labelBn : item.labelEn}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Role Switcher in Mobile Drawer */}
            {onOpenRoleModal && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenRoleModal();
                  }}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold"
                >
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span>{language === 'bn' ? 'ব্যবহারকারী ভূমিকা (রোল):' : 'Current User Role:'}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-bold ${
                    currentRole === 'admin'
                      ? 'bg-rose-600 text-white'
                      : currentRole === 'moderator'
                      ? 'bg-purple-600 text-white'
                      : currentRole === 'editor'
                      ? 'bg-blue-600 text-white'
                      : 'bg-emerald-600 text-white'
                  }`}>
                    {currentRole === 'admin'
                      ? language === 'bn' ? 'অ্যাডমিন' : 'Admin'
                      : currentRole === 'moderator'
                      ? language === 'bn' ? 'মডারেটর' : 'Moderator'
                      : currentRole === 'editor'
                      ? language === 'bn' ? 'সম্পাদক' : 'Editor'
                      : language === 'bn' ? 'নাগরিক' : 'Citizen'}
                  </span>
                </button>
              </div>
            )}

            {!isInstalled && isInstallable && (
              <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={install}
                  className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#006A4E] text-white text-xs font-semibold rounded-xl"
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
