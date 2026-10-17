import React, { useId, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  Building,
  Check,
  CheckCircle2,
  ChevronRight,
  Coins,
  Compass,
  Copy,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartPulse,
  MapPin,
  Phone,
  PhoneCall,
  RefreshCw,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Ticket,
  TrendingUp,
  Users,
  Calculator,
  Send,
  Heart,
  MessageSquare,
} from 'lucide-react';
import {
  BBS_STATISTICS,
  CITIZEN_SERVICES,
  DIVISIONS,
  PUBLIC_NOTICES,
} from '../data/bangladeshData';
import { locationService } from '../services/administrativeLocationService';
import { POLICE_STATION_CONTACTS, PoliceStationContact } from '../data/policeDirectoryData';
import { CitizenService, Language } from '../types';
import { WeatherWidget } from './WeatherWidget';
import { trackClick } from '../services/analyticsService';

interface HomeOverviewProps {
  language: Language;
  onTabChange: (tab: string) => void;
  onOpenSearch: () => void;
  onSelectService: (service: CitizenService) => void;
  onSelectDivision: (divId: string) => void;
  onSelectPolice?: (query?: string) => void;
  onSelectCivic?: (locationContext?: { districtBn?: string; upazilaBn?: string; landmarkBn?: string }) => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({
  language,
  onTabChange,
  onOpenSearch,
  onSelectService,
  onSelectDivision,
  onSelectPolice,
  onSelectCivic,
}) => {
  const topServices = CITIZEN_SERVICES.filter((s) => s.isPopular).slice(0, 6);
  const topNotices = PUBLIC_NOTICES.slice(0, 3);
  const keyStats = BBS_STATISTICS.slice(0, 4);

  // Cascading Location Selector State for Home Overview
  const [homeDivId, setHomeDivId] = useState<string>('div-30'); // Default: Dhaka
  const [homeDistId, setHomeDistId] = useState<string>('dist-3033'); // Default: Gazipur
  const [homeSubId, setHomeSubId] = useState<string>('upz-3033-02'); // Default: Kaliakair
  const [homeLeafId, setHomeLeafId] = useState<string>('');
  const [homeCopiedPhone, setHomeCopiedPhone] = useState<string | null>(null);

  const homeDivSelectId = useId();
  const homeDistSelectId = useId();
  const homeSubSelectId = useId();
  const homeLeafSelectId = useId();

  const homeDivisions = useMemo(() => locationService.getChildren(null, 'division'), []);
  const homeDistricts = useMemo(() => {
    if (!homeDivId) return [];
    return locationService.getChildren(homeDivId, 'district');
  }, [homeDivId]);
  const homeSubDistricts = useMemo(() => {
    if (!homeDistId) return [];
    return locationService.getChildren(homeDistId);
  }, [homeDistId]);
  const homeLeaves = useMemo(() => {
    if (!homeSubId) return [];
    return locationService.getChildren(homeSubId);
  }, [homeSubId]);

  const homeFocusId = homeLeafId || homeSubId || homeDistId || homeDivId;
  const homeFocusLoc = locationService.getById(homeFocusId);
  const homeBreadcrumbs = locationService.getBreadcrumbs(homeFocusId);

  const homeMatchedPolice = useMemo<PoliceStationContact | null>(() => {
    const subObj = locationService.getById(homeSubId);
    const distObj = locationService.getById(homeDistId);
    if (!subObj && !distObj) return null;

    const subNameBn = subObj?.nameBn.trim().toLowerCase() || '';
    const subNameEn = subObj?.nameEn.trim().toLowerCase() || '';
    const distNameBn = distObj?.nameBn.trim().toLowerCase() || '';

    let found = POLICE_STATION_CONTACTS.find((p) => {
      const pStationBn = p.stationBn.toLowerCase();
      const pStationEn = p.stationEn.toLowerCase();
      return (
        (subNameBn && (pStationBn.includes(subNameBn) || subNameBn.includes(pStationBn))) ||
        (subNameEn && (pStationEn.includes(subNameEn) || subNameEn.includes(pStationEn)))
      );
    });

    if (!found && distNameBn) {
      found = POLICE_STATION_CONTACTS.find((p) => {
        return (
          p.districtBn.toLowerCase().includes(distNameBn) ||
          distNameBn.includes(p.districtBn.toLowerCase())
        );
      });
    }

    return found || null;
  }, [homeSubId, homeDistId]);

  const handleCopyHomePhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    setHomeCopiedPhone(phone);
    setTimeout(() => setHomeCopiedPhone(null), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#006A4E] via-[#005840] to-[#003829] p-6 sm:p-10 text-white overflow-hidden shadow-lg border border-emerald-800">
        {/* Subtle decorative background circles reminiscent of national flag motif */}
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-[#F42A41]/20 blur-2xl pointer-events-none" />
        <div className="absolute right-12 bottom-6 w-48 h-48 rounded-full bg-emerald-400/10 blur-xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold text-emerald-200 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#F42A41]" />
            <span>{language === 'bn' ? 'এক বাংলাদেশ · এক ঠিকানা' : 'One Bangladesh. One Place.'}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            {language === 'bn'
              ? 'বাংলাদেশ সরকারি তথ্য ও নাগরিক সেবা সুপার প্ল্যাটফর্ম'
              : 'Bangladesh Government Information & Citizen Services Platform'}
          </h1>

          <p className="mt-3 text-xs sm:text-base text-emerald-100 max-w-2xl leading-relaxed">
            {language === 'bn'
              ? 'এনআইডি, ই-পাসপোর্ট, জন্ম নিবন্ধন, জমির খতিয়ান ও আয়করের সঠিক অফিশিয়াল নির্দেশিকা, লাইভ আবহাওয়া এবং ৬৪ জেলার প্রশাসনিক উপাত্ত।'
              : 'Verified statutory citizen service guides, live divisional weather, 64-district administration, and official BBS census metrics.'}
          </p>

          {/* Large Hero Search Box */}
          <div className="mt-6 flex flex-col sm:flex-row items-center gap-2 max-w-xl">
            <div
              onClick={onOpenSearch}
              className="w-full flex items-center gap-3 px-4 py-3 bg-white text-slate-800 rounded-2xl shadow-md cursor-pointer hover:bg-slate-50 transition"
            >
              <Search className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-xs sm:text-sm text-slate-500 font-medium truncate">
                {language === 'bn'
                  ? 'এনআইডি সংশোধন, ই-পাসপোর্ট, খতিয়ান বা সার্কুলার খুঁজুন...'
                  : 'Search NID correction, e-Passport, Khatian, notices...'}
              </span>
              <kbd className="hidden sm:inline ml-auto text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded border border-slate-200">
                ⌘K
              </kbd>
            </div>
          </div>

          {/* Quick Counter Chips: Statutory 8 Divisions, 64 Districts, 495 Upazilas, 4571 Unions, 16.98 Cr Population */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
            <button
              onClick={() => onTabChange('locations')}
              className="text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/15 transition border border-white/10"
            >
              <span className="block text-emerald-300 text-[11px] font-medium">{language === 'bn' ? 'মোট বিভাগ' : 'Divisions'}</span>
              <span className="text-lg font-bold text-white">৮ টি</span>
            </button>
            <button
              onClick={() => onTabChange('locations')}
              className="text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/15 transition border border-white/10"
            >
              <span className="block text-emerald-300 text-[11px] font-medium">{language === 'bn' ? 'প্রশাসনিক জেলা' : 'Districts'}</span>
              <span className="text-lg font-bold text-white">৬৪ টি</span>
            </button>
            <button
              onClick={() => onTabChange('locations')}
              className="text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/15 transition border border-white/10"
            >
              <span className="block text-emerald-300 text-[11px] font-medium">{language === 'bn' ? 'উপজেলা' : 'Upazilas'}</span>
              <span className="text-lg font-bold text-white">৪৯৫ টি</span>
            </button>
            <button
              onClick={() => onTabChange('locations')}
              className="text-left p-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 transition border border-emerald-400/30"
            >
              <span className="block text-emerald-200 text-[11px] font-bold">{language === 'bn' ? 'ইউনিয়ন পরিষদ' : 'Union Parishads'}</span>
              <span className="text-lg font-extrabold text-emerald-100">৪,৫৭১ টি</span>
            </button>
            <button
              onClick={() => onTabChange('statistics')}
              className="text-left p-2.5 rounded-xl bg-white/10 hover:bg-white/15 transition border border-white/10 col-span-2 sm:col-span-1"
            >
              <span className="block text-emerald-300 text-[11px] font-medium">{language === 'bn' ? 'মোট জনসংখ্যা (শুমারি)' : 'Population (Census)'}</span>
              <span className="text-lg font-bold text-white">১৬.৯৮ কোটি</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Open-Meteo Weather Bar */}
      <WeatherWidget language={language} />

      {/* One-Stop Government Hub Feature Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-950 text-white rounded-2xl p-6 shadow-md border border-emerald-700/60 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-semibold mb-2 border border-emerald-400/30">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>{language === 'bn' ? 'সরকারি সকল কার্যক্রম এক ঠিকানায়' : 'All Government Activities in One Place'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                {language === 'bn'
                  ? 'কোন সেবা কীভাবে ও কোথায় পাওয়া যাবে? কি কি কাগজপত্র লাগবে?'
                  : 'How & Where to Obtain Services? Required Documents Checklist'}
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 max-w-2xl leading-relaxed">
                {language === 'bn'
                  ? 'এনআইডি, ই-পাসপোর্ট, জন্ম নিবন্ধন, জমির খতিয়ান ও খাজনা, সর্বজনীন পেনশন, পুলিশ জিডি, ট্রেড লাইসেন্স ও আইনি সহায়তাসহ সকল সরকারি সেবার অফিসিয়াল নির্দেশিকা।'
                  : 'Complete procedures, designated physical offices, required document checklists, and direct online application links for all Bangladesh public services.'}
              </p>
            </div>

            <button
              onClick={() => onTabChange('services')}
              className="px-5 py-2.5 bg-white text-emerald-900 hover:bg-emerald-50 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg transition flex items-center justify-center gap-2 shrink-0"
            >
              <span>{language === 'bn' ? 'সকল কার্যক্রম ও নির্দেশিকা দেখুন' : 'Explore All Services'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4 Quick Navigation Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-emerald-700/50 text-xs">
            <div
              onClick={() => onTabChange('services')}
              className="p-3 bg-white/10 hover:bg-white/15 rounded-xl cursor-pointer transition border border-white/10 flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/30 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  {language === 'bn' ? 'কোথায় পাওয়া যাবে?' : 'Where to Obtain?'}
                </span>
                <span className="text-[11px] text-emerald-200/80">
                  {language === 'bn' ? 'ইউনিয়ন, উপজেলা ও জেলা' : 'Union, Upazila & District'}
                </span>
              </div>
            </div>

            <div
              onClick={() => onTabChange('services')}
              className="p-3 bg-white/10 hover:bg-white/15 rounded-xl cursor-pointer transition border border-white/10 flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/30 flex items-center justify-center shrink-0">
                <FileCheck2 className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  {language === 'bn' ? 'কাগজপত্রের চেকলিস্ট' : 'Required Docs'}
                </span>
                <span className="text-[11px] text-emerald-200/80">
                  {language === 'bn' ? 'ডিজিটাল চেকলিস্ট ও প্রিন্ট' : 'Interactive checklist'}
                </span>
              </div>
            </div>

            <div
              onClick={() => onTabChange('tickets')}
              className="p-3 bg-white/10 hover:bg-white/15 rounded-xl cursor-pointer transition border border-white/10 flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/30 flex items-center justify-center shrink-0">
                <Ticket className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  {language === 'bn' ? 'ভ্রমণ ও টিকিট হাব' : 'Travel & Tickets'}
                </span>
                <span className="text-[11px] text-emerald-200/80">
                  {language === 'bn' ? 'রেল, বিমান, বাস ও সিনেমা' : 'Rail, Air, Bus & Cinema'}
                </span>
              </div>
            </div>

            <div
              onClick={() => onTabChange('superhub')}
              className="p-3 bg-white/10 hover:bg-white/15 rounded-xl cursor-pointer transition border border-white/10 flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-500/30 flex items-center justify-center shrink-0">
                <Briefcase className="w-4 h-4 text-emerald-200" />
              </div>
              <div>
                <span className="font-bold text-white block">
                  {language === 'bn' ? 'সুপার প্ল্যাটফর্ম (১৫ মডিউল)' : 'Super Platform (15 Modules)'}
                </span>
                <span className="text-[11px] text-emerald-200/80">
                  {language === 'bn' ? 'ওয়ালেট, ট্র্যাকার, অভিযোগ ও টুলস' : 'Wallet, Tracker, Civic & Tools'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Citizen Platform (30 Tools) Interactive Promo Card */}
      <div
        onClick={() => onTabChange('dailyhub')}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-teal-900 via-emerald-800 to-slate-900 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-emerald-500/30"
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-400/10 rounded-full blur-2xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'নতুন সংযুক্ত: দৈনন্দিন কাজের ডিজিটাল প্ল্যাটফর্ম' : 'Newly Added: Daily Citizen Platform'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              {language === 'bn' ? 'ওয়ানবিডি দৈনন্দিন হাব — ৫৫টি সক্রিয় ডিজিটাল টুলস ও সিস্টেম' : 'ONEBD Daily Hub — 55 Production Tools & Systems'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'ই-নামজারি, ই-পাসপোর্ট, বিদ্যুৎ/পানি বিভ্রাট ম্যাপ, ফ্রিল্যান্সার আইডি, স্টাডি প্ল্যানার, দুর্যোগ সংকেত, সর্বজনীন পেনশন ও কৃষি কল সেন্টার।'
                : 'Land Mutation, e-Passport, Outages, Freelancer ID, Study Planner, Disaster Ready, Universal Pension & Krishi Call Center.'}
            </p>
          </div>
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-emerald-950 font-bold text-xs sm:text-sm shrink-0 shadow-md group-hover:bg-emerald-50 transition">
            <span>{language === 'bn' ? 'হাব খুলুন' : 'Open Hub'}</span>
            <ArrowRight className="w-4 h-4 text-emerald-700" />
          </button>
        </div>
      </div>

      {/* NEW MEGA CITIZEN HUB BANNER (100+ Features & 25 Sectors) */}
      <div
        onClick={() => onTabChange('megahub')}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950 via-cyan-950 to-slate-900 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-cyan-500/30"
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-cyan-400/10 rounded-full blur-2xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-400/30 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>{language === 'bn' ? 'জাতীয় মেগা নাগরিক হাব — নতুন সংযোজন' : 'National Mega Citizen Hub'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              {language === 'bn' ? 'শ্রমিক সেবা, বাজারদর, দুর্যোগ সতর্কতা, ব্যবসা হিসাব ও ১০০টি নতুন ফিচার' : 'Labor Welfare, Market Prices, Disaster Alert & 100 Innovative Features'}
            </h3>
            <p className="text-xs sm:text-sm text-cyan-100/80 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'পোশাকশিল্প নূন্যতম মজুরি ও ওভারটাইম, টিসিবি নিত্যপ্রয়োজনীয় বাজারদর, ভোক্তা অধিকার ১৬১২১, ঘূর্ণিঝড় মহাবিপদ সংকেত, নদীর বিপদসীমা এবং ১০০টি উদ্ভাবনী নাগরিক সেবার মাস্টার ক্যাটালগ।'
                : 'RMG wage & overtime calculator, live TCB commodity monitoring, 16121 consumer rights, cyclone danger signals, river gauges & 100 features master catalog.'}
            </p>
          </div>
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs sm:text-sm shrink-0 shadow-md transition">
            <span>{language === 'bn' ? 'মেগা হাব খুলুন' : 'Open Mega Hub'}</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </div>

      {/* Bangladesh National Encyclopedia (Verified Knowledge Vault) Card */}
      <div
        onClick={() => onTabChange('encyclopedia')}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-950 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-teal-500/30"
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-[#F42A41]/10 rounded-full blur-2xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{language === 'bn' ? 'বাংলাদেশের সবকিছু এক ঠিকানায়' : 'Everything of Bangladesh In One Place'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              {language === 'bn' ? 'ওয়ানবিডি জাতীয় বিশ্বকোষ ও উপাত্ত ভাণ্ডার (১০টি ক্ষেত্র)' : 'ONEBD National Encyclopedia & Data Vault'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'জাতীয় প্রতীক, ৭ বীরশ্রেষ্ঠ, সংবিধানের মূলনীতি, ৬৪ জেলার ডিসি অফিস ও জিআই পণ্য, মেগা প্রকল্প, নদ-নদী, সমুদ্র ও স্থল বন্দর এবং পাবলিক বিশ্ববিদ্যালয়।'
                : 'National symbols, 7 Bir Sreshtho heroes, Constitution, 64 districts DC offices, GI products, mega projects, rivers, ports & universities.'}
            </p>
          </div>
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-emerald-950 font-bold text-xs sm:text-sm shrink-0 shadow-md group-hover:bg-emerald-50 transition">
            <span>{language === 'bn' ? 'বিশ্বকোষ দেখুন' : 'Open Encyclopedia'}</span>
            <ArrowRight className="w-4 h-4 text-emerald-700" />
          </button>
        </div>
      </div>

      {/* Bangladesh Police OC Directory Banner */}
      <div
        onClick={() => {
          trackClick('police.direct_call', 'law_security', '/police');
          onTabChange('police');
        }}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-blue-500/30"
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[11px] font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
              <span>{language === 'bn' ? 'বাংলাদেশ পুলিশ জরুরি ডিরেক্টরি' : 'Official Police Directory'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              {language === 'bn' ? 'বাংলাদেশের সকল থানার ওসির সরকারি মোবাইল নম্বর (৫৩০+ থানা)' : 'Official Mobile Directory of All Police Station OCs'}
            </h3>
            <p className="text-xs sm:text-sm text-blue-200/80 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'ডিএমপি ঢাকা, সিএমপি চট্টগ্রাম, কেএমপি খুলনা, আরএমপিসহ দেশের ৬৪ জেলার সকল থানার ওসির সরকারি মোবাইল নম্বর। সরাসরি অনুসন্ধান, কল ও নম্বর কপি করার সুবিধা।'
                : 'Direct official mobile numbers of OCs across DMP, CMP, KMP, RMP, and all 64 districts with one-click direct calling and search.'}
            </p>
          </div>
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs sm:text-sm shrink-0 shadow-md group-hover:bg-blue-500 transition">
            <span>{language === 'bn' ? 'পুলিশ ডিরেক্টরি খুলুন' : 'Open Police Directory'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bangladesh Elected Representatives (MP & Local Gov) Directory Banner */}
      <div
        onClick={() => {
          trackClick('representatives.lookup_mp', 'representatives', '/representatives');
          onTabChange('representatives');
        }}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-900 to-slate-900 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-emerald-500/30"
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[11px] font-bold">
              <Users className="w-3.5 h-3.5 text-emerald-400" />
              <span>{language === 'bn' ? 'জাতীয় সংসদ ও স্থানীয় সরকার জনপ্রতিনিধি' : 'Elected Public Representatives'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              {language === 'bn' ? 'সংসদ সদস্য (MP) ও মেয়র-চেয়ারম্যানদের মোবাইল ও যোগাযোগ ডিরেক্টরি' : 'Members of Parliament (MP), Mayors & Upazila Chairmen Contacts'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/80 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'জাতীয় সংসদের ৩০০ আসনের সংসদ সদস্য (এমপি), সিটি কর্পোরেশন মেয়র এবং উপজেলা চেয়ারম্যানদের মোবাইল নম্বর, ইমেইল, নির্বাচনী আসন ও কার্যালয়ের ঠিকানা।'
                : 'Direct official mobile numbers, email addresses, constituency details, and office addresses of MPs, City Mayors, and Upazila Chairmen.'}
            </p>
          </div>
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs sm:text-sm shrink-0 shadow-md group-hover:bg-emerald-500 transition">
            <span>{language === 'bn' ? 'জনপ্রতিনিধি তালিকা' : 'Open Representatives'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Citizen Grievance & Civic Issue Reporting Banner */}
      <div
        onClick={() => onTabChange('civic')}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-rose-950 via-slate-900 to-amber-950 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-rose-500/30"
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-rose-500/10 rounded-full blur-2xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-400/30 text-[11px] font-bold">
              <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
              <span>{language === 'bn' ? 'নাগরিক সমস্যার অভিযোগ ও সমাধান পোর্টাল' : 'Civic Issue Resolution & Grievance Portal'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              {language === 'bn' ? 'নাগরিক সমস্যার অভিযোগ ফরম (ক্ষতিগ্রস্ত সড়ক, বাতি, ড্রেনেজ ও বর্জ্য)' : 'Citizen Grievance Report Form (Damaged Roads, Lighting, Drainage)'}
            </h3>
            <p className="text-xs sm:text-sm text-rose-200/80 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'আপনার এলাকার যেকোনো সমস্যা—উদা: প্রধান সড়কে বড় গর্ত ও জলাবদ্ধতা বা অকেজো সড়কবাতি সম্পর্কে সরাসরি অভিযোগ দাখিল করুন এবং ট্র্যাক টোকেন দিয়ে সমাধান অগ্রগতি মনিটর করুন।'
                : 'Report public infrastructure issues directly with location landmark, severity level, description and track resolution tokens in real-time.'}
            </p>
          </div>
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs sm:text-sm shrink-0 shadow-md group-hover:bg-rose-500 transition">
            <span>{language === 'bn' ? 'অভিযোগ ফরম খুলুন' : 'Open Complaint Form'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* NEW CITIZEN POWER TOOLS: 3 Prominent Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Emergency & SOS */}
        <div
          onClick={() => {
            trackClick('emergency.call_999', 'emergency', '/emergency');
            onTabChange('emergency');
          }}
          className="p-5 rounded-2xl bg-gradient-to-br from-red-950 via-rose-900 to-slate-900 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-red-500/30 flex flex-col justify-between"
        >
          <div className="absolute right-0 top-0 w-36 h-36 bg-red-500/10 rounded-full blur-xl group-hover:scale-125 transition duration-500" />
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-red-600/40 border border-red-400/40 flex items-center justify-center text-red-200">
                <ShieldAlert className="w-5 h-5 text-red-300" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-500/20 text-red-200 border border-red-400/30">
                {language === 'bn' ? '২৪/৭ চালু' : '24/7 Live'}
              </span>
            </div>
            <h3 className="text-base font-extrabold tracking-tight">
              {language === 'bn' ? 'জরুরি সেবা, হটলাইন ও এসওএস' : 'Emergency Hotlines & SOS'}
            </h3>
            <p className="text-xs text-red-100/80 leading-relaxed">
              {language === 'bn'
                ? '৯৯৯ সহ ১৬টি জাতীয় হটলাইনে ফ্রি কল, লাইভ জিপিএস লোকেশনসহ জরুরি এসএমএস ও ব্লাড ব্যাংক।'
                : 'One-touch call/SMS to 999 & 16 hotlines, live GPS SOS broadcaster & blood network.'}
            </p>
          </div>
          <div className="relative z-10 pt-4 flex items-center text-xs font-bold text-red-200 group-hover:text-white transition">
            <span>{language === 'bn' ? 'জরুরি উইং খুলুন' : 'Open Emergency Hub'}</span>
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 2: Fee & Stamp Duty Calculators */}
        <div
          onClick={() => {
            trackClick('calculators.passport_fees', 'calculators', '/calculators');
            onTabChange('calculators');
          }}
          className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950 via-teal-900 to-slate-900 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-emerald-500/30 flex flex-col justify-between"
        >
          <div className="absolute right-0 top-0 w-36 h-36 bg-emerald-500/10 rounded-full blur-xl group-hover:scale-125 transition duration-500" />
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-emerald-600/40 border border-emerald-400/40 flex items-center justify-center text-emerald-200">
                <Calculator className="w-5 h-5 text-emerald-300" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                {language === 'bn' ? 'সরকারি হিসাব' : 'Statutory'}
              </span>
            </div>
            <h3 className="text-base font-extrabold tracking-tight">
              {language === 'bn' ? 'ফি ও স্ট্যাম্প শুল্ক ক্যালকুলেটর' : 'Fee & Stamp Duty Calculators'}
            </h3>
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              {language === 'bn'
                ? 'জমি রেজিস্ট্রেশন ও স্ট্যাম্প শুল্ক, ই-পাসপোর্ট সরকারি ফি, বিআরটিএ ও ট্রেড লাইসেন্স খরচ।'
                : 'Land registry stamp duty, e-passport tiers, BRTA driving smart card & trade license.'}
            </p>
          </div>
          <div className="relative z-10 pt-4 flex items-center text-xs font-bold text-emerald-200 group-hover:text-white transition">
            <span>{language === 'bn' ? 'ক্যালকুলেটর ব্যবহার করুন' : 'Open Calculators'}</span>
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
          </div>
        </div>

        {/* Card 3: GD & Application Drafts */}
        <div
          onClick={() => {
            trackClick('drafts.gd_lost_item', 'drafts', '/drafts');
            onTabChange('drafts');
          }}
          className="p-5 rounded-2xl bg-gradient-to-br from-blue-950 via-indigo-900 to-slate-900 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-blue-500/30 flex flex-col justify-between"
        >
          <div className="absolute right-0 top-0 w-36 h-36 bg-blue-500/10 rounded-full blur-xl group-hover:scale-125 transition duration-500" />
          <div className="relative z-10 space-y-2">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-blue-600/40 border border-blue-400/40 flex items-center justify-center text-blue-200">
                <FileText className="w-5 h-5 text-blue-300" />
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-200 border border-blue-400/30">
                {language === 'bn' ? 'প্রিন্টযোগ্য ড্রাফট' : 'Print Ready'}
              </span>
            </div>
            <h3 className="text-base font-extrabold tracking-tight">
              {language === 'bn' ? 'নাগরিক দরখাস্ত ও জিডি ড্রাফটার' : 'GD & Application Draft Generator'}
            </h3>
            <p className="text-xs text-blue-100/80 leading-relaxed">
              {language === 'bn'
                ? 'মোবাইল, এনআইডি ও পাসপোর্ট হারানোর থানায় জিডি ড্রাফট, নাগরিক ও ওয়ারিশান সনদ আবেদন।'
                : 'Police GD for lost mobile/NID/passport, citizen character & succession certificates.'}
            </p>
          </div>
          <div className="relative z-10 pt-4 flex items-center text-xs font-bold text-blue-200 group-hover:text-white transition">
            <span>{language === 'bn' ? 'দরখাস্ত ড্রাফট তৈরি করুন' : 'Create Application Draft'}</span>
            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition" />
          </div>
        </div>
      </div>

      {/* Citizen Feedback & Category Suggestion Banner */}
      <div
        onClick={() => {
          trackClick('feedback.report_missing', 'feedback', '/feedback');
          onTabChange('feedback');
        }}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-teal-950 via-slate-900 to-emerald-950 text-white shadow-lg cursor-pointer hover:shadow-xl transition relative overflow-hidden group border border-teal-500/30"
      >
        <div className="absolute right-0 top-0 w-64 h-64 bg-teal-500/10 rounded-full blur-2xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-400/30 text-[11px] font-bold">
              <MessageSquare className="w-3.5 h-3.5 text-teal-400" />
              <span>{language === 'bn' ? 'নাগরিক মতামত ও সংযোজন প্ল্যাটফর্ম' : 'Citizen Feedback & Contribution Hub'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              {language === 'bn' ? 'অনুপস্থিত তথ্য রিপোর্ট করুন অথবা নতুন সেবা ক্যাটাগরি প্রস্তাব করুন' : 'Report Missing Information or Suggest New Service Categories'}
            </h3>
            <p className="text-xs sm:text-sm text-teal-200/80 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'কোনো থানার ওসি নম্বর, হাসপাতালের জরুরি যোগাযোগ বাদ পড়ে থাকলে বা নতুন কোনো নাগরিক সেবা বিভাগ যোগ করার প্রয়োজন হলে রিপোর্ট জমা দিন।'
                : 'Submit reports on missing directory contacts or propose new service categories for community review and verified publication.'}
            </p>
          </div>
          <button className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-600 text-white font-bold text-xs sm:text-sm shrink-0 shadow-md group-hover:bg-teal-500 transition">
            <span>{language === 'bn' ? 'মতামত বা রিপোর্ট দিন' : 'Submit Feedback'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Interactive Cascading Location Selector & Instant Civic Connect Widget */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <Compass className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'bn' ? 'প্রশাসনিক হায়ারার্কি ও এলাকাভিত্তিক অনুসন্ধান' : 'Administrative Hierarchy'}</span>
            </div>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
              {language === 'bn' ? 'ক্যাসকেডিং লোকেশন সিলেক্টর (ধাপ অনুসারে নির্বাচন)' : 'Cascading Location Selector (Step-by-Step)'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'bn'
                ? 'বিভাগ, জেলা, উপজেলা এবং ইউনিয়ন/ওয়ার্ড নির্বাচন করে সরাসরি স্থানীয় ওসির নম্বর ও নাগরিক সেবা সংযোগ পান।'
                : 'Select division, district, sub-district, and union/ward to instantly connect with local police and civic reporting.'}
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-center">
            <button
              onClick={() => {
                setHomeDivId('');
                setHomeDistId('');
                setHomeSubId('');
                setHomeLeafId('');
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1 transition"
            >
              <RefreshCw className="w-3 h-3 text-slate-500" />
              <span>{language === 'bn' ? 'রিসেট' : 'Reset'}</span>
            </button>
            <button
              onClick={() => onTabChange('locations')}
              className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-xs font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1 transition"
            >
              <span>{language === 'bn' ? 'সম্পূর্ণ ডাটাবেজ' : 'Full DB'}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* 4 Cascading Dropdowns Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {/* 1. Division Dropdown */}
          <div>
            <label htmlFor={homeDivSelectId} className="block text-slate-500 font-semibold mb-1">
              {language === 'bn' ? '১. বিভাগ (Division)' : '1. Division'}
            </label>
            <select
              id={homeDivSelectId}
              value={homeDivId}
              onChange={(e) => {
                setHomeDivId(e.target.value);
                setHomeDistId('');
                setHomeSubId('');
                setHomeLeafId('');
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="">{language === 'bn' ? '-- বিভাগ নির্বাচন করুন --' : '-- Select Division --'}</option>
              {homeDivisions.map((d) => (
                <option key={d.id} value={d.id}>
                  {language === 'bn' ? d.nameBn : d.nameEn} ({d.bbsGeocode})
                </option>
              ))}
            </select>
          </div>

          {/* 2. District Dropdown */}
          <div>
            <label htmlFor={homeDistSelectId} className="block text-slate-500 font-semibold mb-1">
              {language === 'bn' ? '২. জেলা (District)' : '2. District'}
            </label>
            <select
              id={homeDistSelectId}
              value={homeDistId}
              disabled={!homeDivId}
              onChange={(e) => {
                setHomeDistId(e.target.value);
                setHomeSubId('');
                setHomeLeafId('');
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:opacity-50"
            >
              <option value="">{language === 'bn' ? '-- জেলা নির্বাচন করুন --' : '-- Select District --'}</option>
              {homeDistricts.map((dist) => (
                <option key={dist.id} value={dist.id}>
                  {language === 'bn' ? dist.nameBn : dist.nameEn} {language === 'bn' ? 'জেলা' : ''} ({dist.bbsGeocode})
                </option>
              ))}
            </select>
          </div>

          {/* 3. Upazila / Pourashava / City Corp Dropdown */}
          <div>
            <label htmlFor={homeSubSelectId} className="block text-slate-500 font-semibold mb-1">
              {language === 'bn' ? '৩. উপজেলা / পৌরসভা / সিটি কর্পোরেশন' : '3. Upazila / City / Pourashava'}
            </label>
            <select
              id={homeSubSelectId}
              value={homeSubId}
              disabled={!homeDistId}
              onChange={(e) => {
                setHomeSubId(e.target.value);
                setHomeLeafId('');
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:opacity-50"
            >
              <option value="">{language === 'bn' ? '-- উপজেলা/পৌরসভা নির্বাচন করুন --' : '-- Select Local Unit --'}</option>
              {homeSubDistricts.map((sub) => (
                <option key={sub.id} value={sub.id}>
                  {language === 'bn' ? sub.nameBn : sub.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* 4. Union Parishad / Thana / Ward Dropdown */}
          <div>
            <label htmlFor={homeLeafSelectId} className="block text-slate-500 font-semibold mb-1">
              {language === 'bn' ? '৪. ইউনিয়ন পরিষদ / থানা / ওয়ার্ড' : '4. Union Parishad / Thana / Ward'}
            </label>
            <select
              id={homeLeafSelectId}
              value={homeLeafId}
              disabled={!homeSubId}
              onChange={(e) => setHomeLeafId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:opacity-50"
            >
              <option value="">{language === 'bn' ? '-- ইউনিয়ন/ওয়ার্ড নির্বাচন করুন --' : '-- Select Union/Ward --'}</option>
              {homeLeaves.map((leaf) => (
                <option key={leaf.id} value={leaf.id}>
                  {language === 'bn' ? leaf.nameBn : leaf.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Live Breadcrumb Trail */}
        <div className="pt-2 flex items-center gap-1.5 flex-wrap text-xs">
          <span className="text-slate-400 font-bold">{language === 'bn' ? 'হায়ারার্কি পথ:' : 'Trail:'}</span>
          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300">
            {language === 'bn' ? 'বাংলাদেশ' : 'Bangladesh'}
          </span>
          {homeBreadcrumbs.map((crumb) => (
            <React.Fragment key={crumb.id}>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-bold">
                {language === 'bn' ? crumb.nameBn : crumb.nameEn}
              </span>
            </React.Fragment>
          ))}
        </div>

        {/* Selected Location Action Hub: Police + Civic Grievance */}
        {homeFocusLoc && (
          <div className="p-4 rounded-xl bg-gradient-to-r from-slate-50 to-blue-50/40 dark:from-slate-800/60 dark:to-blue-950/30 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                  {language === 'bn' ? homeFocusLoc.nameBn : homeFocusLoc.nameEn}
                </span>
                <span className="text-[11px] text-slate-500 font-mono">
                  BBS Code: {homeFocusLoc.bbsGeocode}
                </span>
                {homeFocusLoc.headquartersBn && (
                  <span className="text-[11px] text-slate-500">
                    · সদর: {homeFocusLoc.headquartersBn}
                  </span>
                )}
              </div>

              {homeMatchedPolice ? (
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300 flex-wrap">
                  <span className="font-bold text-blue-700 dark:text-blue-400 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                    <span>{language === 'bn' ? 'সংশ্লিষ্ট পুলিশ থানা:' : 'Police Station:'} {language === 'bn' ? homeMatchedPolice.stationBn : homeMatchedPolice.stationEn}</span>
                  </span>
                  <span>·</span>
                  <span className="font-semibold">{homeMatchedPolice.designationBn}:</span>
                  <a
                    href={`tel:${homeMatchedPolice.phone}`}
                    className="inline-flex items-center gap-1 font-mono font-bold text-blue-700 dark:text-blue-400 underline hover:text-blue-800"
                    title={language === 'bn' ? 'সরাসরি কল করুন' : 'Direct Call'}
                  >
                    <Phone className="w-3 h-3 text-blue-600" />
                    <span>{homeMatchedPolice.phone}</span>
                  </a>

                  {/* Copy Button */}
                  <button
                    onClick={() => handleCopyHomePhone(homeMatchedPolice.phone)}
                    title={language === 'bn' ? 'নম্বর কপি করুন' : 'Copy Number'}
                    className="p-1 rounded bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 text-slate-700 dark:text-slate-300 transition"
                  >
                    {homeCopiedPhone === homeMatchedPolice.phone ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </div>
              ) : (
                <div className="text-[11px] text-slate-500">
                  {language === 'bn' ? 'জরুরি প্রয়োজনে জাতীয় হেল্পলাইন ৯৯৯ এ কল করুন।' : 'Dial 999 for national emergency assistance.'}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0 flex-wrap">
              {homeMatchedPolice && (
                <a
                  href={`tel:${homeMatchedPolice.phone}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition active:scale-95"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'ওসিকে কল করুন' : 'Call OC'}</span>
                </a>
              )}

              <button
                onClick={() => {
                  const subObj = locationService.getById(homeSubId);
                  const distObj = locationService.getById(homeDistId);
                  if (onSelectCivic) {
                    onSelectCivic({
                      districtBn: distObj?.nameBn || homeFocusLoc.nameBn,
                      upazilaBn: subObj?.nameBn,
                      landmarkBn: homeFocusLoc.nameBn,
                    });
                  } else {
                    onTabChange('civic');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'এই এলাকায় অভিযোগ দাখিল করুন' : 'File Complaint Here'}</span>
              </button>

              <button
                onClick={() => {
                  if (homeMatchedPolice && onSelectPolice) {
                    onSelectPolice(homeMatchedPolice.stationBn);
                  } else {
                    onTabChange('police');
                  }
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold border border-slate-200 dark:border-slate-700 transition"
              >
                <span>{language === 'bn' ? 'সকল থানা ও ওসির নম্বর' : 'All OCs'}</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Top Citizen Services Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <span>{language === 'bn' ? 'প্রয়োজনীয় সেবা গাইড' : 'Essential Services'}</span>
              <span>·</span>
              <span>{language === 'bn' ? 'সরকারি নির্দেশিকা' : 'Official Guidelines'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {language === 'bn' ? 'সর্বাধিক প্রয়োজনীয় নাগরিক সেবাসমূহ' : 'Most Requested Citizen Services'}
            </h2>
          </div>

          <button
            onClick={() => onTabChange('services')}
            className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>{language === 'bn' ? 'সকল সেবা দেখুন' : 'View All'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {topServices.map((svc) => (
            <div
              key={svc.id}
              onClick={() => {
                onTabChange('services');
                onSelectService(svc);
              }}
              className="p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-500/50 dark:hover:border-emerald-500/50 transition cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] text-emerald-700 dark:text-emerald-400 font-medium">
                  <span className="line-clamp-1">{language === 'bn' ? svc.agencyBn : svc.agencyEn}</span>
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                </div>

                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                  {language === 'bn' ? svc.nameBn : svc.nameEn}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                  {language === 'bn' ? svc.descriptionBn : svc.descriptionEn}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className="text-[11px] text-slate-500">
                  {svc.officialTimelineBn}
                </span>
                <span className="font-semibold text-emerald-600 text-xs flex items-center gap-1">
                  <span>{language === 'bn' ? 'বিস্তারিত' : 'Details'}</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Key National Statistics (BBS) */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block">
              {language === 'bn' ? 'বিবিএস সরকারি উপাত্ত' : 'BBS Official Metrics'}
            </span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              {language === 'bn' ? 'বাংলাদেশ জাতীয় পরিসংখ্যান এক নজরে' : 'Key National Indicators at a Glance'}
            </h3>
          </div>

          <button
            onClick={() => onTabChange('statistics')}
            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1"
          >
            <span>{language === 'bn' ? 'সম্পূর্ণ উপাত্ত' : 'Full Dataset'}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {keyStats.map((st) => (
            <div
              key={st.id}
              className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800"
            >
              <span className="text-[11px] text-slate-500 block truncate">
                {language === 'bn' ? st.indicatorBn : st.indicatorEn}
              </span>
              <div className="mt-2 text-2xl font-black text-[#006A4E] dark:text-emerald-400 tracking-tight">
                {st.value}
              </div>
              <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400 mt-1 block">
                {language === 'bn' ? st.unitBn : st.unitEn}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Two Column Section: Notices + Administrative Gateway */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latest Public Circulars */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'সর্বশেষ সরকারি প্রজ্ঞাপন ও নোটিশ' : 'Latest Public Circulars'}</span>
              </h3>
              <button
                onClick={() => onTabChange('notices')}
                className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
              >
                {language === 'bn' ? 'সকল নোটিশ' : 'View All'}
              </button>
            </div>

            <div className="space-y-3">
              {topNotices.map((n) => (
                <div
                  key={n.id}
                  className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100 dark:border-slate-800 text-xs"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                    <span className="font-medium text-emerald-700 dark:text-emerald-400">{n.publisherBn}</span>
                    <span>{n.publishDate}</span>
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                    {language === 'bn' ? n.titleBn : n.titleEn}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{n.summaryBn}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Administrative Divisions Fast Navigation */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
              <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? '৮ বিভাগীয় প্রশাসনিক অঞ্চল' : 'Divisional Administrative Regions'}</span>
              </h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onTabChange('locations')}
                  className="text-xs text-emerald-700 dark:text-emerald-400 font-bold hover:underline"
                >
                  {language === 'bn' ? 'লোকেশন ডাটাবেজ' : 'Location DB'}
                </button>
                <span className="text-slate-300">·</span>
                <button
                  onClick={() => onTabChange('administration')}
                  className="text-xs text-slate-500 hover:text-emerald-600 font-semibold hover:underline"
                >
                  {language === 'bn' ? 'ম্যাপ' : 'Map'}
                </button>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4">
              {language === 'bn'
                ? 'যেকোনো বিভাগে ক্লিক করে তার জেলা, উপজেলা, জনসংখ্যা ও ডিজিটাল ম্যাপ পর্যবেক্ষণ করুন।'
                : 'Click any division to inspect constituent districts, land area, and Leaflet map pinpoints.'}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {DIVISIONS.map((div) => (
                <button
                  key={div.id}
                  onClick={() => {
                    onSelectDivision(div.id);
                    onTabChange('administration');
                  }}
                  className="p-3 text-center bg-slate-50 dark:bg-slate-800/40 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 border border-slate-200 dark:border-slate-800 rounded-xl transition group"
                >
                  <div className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400">
                    {language === 'bn' ? div.nameBn : div.nameEn}
                  </div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    {div.districtsCount} {language === 'bn' ? 'জেলা' : 'Districts'}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
