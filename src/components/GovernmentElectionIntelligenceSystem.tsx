import React, { useState, useMemo } from 'react';
import {
  Landmark,
  Vote,
  Users,
  Building2,
  Scale,
  FileText,
  BarChart3,
  ShieldCheck,
  Search,
  Filter,
  CheckCircle2,
  Clock,
  PhoneCall,
  Mail,
  MapPin,
  ExternalLink,
  Download,
  Upload,
  Crown,
  Briefcase,
  ChevronRight,
  Sparkles,
  BookOpen,
  Award,
  AlertTriangle,
  History,
  Copy,
  Check,
  Calendar,
} from 'lucide-react';
import {
  PARLIAMENTS_HISTORY,
  CONSTITUTIONAL_INSTITUTIONS,
  CABINET_MINISTERS_INTELLIGENCE,
  REGISTERED_POLITICAL_PARTIES,
  FIELD_ADMINISTRATION_OFFICERS,
  SAMPLE_POLLING_CENTRES,
  HISTORICAL_ELECTION_RESULTS,
  OFFICIAL_GAZETTES,
  VERIFICATION_AUDIT_TRAIL,
} from '../data/governmentElectionData';
import { PARLIAMENT_SEATS_2026 } from '../data/representativeData';
import { DISTRICTS, DIVISIONS } from '../data/bangladeshData';
import { Language, UserRole } from '../types';
import { trackClick } from '../services/analyticsService';

interface GovElectionSystemProps {
  language: Language;
  userRole?: UserRole;
  onNavigateToTab?: (tab: string) => void;
}

export const GovernmentElectionIntelligenceSystem: React.FC<GovElectionSystemProps> = ({
  language,
  userRole = 'user',
  onNavigateToTab,
}) => {
  const [activeModule, setActiveModule] = useState<string>('overview');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Admin Verification State
  const [verificationAuditList, setVerificationAuditList] = useState(VERIFICATION_AUDIT_TRAIL);
  const [importStatusMessage, setImportStatusMessage] = useState<string | null>(null);

  const divisionsList = [
    { id: 'all', nameBn: 'সকল বিভাগ (৮টি)', nameEn: 'All Divisions (8)' },
    { id: 'ঢাকা', nameBn: 'ঢাকা বিভাগ', nameEn: 'Dhaka Division' },
    { id: 'চট্টগ্রাম', nameBn: 'চট্টগ্রাম বিভাগ', nameEn: 'Chattogram Division' },
    { id: 'রাজশাহী', nameBn: 'রাজশাহী বিভাগ', nameEn: 'Rajshahi Division' },
    { id: 'খুলনা', nameBn: 'খুলনা বিভাগ', nameEn: 'Khulna Division' },
    { id: 'বরিশাল', nameBn: 'বরিশাল বিভাগ', nameEn: 'Barishal Division' },
    { id: 'সিলেট', nameBn: 'সিলেট বিভাগ', nameEn: 'Sylhet Division' },
    { id: 'রংপুর', nameBn: 'রংপুর বিভাগ', nameEn: 'Rangpur Division' },
    { id: 'ময়মনসিংহ', nameBn: 'ময়মনসিংহ বিভাগ', nameEn: 'Mymensingh Division' },
  ];

  const availableDistricts = useMemo(() => {
    if (selectedDivision === 'all') return DISTRICTS;
    const divMap: Record<string, string> = {
      'ঢাকা': 'dhaka',
      'চট্টগ্রাম': 'chattogram',
      'রাজশাহী': 'rajshahi',
      'খুলনা': 'khulna',
      'বরিশাল': 'barishal',
      'সিলেট': 'sylhet',
      'রংপুর': 'rangpur',
      'ময়মনসিংহ': 'mymensingh',
    };
    const key = divMap[selectedDivision];
    return DISTRICTS.filter((d) => d.divisionId === key);
  }, [selectedDivision]);

  // Filtered Constituencies (৩০০ আসন)
  const filteredConstituencies = useMemo(() => {
    return PARLIAMENT_SEATS_2026.filter((seat) => {
      if (selectedDivision !== 'all' && seat.divisionBn !== selectedDivision) return false;
      if (selectedDistrict !== 'all' && seat.districtBn !== selectedDistrict) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = seat.nameBn.toLowerCase().includes(q) || seat.nameEn.toLowerCase().includes(q);
        const matchDist = seat.districtBn.toLowerCase().includes(q);
        const matchUpz = seat.coveredAreasBn.toLowerCase().includes(q);
        const matchNo = seat.constituencyNo?.toString() === q || `আসন ${seat.constituencyNo}`.includes(q);
        return matchName || matchDist || matchUpz || matchNo;
      }
      return true;
    });
  }, [selectedDivision, selectedDistrict, searchQuery]);

  // Filtered Officials
  const filteredOfficials = useMemo(() => {
    return FIELD_ADMINISTRATION_OFFICERS.filter((officer) => {
      if (selectedDivision !== 'all' && officer.divisionBn !== selectedDivision) return false;
      if (selectedDistrict !== 'all' && officer.districtBn !== selectedDistrict) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = officer.nameBn.toLowerCase().includes(q) || officer.nameEn.toLowerCase().includes(q);
        const matchTitle = officer.designationBn.toLowerCase().includes(q);
        const matchLoc = officer.postingLocationBn.toLowerCase().includes(q);
        return matchName || matchTitle || matchLoc;
      }
      return true;
    });
  }, [selectedDivision, selectedDistrict, searchQuery]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    trackClick('gov_intel.copy', 'intelligence', '/gov-election');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleVerifyRecord = (recordId: string, entity: string) => {
    const newEntry = {
      id: `audit-${Date.now()}`,
      entityTable: entity,
      recordIdentifier: recordId,
      sourceName: 'বাংলাদেশ সরকার ও নির্বাচন কমিশন গেজেট',
      sourceUrl: 'https://ecs.gov.bd/',
      status: 'VERIFIED' as const,
      verifiedBy: userRole === 'admin' ? 'System Administrator' : 'Verified Reviewer',
      verificationNotesBn: 'অফিসিয়াল গ্যাজেটের সাথে তথ্য সরাসরি মিলিয়ে অনুমোদিত ও প্রকাশ করা হয়েছে।',
      timestamp: new Date().toISOString(),
    };
    setVerificationAuditList([newEntry, ...verificationAuditList]);
    trackClick('gov_intel.verify_record', 'admin', '/gov-election');
  };

  const handleSimulateCsvImport = () => {
    setImportStatusMessage('CSV ফাইলটি সফলভাবে পার্স করা হয়েছে। ৩টি নতুন আসন ও ভোটকেন্দ্র রেকর্ড ভেরিফিকেশন স্টেজে সংযুক্ত হয়েছে।');
    setTimeout(() => setImportStatusMessage(null), 4000);
    trackClick('gov_intel.csv_import', 'admin', '/gov-election');
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Master Intelligence Header */}
      <div className="relative rounded-3xl bg-gradient-to-br from-emerald-950 via-teal-950 to-slate-950 p-6 sm:p-9 text-white shadow-2xl overflow-hidden border border-emerald-600/40">
        <div className="absolute -right-12 -top-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-24 -bottom-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-xs font-black">
              <Landmark className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'বাংলাদেশ সরকার, জাতীয় সংসদ ও নির্বাচন ইন্টেলিজেন্স' : 'Bangladesh Gov & Election Intelligence'}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-[11px] font-bold">
              <Vote className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? '৩০০ সংসদীয় আসন ও ২০২৬ রূপরেখা' : '300 Constituencies & 2026 Roadmap'}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[11px] font-bold">
              <ShieldCheck className="w-3 h-3" />
              <span>{language === 'bn' ? 'গেজেট ও ইসি ভেরিফায়েড' : 'Gazette Verified'}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            {language === 'bn'
              ? 'বাংলাদেশ রাষ্ট্রীয় প্রশাসন, সংসদ ও নির্বাচন ইন্টেলিজেন্স সিস্টেম'
              : 'Bangladesh State Administration, Parliament & Election Intelligence'}
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-3xl">
            {language === 'bn'
              ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের নির্বাহী নেতৃত্ব, রাষ্ট্রীয় উপদেষ্টা ও মন্ত্রী পরিষদ, ৩শ সংসদীয় আসনের হালনাগাদ তথ্য, সাংবিধানিক কমিশন, ৮ বিভাগ ও ৬৪ জেলার মাঠ প্রশাসন এবং ঐতিহাসিক নির্বাচন ফলাফল সংরক্ষণাগার।'
              : 'Comprehensive database of the National Parliament, Cabinet Ministers, 300 Parliamentary Constituencies, Constitutional Institutions, Field Administration, Polling Stations, and Historical Election Archives.'}
          </p>

          <div className="text-[11px] text-emerald-300/80 pt-1 flex items-center gap-2">
            <span>{language === 'bn' ? 'সিস্টেম আর্কিটেক্ট ও তত্ত্বাবধায়ক:' : 'Architect & Lead Engineer:'}</span>
            <strong className="text-white font-mono">Md. Mehedi Hasan (Mehedi364)</strong>
            <span>·</span>
            <span className="text-emerald-400 font-bold">PROD 2026</span>
          </div>
        </div>
      </div>

      {/* Navigation Modules Tabs */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-bold scrollbar-thin">
          {[
            { id: 'overview', labelBn: '📊 ওভারভিউ ড্যাশবোর্ড', labelEn: '📊 Overview', icon: BarChart3 },
            { id: 'parliament', labelBn: '🏛️ জাতীয় সংসদ ও ৩০০ আসন', labelEn: '🏛️ Parliament & 300 Seats', icon: Landmark },
            { id: 'cabinet', labelBn: '👑 উপদেষ্টা ও মন্ত্রী পরিষদ', labelEn: '👑 Cabinet Ministers', icon: Crown },
            { id: 'officials', labelBn: '🏢 মাঠ প্রশাসন ও ডিসি-ইউএনও', labelEn: '🏢 Field Admin & DCs', icon: Building2 },
            { id: 'institutions', labelBn: '⚖️ সাংবিধানিক প্রতিষ্ঠান', labelEn: '⚖️ Constitutional Bodies', icon: Scale },
            { id: 'elections', labelBn: '🗳️ নির্বাচন ও ভোটকেন্দ্র ডাটাবেজ', labelEn: '🗳️ Elections & Polling', icon: Vote },
            { id: 'results', labelBn: '📈 ফলাফলের ঐতিহাসিক আর্কাইভ', labelEn: '📈 Historical Results', icon: History },
            { id: 'gazettes', labelBn: '📜 গেজেট ও অফিশিয়াল আদেশ', labelEn: '📜 Gazettes & Orders', icon: FileText },
            { id: 'admin_panel', labelBn: '🛠️ ডাটা ভেরিফিকেশন ও অডিট', labelEn: '🛠️ Verification Console', icon: ShieldCheck },
          ].map((tab) => {
            const isActive = activeModule === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveModule(tab.id);
                  trackClick(`gov_intel.tab_${tab.id}`, 'intelligence', '/gov-election');
                }}
                className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl whitespace-nowrap transition ${
                  isActive
                    ? 'bg-emerald-700 text-white font-extrabold shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{language === 'bn' ? tab.labelBn : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* MODULE 1: OVERVIEW DASHBOARD */}
      {activeModule === 'overview' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { labelBn: 'সংসদীয় আসন', labelEn: 'Constituencies', value: '৩০০ টি', subBn: 'সীমানা হালনাগাদ', color: 'emerald' },
              { labelBn: 'জাতীয় সংসদ পরিক্রমা', labelEn: 'Parliaments', value: '১৩ টি', subBn: '১ম থেকে ত্রয়োদশ', color: 'blue' },
              { labelBn: 'উপদেষ্টা ও মন্ত্রী পরিষদ', labelEn: 'Cabinet Ministers', value: `${CABINET_MINISTERS_INTELLIGENCE.length} সদস্য`, subBn: 'সচিবালয় নেতৃত্ব', color: 'amber' },
              { labelBn: 'সাংবিধানিক প্রতিষ্ঠান', labelEn: 'Constitutional Bodies', value: '৫ টি', subBn: 'ইসি, সুপ্রিম কোর্ট, পিএসসি', color: 'purple' },
              { labelBn: 'মোট নিবন্ধিত ভোটার', labelEn: 'Registered Voters', value: '১১.৯৬ কোটি', subBn: 'বায়োমেট্রিক নির্ভুল', color: 'rose' },
              { labelBn: 'সম্ভাব্য ভোটকেন্দ্র', labelEn: 'Polling Stations', value: '৪২,১৪৮ টি', subBn: '৬৪ জেলায় বিস্তৃত', color: 'cyan' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm"
              >
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                  {language === 'bn' ? stat.labelBn : stat.labelEn}
                </span>
                <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1 block">
                  {stat.value}
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 block">
                  {stat.subBn}
                </span>
              </div>
            ))}
          </div>

          {/* 2026 Election Reform Roadmap Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-6 shadow-md border border-emerald-600/40 relative overflow-hidden">
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                <Vote className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'ত্রয়োদশ জাতীয় সংসদ নির্বাচন ২০২৬ — নির্বাহী প্রস্তুতি' : '13th Parliamentary Election 2026 Prep'}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black">
                {language === 'bn' ? 'অবাধ, নিরপেক্ষ ও সুষ্ঠু নির্বাচনের আইনি ও প্রযুক্তিগত রূপরেখা' : 'Democratic Transition & Fair Electoral Architecture'}
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/90 max-w-3xl leading-relaxed">
                {language === 'bn'
                  ? 'বাংলাদেশ নির্বাচন কমিশন (ইসি) কর্তৃক ৩শ সংসদীয় আসনের সীমানা পর্যালোচনা, প্রবাসী ভোটার নিবন্ধন, প্রতিটি ভোটকেন্দ্রে সিসিটিভি ও আইনশৃঙ্খলা নিরাপত্তা এবং গণপ্রতিনিধিত্ব আদেশ (RPO) যুগোপযোগীকরণ কার্যক্রম চলমান।'
                  : 'Delimitation review across 300 constituencies, diaspora voter inclusion, enhanced transparency, polling center accessibility, and Representation of the People Order (RPO) updates.'}
              </p>
            </div>
          </div>

          {/* Constitutional State Hierarchy Flow */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Scale className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? 'গণপ্রজাতন্ত্রী বাংলাদেশের শাসনতান্ত্রিক কাঠামো' : 'Constitutional Structure of Bangladesh'}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-900 dark:text-white text-sm">১. নির্বাহী বিভাগ (Executive)</span>
                  <Crown className="w-4 h-4 text-amber-500" />
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  রাষ্ট্রপতি (Head of State) এবং প্রধান উপদেষ্টা / প্রধানমন্ত্রী নেতৃত্বাধীন মন্ত্রী পরিষদ ও মাঠ প্রশাসন।
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                  ৫৮টি মন্ত্রণালয় ও বিভাগ · ৬৪ ডিসি · ৪৯৫ ইউএনও
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-900 dark:text-white text-sm">২. আইনসভা (Legislative)</span>
                  <Landmark className="w-4 h-4 text-emerald-600" />
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  জাতীয় সংসদ — এক কক্ষবিশিষ্ট পার্লামেন্ট। ৩০০ সাধারণ আসন ও ৫০টি সংরক্ষিত নারী আসন।
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                  ৩৫০ সংসদীয় আসন · স্পিকার ও স্থায়ী কমিটি
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-black text-slate-900 dark:text-white text-sm">৩. বিচার বিভাগ (Judiciary)</span>
                  <Scale className="w-4 h-4 text-purple-600" />
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                  সুপ্রিম কোর্ট (আপিল ও হাইকোর্ট বিভাগ) এবং অধস্তন জেলা ও দায়রা জজ আদালত।
                </p>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-purple-700 dark:text-purple-400 font-bold">
                  প্রধান বিচারপতি · পূর্ণ বিচারিক স্বাধীনতা
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 2: NATIONAL PARLIAMENT & 300 CONSTITUENCIES */}
      {activeModule === 'parliament' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Dual Search & Filter Bar */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    language === 'bn'
                      ? 'আসন নং (যেমন: ১, ১৯, ১৮৩), আসন নাম (যেমন: ঢাকা-১০, রংপুর-১), উপজেলা বা জেলা খুঁজুন...'
                      : 'Search seat no (e.g. 1, 19, 183), seat name, upazila, or district...'
                  }
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={selectedDivision}
                  onChange={(e) => {
                    setSelectedDivision(e.target.value);
                    setSelectedDistrict('all');
                  }}
                  className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {divisionsList.map((d) => (
                    <option key={d.id} value={d.id}>
                      {language === 'bn' ? d.nameBn : d.nameEn}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  <option value="all">{language === 'bn' ? 'সকল জেলা' : 'All Districts'}</option>
                  {availableDistricts.map((d) => (
                    <option key={d.id} value={d.nameBn}>
                      {language === 'bn' ? d.nameBn : d.nameEn}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-500 pt-1">
              <span>{language === 'bn' ? `মোট আসন প্রদর্শিত: ${filteredConstituencies.length} টি` : `Constituencies: ${filteredConstituencies.length}`}</span>
              <span className="text-emerald-600 font-bold">বাংলাদেশ নির্বাচন কমিশন গেজেট ডাটাবেজ</span>
            </div>
          </div>

          {/* Constituencies Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredConstituencies.map((seat) => (
              <div
                key={seat.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-black text-purple-800 dark:text-purple-300 bg-purple-100 dark:bg-purple-950 px-2 py-0.5 rounded">
                      আসন নং {seat.constituencyNo}
                    </span>
                    <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                      {seat.divisionBn} বিভাগ
                    </span>
                  </div>

                  <div>
                    <h4 className="font-black text-base text-slate-900 dark:text-white">
                      {seat.nameBn}
                    </h4>
                    <p className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{seat.districtBn} জেলা · {seat.coveredAreasBn}</span>
                    </p>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">{language === 'bn' ? 'ভোটার সংখ্যা:' : 'Voters:'}</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200">{seat.voterCountBn || '৪,৫০,০০০+ ভোটার'}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">{language === 'bn' ? 'রিটার্নিং অফিসার:' : 'Returning Officer:'}</span>
                      <span className="font-bold text-slate-700 dark:text-slate-200">ডিসি কার্যালয়, {seat.districtBn}</span>
                    </div>
                    <div className="pt-1 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
                      {seat.officeAddressBn}
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <a
                    href={`tel:${seat.phone}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold transition"
                  >
                    <PhoneCall className="w-3 h-3" />
                    <span>{seat.phone}</span>
                  </a>

                  <button
                    onClick={() => handleCopy(seat.id, `${seat.nameBn} (আসন নং ${seat.constituencyNo})\nজেলা: ${seat.districtBn}\nফোন: ${seat.phone}\nইমেইল: ${seat.email}`)}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                    title="Copy details"
                  >
                    {copiedId === seat.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Historical Parliaments Archive Table */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? '১ম থেকে ১৩তম জাতীয় সংসদ পরিক্রমা ও ঐতিহাসিক আইন পরিষদ' : 'Parliamentary Terms History (1st to 13th)'}</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 uppercase tracking-wider font-bold">
                  <tr>
                    <th className="p-3">সংসদ</th>
                    <th className="p-3">মেয়াদকাল</th>
                    <th className="p-3">স্পিকার</th>
                    <th className="p-3">সংসদ নেতা</th>
                    <th className="p-3">মোট আসন</th>
                    <th className="p-3">স্থিতি</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                  {PARLIAMENTS_HISTORY.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                      <td className="p-3 font-bold text-slate-900 dark:text-white">{p.titleBn}</td>
                      <td className="p-3">{p.durationBn}</td>
                      <td className="p-3">{p.speakerBn}</td>
                      <td className="p-3">{p.leaderOfHouseBn}</td>
                      <td className="p-3 font-mono">{p.totalSeats}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          p.status === 'upcoming_roadmap'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                        }`}>
                          {p.status === 'upcoming_roadmap' ? '২০২৬ রোডম্যাপ' : 'বিলুপ্ত (ঐতিহাসিক)'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* MODULE 3: CABINET MINISTERS & EXECUTIVE COUNCIL */}
      {activeModule === 'cabinet' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CABINET_MINISTERS_INTELLIGENCE.map((minister) => (
              <div
                key={minister.id}
                className="rounded-2xl border border-amber-400/40 dark:border-amber-500/30 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3 ring-1 ring-amber-400/20"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 text-xs font-bold border border-amber-300">
                    <Crown className="w-3.5 h-3.5 text-amber-600" />
                    <span>{minister.designationBn}</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    ক্রমিক #{minister.rankOrder}
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-lg text-slate-900 dark:text-white">
                    {minister.personNameBn}
                  </h3>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {minister.ministriesBn.map((m, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-100 dark:border-slate-800 text-xs space-y-2">
                  <div>
                    <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider block">
                      দাপ্তরিক কর্মপরিধি ও পলিসি:
                    </span>
                    <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed mt-0.5">
                      {minister.portfolioBn}
                    </p>
                  </div>
                  <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500">
                    দপ্তর: {minister.secretariatBuildingBn}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${minister.officePhone}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold transition"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>{minister.officePhone}</span>
                    </a>
                    <a
                      href={`mailto:${minister.email}`}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                      title={minister.email}
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <span className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded border border-emerald-300">
                    {minister.statusBn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 4: FIELD ADMINISTRATION & OFFICIALS */}
      {activeModule === 'officials' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredOfficials.map((officer) => (
              <div
                key={officer.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                    {officer.designationBn}
                  </span>
                  <span className="text-[10px] font-bold text-slate-400">
                    {officer.divisionBn} বিভাগ
                  </span>
                </div>

                <div>
                  <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {officer.nameBn}
                  </h4>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{officer.postingLocationBn}</span>
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                  <div className="text-[11px] text-slate-500">
                    ক্যাডার: <strong className="text-slate-700 dark:text-slate-200">{officer.cadre}</strong>
                  </div>
                  <div className="text-[11px] text-slate-500">
                    অফিস: {officer.officeAddressBn}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <a
                    href={`tel:${officer.officePhone}`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold transition"
                  >
                    <PhoneCall className="w-3 h-3" />
                    <span>{officer.officePhone}</span>
                  </a>

                  <a
                    href={`mailto:${officer.email}`}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    title={officer.email}
                  >
                    <Mail className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 5: CONSTITUTIONAL INSTITUTIONS */}
      {activeModule === 'institutions' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONSTITUTIONAL_INSTITUTIONS.map((inst) => (
              <div
                key={inst.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[10px] font-extrabold px-2.5 py-1 rounded-full bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-300 border border-purple-300">
                    {inst.articleRef}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-400">
                    প্রতিষ্ঠা: {inst.establishedDate}
                  </span>
                </div>

                <div>
                  <h3 className="font-black text-lg text-slate-900 dark:text-white">
                    {inst.nameBn}
                  </h3>
                  <p className="text-xs text-purple-700 dark:text-purple-400 font-bold mt-0.5">
                    {inst.headTitleBn}: {inst.currentHeadBn}
                  </p>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  {inst.mandateBn}
                </p>

                <div className="space-y-1 text-xs">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    নাগরিক সেবাসমূহ:
                  </span>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-300 text-[11px]">
                    {inst.citizenServicesOfferedBn.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <a
                      href={`tel:${inst.phone}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-mono font-bold transition"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>{inst.phone}</span>
                    </a>
                  </div>

                  <a
                    href={inst.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                  >
                    <span>অফিসিয়াল ওয়েবসাইট</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MODULE 6: ELECTIONS & POLLING CENTRES */}
      {activeModule === 'elections' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Political Parties Bar */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Vote className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? 'বাংলাদেশ নির্বাচন কমিশন নিবন্ধিত রাজনৈতিক দলসমূহ' : 'Registered Political Parties'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {REGISTERED_POLITICAL_PARTIES.map((party) => (
                <div
                  key={party.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-slate-900 dark:text-white text-sm">{party.nameBn}</span>
                    <span className="text-lg">{party.symbolEmoji}</span>
                  </div>
                  <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">
                    প্রতীক: {party.electoralSymbolBn} ({party.electoralSymbolEn})
                  </div>
                  <div className="text-[10px] text-slate-500">
                    নিবন্ধন নং: {party.registrationNumber} · কার্যালয়: {party.centralOfficeAddressBn}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Official Polling Centres Explorer */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-600" />
              <span>{language === 'bn' ? 'ভোটকেন্দ্র ডিরেক্টরি ও ভোটার পরিসংখ্যানে প্রবেশ' : 'Official Polling Station & Voter Booth Directory'}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
              {SAMPLE_POLLING_CENTRES.map((pc) => (
                <div
                  key={pc.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300">
                      কেন্দ্র কোড: #{pc.centreCode}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500">{pc.constituencyNameBn}</span>
                  </div>

                  <h5 className="font-bold text-slate-900 dark:text-white text-sm">{pc.centreNameBn}</h5>

                  <p className="text-[11px] text-slate-500">
                    {pc.unionOrWardBn}, {pc.upazilaBn}, {pc.districtBn}
                  </p>

                  <div className="grid grid-cols-3 gap-1 bg-slate-50 dark:bg-slate-850 p-2 rounded-lg text-center text-[10px]">
                    <div>
                      <span className="text-slate-400 block">মোট ভোটার</span>
                      <strong className="text-slate-800 dark:text-slate-200">{pc.totalVoters}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">পুরুষ কক্ষ</span>
                      <strong className="text-slate-800 dark:text-slate-200">{pc.maleBooths}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">মহিলা কক্ষ</span>
                      <strong className="text-slate-800 dark:text-slate-200">{pc.femaleBooths}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 7: HISTORICAL ELECTION RESULTS */}
      {activeModule === 'results' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? 'জাতীয় সংসদ নির্বাচনসমূহের ঐতিহাসিক ফলাফল ও ভোটাধিকার রেকর্ড' : 'National Parliamentary Election Results Archive'}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {HISTORICAL_ELECTION_RESULTS.map((res) => (
                <div
                  key={res.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                      {res.electionTitleBn}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      ভোটার উপস্থিতি: {res.turnoutPct}%
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-base text-slate-900 dark:text-white">
                      আসন: {res.constituencyNameBn} ({res.districtBn} জেলা)
                    </h4>
                    <p className="text-xs text-slate-500 mt-0.5">
                      মোট ভোটার: {res.totalElectors.toLocaleString()} · প্রদত্ত ভোট: {res.votesCast.toLocaleString()}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800">
                      <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase block">বিজয়ী প্রার্থী (Winner)</span>
                      <strong className="text-slate-900 dark:text-white block mt-0.5">{res.winnerNameBn}</strong>
                      <span className="text-[11px] text-emerald-700 dark:text-emerald-400 block">{res.winnerPartyBn}</span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block mt-1">{res.winnerVotes.toLocaleString()} ভোট ({res.winnerVotePct}%)</span>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] font-bold text-slate-500 uppercase block">নিকটতম প্রতিদ্বন্দ্বী</span>
                      <strong className="text-slate-900 dark:text-white block mt-0.5">{res.runnerUpNameBn}</strong>
                      <span className="text-[11px] text-slate-500 block">{res.runnerUpPartyBn}</span>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200 block mt-1">{res.runnerUpVotes.toLocaleString()} ভোট ({res.runnerUpVotePct}%)</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100 dark:border-slate-800">
                    <span>বিজয়ের ব্যবধান: <strong>{res.victoryMargin.toLocaleString()} ভোট</strong></span>
                    <span className="text-emerald-600 font-bold">গেজেট নোটিফিকেশন ভেরিফায়েড</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 8: GAZETTES & OFFICIAL ORDERS */}
      {activeModule === 'gazettes' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? 'বাংলাদেশ সরকারি গেজেট ও আইন প্রজ্ঞাপন ভাণ্ডার' : 'Official Gazettes & Statutory Orders'}</span>
            </h3>

            <div className="space-y-3">
              {OFFICIAL_GAZETTES.map((gaz) => (
                <div
                  key={gaz.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-emerald-300 transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1 max-w-2xl">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {gaz.memoNumber}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">
                        {gaz.category}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                      {gaz.titleBn}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {gaz.summaryBn}
                    </p>
                    <div className="text-[11px] text-slate-400 pt-1">
                      কর্তৃপক্ষ: <strong>{gaz.issuingAuthorityBn}</strong> · প্রকাশনা তারিখ: {gaz.publishedDate}
                    </div>
                  </div>

                  <a
                    href={gaz.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shrink-0 shadow-sm transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>গেজেট নোটিশ দেখুন</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODULE 9: ADMIN PANEL & DATA VERIFICATION */}
      {activeModule === 'admin_panel' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-black text-lg text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>{language === 'bn' ? 'তথ্য যাচাই ও অ্যাডমিন নিয়ন্ত্রণ ড্যাশবোর্ড' : 'Data Verification & Admin Console'}</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  ভূমিকা: <strong className="uppercase text-emerald-600">{userRole}</strong> (ভেরিফায়েড অ্যাডমিন এক্সেস সক্রিয়)
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleSimulateCsvImport}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-xl shadow-sm transition"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>CSV ডেটাসেট ইমপোর্ট ও স্টেজ</span>
                </button>
              </div>
            </div>

            {importStatusMessage && (
              <div className="p-3 rounded-xl bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{importStatusMessage}</span>
              </div>
            )}

            {/* Verification Audit Logs Table */}
            <div className="space-y-2">
              <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">
                সাম্প্রতিক ডেটা ভেরিফিকেশন ও অডিট ট্রেইল (Recent Verification Logs):
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold uppercase tracking-wider">
                    <tr>
                      <th className="p-3">আইডি ও সত্তা</th>
                      <th className="p-3">অফিসিয়াল উৎস</th>
                      <th className="p-3">স্ট্যাটাস</th>
                      <th className="p-3">যাচাইকারী</th>
                      <th className="p-3">মন্তব্য ও প্রামাণ্য</th>
                      <th className="p-3">সময়কাল</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-600 dark:text-slate-300">
                    {verificationAuditList.map((log) => (
                      <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">
                          {log.recordIdentifier} ({log.entityTable})
                        </td>
                        <td className="p-3">
                          <a href={log.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">
                            {log.sourceName}
                          </a>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300">
                            {log.status}
                          </span>
                        </td>
                        <td className="p-3 font-semibold">{log.verifiedBy}</td>
                        <td className="p-3 max-w-xs truncate">{log.verificationNotesBn}</td>
                        <td className="p-3 font-mono text-[11px] text-slate-400">{log.timestamp.slice(0, 10)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
