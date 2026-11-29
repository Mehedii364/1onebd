import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bell,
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
  ShoppingBag,
  Train,
  Flame,
  Zap,
  Newspaper,
  Landmark,
  Vote,
} from 'lucide-react';
import {
  BBS_STATISTICS,
  CITIZEN_SERVICES,
  DISTRICTS,
  DIVISIONS,
  PUBLIC_NOTICES,
} from '../data/bangladeshData';
import { locationService } from '../services/administrativeLocationService';
import { POLICE_STATION_CONTACTS, PoliceStationContact } from '../data/policeDirectoryData';
import { PUBLIC_ICU_DIRECTORY } from '../data/newUtilityData';
import { DistrictCitizenSupportWidget } from './DistrictCitizenSupportWidget';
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
  onOpenNotifications?: () => void;
  localAlertsCount?: number;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({
  language,
  onTabChange,
  onOpenSearch,
  onSelectService,
  onSelectDivision,
  onSelectPolice,
  onSelectCivic,
  onOpenNotifications,
  localAlertsCount,
}) => {
  const topServices = CITIZEN_SERVICES.filter((s) => s.isPopular).slice(0, 6);
  const topNotices = PUBLIC_NOTICES.slice(0, 3);
  const keyStats = BBS_STATISTICS.slice(0, 4);

  // Cascading Location Selector State for Home Overview
  const [homeDivId, setHomeDivId] = useState<string>('div-30'); // Default: Dhaka
  const [homeDistId, setHomeDistId] = useState<string>('dist-3033'); // Default: Gazipur
  const [homeSubId, setHomeSubId] = useState<string>('upz-3033-01'); // Default: Gazipur Sadar (Joydebpur)
  const [homeLeafId, setHomeLeafId] = useState<string>('');
  const [homeCopiedPhone, setHomeCopiedPhone] = useState<string | null>(null);

  // Sync home selected district/upazila with global Notification Center location
  useEffect(() => {
    const distObj = locationService.getById(homeDistId);
    const subObj = locationService.getById(homeSubId);
    if (!distObj) return;
    const matched = DISTRICTS.find(
      (d) =>
        d.nameBn.trim() === distObj.nameBn.trim() ||
        d.nameEn.toLowerCase().trim() === distObj.nameEn.toLowerCase().trim()
    );
    if (!matched) return;
    const payload = {
      divisionId: matched.divisionId,
      districtId: matched.id,
      upazilaName: subObj ? subObj.nameBn : '',
    };
    try {
      localStorage.setItem('onebd_user_location_v1', JSON.stringify(payload));
      window.dispatchEvent(new CustomEvent('onebd-location-updated', { detail: payload }));
    } catch {}
  }, [homeDistId, homeSubId]);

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

  // Derived Local Resources for Location-Based Quick Actions
  const homeMatchedHospital = useMemo(() => {
    const distObj = locationService.getById(homeDistId);
    const divObj = locationService.getById(homeDivId);
    const distName = distObj?.nameBn || '';

    if (distName.includes('গাজীপুর')) {
      return {
        nameBn: 'শহীদ তাজউদ্দীন আহমদ মেডিকেল কলেজ ও হাসপাতাল (গাজীপুর)',
        nameEn: 'Shaheed Tajuddin Ahmad Medical College Hospital',
        phone: '0249261011',
        altPhone: '01730002234',
        typeBn: '২৪/৭ জরুরি বিভাগ, আইসিইউ ও লিকুইড অক্সিজেন সুবিধা',
        typeEn: '24/7 Emergency, ICU & Liquid O2 Facilities',
        locationBn: 'রাজবাড়ি রোড, জয়দেবপুর, গাজীপুর',
        locationEn: 'Rajbari Road, Joydebpur, Gazipur',
      };
    }

    if (distName.includes('রংপুর')) {
      return {
        nameBn: 'রংপুর মেডিকেল কলেজ হাসপাতাল (RpMCH)',
        nameEn: 'Rangpur Medical College and Hospital',
        phone: '0521-62234',
        altPhone: '01712284910',
        typeBn: '১০০০ শয্যা বিশিষ্ট প্রধান টারশিয়ারি হাসপাতাল, ২০ শয্যা আইসিইউ ও সিসিইউ',
        typeEn: '1000-bed Tertiary Hospital with 20-bed Central ICU/CCU & Burn Unit',
        locationBn: 'মেডিকেল পূর্ব গেট, ধাপ, রংপুর সদর',
        locationEn: 'Dhap, Medical East Gate, Rangpur Sadar',
      };
    }

    const icuMatch = PUBLIC_ICU_DIRECTORY.find(
      (h) =>
        (distName && h.districtBn.includes(distName)) ||
        (divObj && h.divisionBn.includes(divObj.nameBn))
    );

    if (icuMatch) {
      return {
        nameBn: icuMatch.hospitalNameBn,
        nameEn: icuMatch.hospitalNameEn,
        phone: icuMatch.icuHotline,
        altPhone: icuMatch.directorateHotline,
        typeBn: `আইসিইউ শয্যা: ${icuMatch.icuBedCapacity}টি, সিসিইউ: ${icuMatch.ccuBedCapacity}টি`,
        typeEn: `ICU Beds: ${icuMatch.icuBedCapacity}, CCU: ${icuMatch.ccuBedCapacity}`,
        locationBn: `${icuMatch.districtBn} জেলা সদর হাসপাতাল চত্বর`,
        locationEn: `${icuMatch.districtEn} District Hospital Compound`,
      };
    }

    return {
      nameBn: `${distName || 'জেলা'} সদর হাসপাতাল ও জরুরি স্বাস্থ্য ডেক্স`,
      nameEn: `${distObj?.nameEn || 'District'} Sadar Hospital`,
      phone: '16263',
      altPhone: '999',
      typeBn: 'জাতীয় জরুরি স্বাস্থ্য হেল্পলাইন ও অ্যাম্বুলেন্স সাপোর্ট (২৪/৭)',
      typeEn: 'National Health Helpline & Ambulance (24/7)',
      locationBn: 'জরুরি স্বাস্থ্য হেল্পলাইন: ১৬২৬৩ বা ৯৯৯',
      locationEn: 'Emergency Hotline: 16263 or 999',
    };
  }, [homeDistId, homeDivId]);

  const homeMatchedFire = useMemo(() => {
    const subObj = locationService.getById(homeSubId);
    const distObj = locationService.getById(homeDistId);
    const subName = subObj?.nameBn || '';
    const distName = distObj?.nameBn || '';

    if (distName.includes('গাজীপুর') || subName.includes('গাজীপুর') || subName.includes('জয়দেবপুর')) {
      return {
        nameBn: 'জয়দেবপুর ফায়ার সার্ভিস ও সিভিল ডিফেন্স স্টেশন',
        nameEn: 'Joydebpur Fire Service & Civil Defense Station',
        phone: '01730002234',
        altPhone: '0249261999',
        locationBn: 'বাজার রোড, জয়দেবপুর, গাজীপুর',
        locationEn: 'Bazar Road, Joydebpur, Gazipur',
      };
    }
    if (distName.includes('রংপুর') || subName.includes('রংপুর')) {
      return {
        nameBn: 'রংপুর ফায়ার সার্ভিস ও সিভিল ডিফেন্স স্টেশন (বিভাগীয় সদর)',
        nameEn: 'Rangpur Fire Service & Civil Defense Station',
        phone: '0521-62150',
        altPhone: '01730002488',
        locationBn: 'স্টেশন রোড, কাচারি বাজার সংলগ্ন, রংপুর সদর',
        locationEn: 'Station Road, near Katchari Bazar, Rangpur Sadar',
      };
    }
    if (distName.includes('ঢাকা')) {
      return {
        nameBn: 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স কেন্দ্রীয় নিয়ন্ত্রণ কক্ষ (ঢাকা)',
        nameEn: 'Fire Service Central Control Room (Dhaka)',
        phone: '02223355555',
        altPhone: '01730336699',
        locationBn: 'কাজী আলাউদ্দিন রোড, ফুলবাড়িয়া, ঢাকা',
        locationEn: 'Fulbaria, Dhaka',
      };
    }
    return {
      nameBn: `${subName || distName || 'নিকটস্থ'} ফায়ার সার্ভিস ও উদ্ধার স্টেশন`,
      nameEn: `${subObj?.nameEn || distObj?.nameEn || 'Local'} Fire Station`,
      phone: '102',
      altPhone: '999',
      locationBn: 'জরুরি ফায়ার হটলাইন: ১০২ বা ৯৯৯ (টোল-ফ্রি)',
      locationEn: 'Emergency Fire Line: 102 or 999',
    };
  }, [homeSubId, homeDistId]);

  const homeMatchedRailway = useMemo(() => {
    const distObj = locationService.getById(homeDistId);
    const distName = distObj?.nameBn || '';

    if (distName.includes('গাজীপুর')) {
      return {
        nameBn: 'জয়দেবপুর জংশন রেলওয়ে স্টেশন (GZP)',
        nameEn: 'Joydebpur Junction Railway Station (GZP)',
        trainCountBn: '২২+ আন্তঃনগর ট্রেন যাত্রাবিরতি করে',
        trainCountEn: '22+ Intercity Trains stop here',
        popularRoutesBn: 'ঢাকা, রাজশাহী, রংপুর, সিলেট ও ময়মনসিংহ রুট',
        popularRoutesEn: 'Dhaka, Rajshahi, Rangpur, Sylhet & Mymensingh routes',
      };
    }
    if (distName.includes('রংপুর')) {
      return {
        nameBn: 'রংপুর রেলওয়ে জংশন স্টেশন (RNP)',
        nameEn: 'Rangpur Railway Junction Station (RNP)',
        trainCountBn: 'রংপুর এক্সপ্রেস (৭৭১/৭৭২), কুড়িগ্রাম এক্সপ্রেস যাত্রাবিরতি',
        trainCountEn: 'Rangpur Express & Kurigram Express Terminal',
        popularRoutesBn: 'ঢাকা (কমলাপুর), সান্তাহার, দিনাজপুর ও কুড়িগ্রাম রুট',
        popularRoutesEn: 'Dhaka (Kamalapur), Santahar, Dinajpur & Kurigram routes',
      };
    }
    if (
      distName.includes('দিনাজপুর') ||
      distName.includes('পঞ্চগড়') ||
      distName.includes('কুড়িগ্রাম') ||
      distName.includes('নীলফামারী') ||
      distName.includes('লালমনিরহাট') ||
      distName.includes('গাইবান্ধা') ||
      distName.includes('ঠাকুরগাঁও')
    ) {
      return {
        nameBn: `${distName} রেলওয়ে স্টেশন (রংপুর বিভাগীয় রুট)`,
        nameEn: `${distObj?.nameEn || 'Regional'} Railway Station (Rangpur Div)`,
        trainCountBn: 'একতা, দ্রুতযান ও দোলনচাঁপা এক্সপ্রেস সার্ভিস',
        trainCountEn: 'Ekota, Drutojan & Dolonchapa Express Services',
        popularRoutesBn: 'ঢাকা-পঞ্চগড়, সান্তাহার-রংপুর ও বুড়িমারী-লালমনিরহাট লিংক',
        popularRoutesEn: 'Dhaka-Panchagarh, Santahar-Rangpur & Burimari lines',
      };
    }
    if (distName.includes('ঢাকা')) {
      return {
        nameBn: 'ঢাকা (কমলাপুর / বিমানবন্দর) রেলওয়ে স্টেশন',
        nameEn: 'Dhaka (Kamalapur / Airport) Railway Station',
        trainCountBn: 'সকল আন্তঃনগর ট্রেনের প্রধান টার্মিনাল',
        trainCountEn: 'Central Rail Terminal for all routes',
        popularRoutesBn: 'চট্টগ্রাম, সিলেট, রাজশাহী, খুলনা ও রংপুর লিংক',
        popularRoutesEn: 'Chattogram, Sylhet, Rajshahi & Khulna links',
      };
    }
    if (distName.includes('চট্টগ্রাম')) {
      return {
        nameBn: 'চট্টগ্রাম রেলওয়ে স্টেশন (বটতলী)',
        nameEn: 'Chattogram Railway Station (Battali)',
        trainCountBn: 'সুবর্ণ ও সোনার বাংলা এক্সপ্রেস টার্মিনাল',
        trainCountEn: 'Subarna & Sonar Bangla Express Terminal',
        popularRoutesBn: 'ঢাকা, সিলেট ও ময়মনসিংহ রুট',
        popularRoutesEn: 'Dhaka, Sylhet & Mymensingh routes',
      };
    }
    return {
      nameBn: `${distName || 'নিকটস্থ'} রেলওয়ে জংশন / স্টেশন`,
      nameEn: `${distObj?.nameEn || 'Nearest'} Railway Station`,
      trainCountBn: 'বাংলাদেশ রেলওয়ের সময়সূচি ও সিট ভাড়া',
      trainCountEn: 'Bangladesh Railway schedule & seat fares',
      popularRoutesBn: 'আন্তঃনগর ট্রেনের টিকিট ও বিরতি তালিকা',
      popularRoutesEn: 'Intercity route stoppages & tickets',
    };
  }, [homeDistId]);

  const homeMatchedACLand = useMemo(() => {
    const subObj = locationService.getById(homeSubId);
    const distObj = locationService.getById(homeDistId);
    const subName = subObj?.nameBn || '';
    const distName = distObj?.nameBn || '';

    return {
      nameBn: `সহকারী কমিশনার (ভূমি) কার্যালয় (${subName || distName || 'উপজেলা'})`,
      nameEn: `AC Land Office (${subObj?.nameEn || distObj?.nameEn || 'Upazila'})`,
      serviceBn: 'ই-নামজারি, খতিয়ান ও ভূমি উন্নয়ন কর সেবা',
      serviceEn: 'e-Namjari, Khatian & Land Development Tax',
      officialFeeBn: 'সর্বোচ্চ সরকারি ফি ১,১৭০ টাকা (দালালমুক্ত)',
      officialFeeEn: 'Statutory Fee strictly 1,170 BDT',
    };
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

        <div className="relative z-10 w-full">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            {/* Left Column: Heading, Subtitle & Search */}
            <div className="flex-1 max-w-3xl">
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
            </div>

            {/* Right Column: Bangladesh Quick Intelligence Card (balances desktop view) */}
            <div className="hidden lg:flex flex-col gap-2.5 w-80 xl:w-96 shrink-0 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl">
              <div className="flex items-center justify-between pb-2 border-b border-white/15">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span className="font-extrabold text-xs text-white uppercase tracking-wider">
                    {language === 'bn' ? 'জাতীয় সংসদ ও শাসন কাঠামো' : 'Governance & Intel'}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold border border-amber-300/30">
                  {language === 'bn' ? '২০২৬ নির্বাচনী আসন' : '2026 Seats'}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <button
                  onClick={() => onTabChange('elections')}
                  className="w-full flex items-center justify-between p-2 rounded-xl bg-emerald-400/20 hover:bg-emerald-400/30 border border-emerald-300/30 transition text-left group"
                >
                  <div className="flex items-center gap-2">
                    <Vote className="w-4 h-4 text-emerald-200 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-white text-xs">{language === 'bn' ? 'বাংলাদেশ নির্বাচন ইকোসিস্টেম (১৯৭৩–২০২৬)' : 'Election Ecosystem (1973–2026)'}</span>
                  </div>
                  <span className="text-[11px] font-extrabold text-emerald-200">/elections &rarr;</span>
                </button>

                <button
                  onClick={() => onTabChange('gov-election')}
                  className="w-full flex items-center justify-between p-2 rounded-xl bg-white/10 hover:bg-white/20 transition text-left group"
                >
                  <div className="flex items-center gap-2">
                    <Vote className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-white text-xs">{language === 'bn' ? '৩০০ সংসদীয় আসন ডিরেক্টরি' : '300 Parliamentary Seats'}</span>
                  </div>
                  <span className="text-[11px] font-extrabold text-amber-300">১-৩০০ আসন &rarr;</span>
                </button>

                <button
                  onClick={() => onTabChange('gov-election')}
                  className="w-full flex items-center justify-between p-2 rounded-xl bg-white/10 hover:bg-white/20 transition text-left group"
                >
                  <div className="flex items-center gap-2">
                    <Landmark className="w-4 h-4 text-emerald-300 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-white text-xs">{language === 'bn' ? '১৮ সদস্যের উপদেষ্টা ও মন্ত্রী পরিষদ' : '18-Member Cabinet Council'}</span>
                  </div>
                  <span className="text-[11px] font-extrabold text-emerald-300">গেজেট &rarr;</span>
                </button>

                <button
                  onClick={() => onTabChange('emergency')}
                  className="w-full flex items-center justify-between p-2 rounded-xl bg-white/10 hover:bg-white/20 transition text-left group"
                >
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-rose-300 group-hover:scale-110 transition-transform" />
                    <span className="font-bold text-white text-xs">{language === 'bn' ? '২৪/৭ জাতীয় জরুরি হেল্পলাইন' : '24/7 National Emergency SOS'}</span>
                  </div>
                  <span className="text-[11px] font-black text-rose-300">৯৯৯ / ৩৩৩ &rarr;</span>
                </button>

                <div className="pt-2 border-t border-white/15 flex items-center justify-between text-[11px] text-emerald-200">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{language === 'bn' ? '১০০% বাস্তব উপাত্ত' : '100% Verified Real Data'}</span>
                  </span>
                  <span className="text-[10px] text-emerald-300/80">.gov.bd সূত্র</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Counter Chips: Statutory 8 Divisions, 64 Districts, 495 Upazilas, 4571 Unions, 16.98 Cr Population */}
          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
            <button
              onClick={() => onTabChange('locations')}
              className="text-left p-3 rounded-2xl bg-white/10 hover:bg-white/15 transition border border-white/10"
            >
              <span className="block text-emerald-300 text-[11px] font-medium">{language === 'bn' ? 'মোট বিভাগ' : 'Divisions'}</span>
              <span className="text-xl font-black text-white">৮ টি</span>
            </button>
            <button
              onClick={() => onTabChange('locations')}
              className="text-left p-3 rounded-2xl bg-white/10 hover:bg-white/15 transition border border-white/10"
            >
              <span className="block text-emerald-300 text-[11px] font-medium">{language === 'bn' ? 'প্রশাসনিক জেলা' : 'Districts'}</span>
              <span className="text-xl font-black text-white">৬৪ টি</span>
            </button>
            <button
              onClick={() => onTabChange('locations')}
              className="text-left p-3 rounded-2xl bg-white/10 hover:bg-white/15 transition border border-white/10"
            >
              <span className="block text-emerald-300 text-[11px] font-medium">{language === 'bn' ? 'উপজেলা' : 'Upazilas'}</span>
              <span className="text-xl font-black text-white">৪৯৫ টি</span>
            </button>
            <button
              onClick={() => onTabChange('locations')}
              className="text-left p-3 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 transition border border-emerald-400/30"
            >
              <span className="block text-emerald-200 text-[11px] font-bold">{language === 'bn' ? 'ইউনিয়ন পরিষদ' : 'Union Parishads'}</span>
              <span className="text-xl font-black text-emerald-100">৪,৫৭১ টি</span>
            </button>
            <button
              onClick={() => onTabChange('statistics')}
              className="text-left p-3 rounded-2xl bg-white/10 hover:bg-white/15 transition border border-white/10 col-span-2 sm:col-span-1"
            >
              <span className="block text-emerald-300 text-[11px] font-medium">{language === 'bn' ? 'মোট জনসংখ্যা (শুমারি)' : 'Population (Census)'}</span>
              <span className="text-xl font-black text-white">১৬.৯৮ কোটি</span>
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

          {/* 5 Quick Navigation Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-5 pt-4 border-t border-emerald-700/50 text-xs">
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
              onClick={() => {
                trackClick('epaper.read', 'newspapers', '/home');
                onTabChange('newspapers');
              }}
              className="p-3 bg-amber-500/20 hover:bg-amber-500/30 rounded-xl cursor-pointer transition border border-amber-400/40 flex items-center gap-2.5"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-400/30 flex items-center justify-center shrink-0">
                <Newspaper className="w-4 h-4 text-amber-300" />
              </div>
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-bold text-white block">
                    {language === 'bn' ? 'ফ্রি ই-পেপার ও পত্রিকা' : 'Free e-Papers'}
                  </span>
                  <span className="px-1 py-0.2 bg-amber-400 text-slate-950 font-black text-[9px] rounded">
                    NEW
                  </span>
                </div>
                <span className="text-[11px] text-amber-200/90">
                  {language === 'bn' ? 'অনলাইনে বিনামূল্যে পড়ুন' : 'Read Free Online'}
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

      {/* NEW: Free e-Papers & Online Newspaper Portal Spotlight */}
      <div
        onClick={() => {
          trackClick('epaper.read', 'newspapers', '/home');
          onTabChange('newspapers');
        }}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl cursor-pointer hover:shadow-2xl transition relative overflow-hidden group border border-indigo-500/30"
      >
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-xs font-black">
              <Newspaper className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'নতুন সংযুক্ত: জনপ্রিয় ফ্রি ই-পেপার ও সংবাদ মাধ্যম' : 'Newly Added: Free e-Papers & Newspaper Reader'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              <span>{language === 'bn' ? 'অনলাইনে বিনামূল্যে দৈনিক পত্রিকা ও ই-পেপার পড়ুন' : 'Read Free Daily Newspapers & e-Papers Online'}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500 text-white font-bold">২১+ পত্রিকা</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-3xl leading-relaxed">
              {language === 'bn'
                ? 'সমকাল, যুগান্তর, ইত্তেফাক, কালের কণ্ঠ, বাংলাদেশ প্রতিদিন, আজকের পত্রিকা, মানবজমিন, যায়যায়দিন, আলোকিত বাংলাদেশ, বিজনেস বাংলাদেশ, মানবকণ্ঠ, সময়ের আলো, আমাদের সময়, আমার দেশ, নয়া দিগন্ত, কালবেলা এবং ইংরেজি দ্য ফিন্যান্সিয়াল এক্সপ্রেস, ঢাকা ট্রিবিউন, বিবিসি বাংলা ও আন্তর্জাতিক গণমাধ্যম।'
                : 'Direct digital reading access to popular Bangla and English e-papers: Samakal, Jugantor, Ittefaq, Kaler Kantho, BD Pratidin, The Financial Express, Dhaka Tribune, BBC Bangla, and global news agencies.'}
            </p>

            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-indigo-200 border border-white/10 font-medium">
                📰 {language === 'bn' ? '১৬টি বাংলা ই-পেপার' : '16 Bangla e-Papers'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-indigo-200 border border-white/10 font-medium">
                🌐 {language === 'bn' ? '৫টি ইংরেজি দৈনিক' : '5 English Dailies'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-indigo-200 border border-white/10 font-medium">
                🌍 {language === 'bn' ? '৮টি আন্তর্জাতিক মিডিয়া' : '8 Global Outlets'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-indigo-200 border border-white/10 font-medium">
                ⭐ {language === 'bn' ? 'প্রিয় পত্রিকা পিন সুবিধা' : 'Pin Favorite Papers'}
              </span>
            </div>
          </div>

          <button className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-black text-xs sm:text-sm shrink-0 shadow-lg group-hover:scale-105 transition">
            <span>{language === 'bn' ? 'ই-পেপার হাব খুলুন' : 'Open e-Paper Hub'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* MASTER INTELLIGENCE: Bangladesh Government, Parliament & Election Intelligence System */}
      <div
        onClick={() => {
          trackClick('gov_intel.open_dashboard', 'intelligence', '/home');
          onTabChange('gov-election');
        }}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950 text-white shadow-xl cursor-pointer hover:shadow-2xl transition relative overflow-hidden group border border-emerald-500/40"
      >
        <div className="absolute right-0 top-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-black">
              <Landmark className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'মাস্টার সিস্টেম: বাংলাদেশ সরকার, জাতীয় সংসদ ও নির্বাচন ইন্টেলিজেন্স' : 'Master System: Gov, Parliament & Election Intelligence'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white flex items-center gap-2">
              <span>{language === 'bn' ? '৩০০ সংসদীয় আসন, উপদেষ্টা ও মন্ত্রী পরিষদ এবং নির্বাচন রোডম্যাপ' : '300 Constituencies, Cabinet Ministers & Election Roadmap'}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500 text-white font-bold">২০২৬ রূপরেখা</span>
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 max-w-3xl leading-relaxed">
              {language === 'bn'
                ? '১ম থেকে ১৩তম জাতীয় সংসদ, ৩শ সংসদীয় আসনের সীমানা ও ভোটার সংখ্যা, ১৪ জন রাষ্ট্রীয় উপদেষ্টা ও মন্ত্রী, নির্বাচন কমিশন ও সাংবিধানিক সংস্থা, ৮ বিভাগীয় কমিশনার ও ৬৪ জেলা প্রশাসক এবং ঐতিহাসিক নির্বাচনের ফলাফল আর্কাইভ।'
                : '1st to 13th Parliament, 300 Constituency delimitations & voters, 14 Cabinet Members, Election Commission & Constitutional bodies, 64 Deputy Commissioners, and historical election archives.'}
            </p>

            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-200 border border-white/10 font-medium">
                🏛️ {language === 'bn' ? '৩০০ সংসদীয় আসন' : '300 Constituencies'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-200 border border-white/10 font-medium">
                👑 {language === 'bn' ? 'উপদেষ্টা ও মন্ত্রী পরিষদ' : 'Cabinet Ministers'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-200 border border-white/10 font-medium">
                ⚖️ {language === 'bn' ? 'সাংবিধানিক প্রতিষ্ঠান' : 'Constitutional Bodies'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-200 border border-white/10 font-medium">
                🗳️ {language === 'bn' ? 'ভোটকেন্দ্র ও ফলাফল আর্কাইভ' : 'Polling & Results'}
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                trackClick('election_ecosystem.open_portal', 'elections', '/home');
                onTabChange('elections');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-lg transition"
            >
              <Vote className="w-4 h-4" />
              <span>{language === 'bn' ? 'নির্বাচন ইকোসিস্টেম (/elections)' : 'Election Ecosystem (/elections)'}</span>
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                trackClick('gov_intel.open_dashboard', 'intelligence', '/home');
                onTabChange('gov-election');
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs sm:text-sm shadow-lg transition"
            >
              <span>{language === 'bn' ? 'ইন্টেলিজেন্স হাব খুলুন' : 'Open Intelligence Hub'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* NEW TODAY: Daily Bazar, Railway Schedules & Smart Utilities Super Hub */}
      <div
        onClick={() => onTabChange('bazar-utility')}
        className="p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-900 via-teal-900 to-amber-950 text-white shadow-xl cursor-pointer hover:shadow-2xl transition relative overflow-hidden group border border-emerald-400/40"
      >
        <div className="absolute right-0 top-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl group-hover:scale-110 transition duration-500" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-black">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'আজকের নতুন ফিচার: ৬টি অত্যাবশ্যক গণসেবা' : "Today's New Features: 6 Essential Public Utilities"}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              {language === 'bn'
                ? 'নিত্যপ্রয়োজনীয় বাজার দর, রেলওয়ে ট্রেন সময়সূচি ও স্মার্ট জনসেবা'
                : 'Daily Commodity Bazar, Railway Schedules & Smart Public Hub'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/90 max-w-3xl leading-relaxed">
              {language === 'bn'
                ? 'টিসিবি ও ডিএএম খুচরা বাজার দর, আন্তঃনগর ট্রেনের টিকিট ও বিরতি তালিকা, জেলাভিত্তিক ব্লাড ব্যাংক ও আইসিইউ, সর্বজনীন পেনশন স্কিম, ১,১৭০ টাকার ই-নামজারি ও বিদ্যুৎ বিল স্ল্যাব ক্যালকুলেটর।'
                : 'TCB/DAM daily retail rates, Bangladesh Railway train fares & halts, emergency blood/ICU network, U-Pension calculator, and BERC electricity slab tariffs.'}
            </p>

            {/* Feature Highlights Pills */}
            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-200 border border-white/10 font-bold flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5 text-amber-300" />
                {language === 'bn' ? 'নিত্যপণ্য বাজার দর' : 'Daily Bazar Rates'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-200 border border-white/10 font-bold flex items-center gap-1.5">
                <Train className="w-3.5 h-3.5 text-emerald-300" />
                {language === 'bn' ? 'রেলওয়ে ট্রেন শিডিউল' : 'Railway Schedules'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-200 border border-white/10 font-bold flex items-center gap-1.5">
                <HeartPulse className="w-3.5 h-3.5 text-rose-300" />
                {language === 'bn' ? 'রক্তদাতা ও আইসিইউ' : 'Blood & ICU Desk'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-white/10 text-emerald-200 border border-white/10 font-bold flex items-center gap-1.5">
                <Coins className="w-3.5 h-3.5 text-amber-300" />
                {language === 'bn' ? 'সর্বজনীন পেনশন' : 'U-Pension'}
              </span>
            </div>
          </div>

          <button className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs sm:text-sm shrink-0 shadow-lg group-hover:scale-105 transition">
            <span>{language === 'bn' ? 'মডিউল খুলুন' : 'Explore All New Services'}</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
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
              <span>{language === 'bn' ? '২০২৬ নির্বাচনী এমপি, মন্ত্রী পরিষদ ও জনপ্রতিনিধি' : '2026 Election MPs, Ministers & Representatives'}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-extrabold tracking-tight">
              {language === 'bn' ? '২০২৬ সংসদীয় আসন (১-৩০০), মন্ত্রী পরিষদ ও মেয়র-চেয়ারম্যান ডিরেক্টরি' : '2026 Parliament Seats (1-300), Ministers & Mayors Directory'}
            </h3>
            <p className="text-xs sm:text-sm text-emerald-200/80 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'বাংলাদেশের ৩০০ সংসদীয় আসনের আসন বিন্যাস ও এমপি সমন্বয়ক, রাষ্ট্রীয় উপদেষ্টা ও মন্ত্রী পরিষদ ২০২৬, ১২টি সিটি মেয়র ও স্থানীয় সরকারের ফোন নম্বর ও অফিস ঠিকানা।'
                : 'Bangladesh 300 parliamentary constituencies, 2026 Cabinet Ministers & Advisors, 12 City Mayors, and local government leadership contacts.'}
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

              {onOpenNotifications && (
                <button
                  onClick={onOpenNotifications}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-[#006A4E] dark:text-emerald-300 font-bold border border-emerald-200 dark:border-emerald-800 transition"
                >
                  <Bell className="w-3.5 h-3.5" />
                  <span>
                    {language === 'bn'
                      ? `এলাকার বিজ্ঞপ্তি${typeof localAlertsCount === 'number' ? ` (${localAlertsCount})` : ''}`
                      : `Local Alerts${typeof localAlertsCount === 'number' ? ` (${localAlertsCount})` : ''}`}
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* NEW: LOCATION-BASED QUICK ACTIONS SECTION                                */}
      {/* Provides instant shortcuts for Nearest Police Station, Local Hospital,   */}
      {/* Fire Station, Railway Hub, AC Land Office, and Utilities based on location */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider">
              <Compass className="w-4 h-4 text-blue-600" />
              <span>{language === 'bn' ? 'স্থানীয় কুইক অ্যাকশন' : 'Local Quick Actions'}</span>
              <span>·</span>
              <span className="text-slate-500">
                {language === 'bn' ? 'লোকেশনভিত্তিক জরুরি শর্টকাট' : 'Location-Based Shortcuts'}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
              <span>
                {language === 'bn'
                  ? 'আপনার এলাকার জরুরি সেবা ও তাৎক্ষণিক শর্টকাট'
                  : 'Quick Actions & Emergency Shortcuts for Your Area'}
              </span>
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {language === 'bn' ? (
                <>
                  বর্তমান লোকেশন:{' '}
                  <span className="font-extrabold text-blue-700 dark:text-blue-400">
                    {homeFocusLoc ? homeFocusLoc.nameBn : 'গাজীপুর সদর'}
                  </span>
                  , {locationService.getById(homeDistId)?.nameBn || 'গাজীপুর'} জেলা
                </>
              ) : (
                <>
                  Selected Area:{' '}
                  <span className="font-extrabold text-blue-700 dark:text-blue-400">
                    {homeFocusLoc ? homeFocusLoc.nameEn : 'Gazipur Sadar'}
                  </span>
                  , {locationService.getById(homeDistId)?.nameEn || 'Gazipur'} District
                </>
              )}
            </p>
          </div>

          {/* Quick Location Preset Selector Chips */}
          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            <span className="text-[11px] text-slate-400 font-semibold mr-1">
              {language === 'bn' ? 'জনপ্রিয় এলাকা:' : 'Quick Presets:'}
            </span>
            <button
              onClick={() => {
                setHomeDivId('div-30');
                setHomeDistId('dist-3033');
                setHomeSubId('upz-3033-01');
                setHomeLeafId('');
              }}
              className={`px-2.5 py-1 rounded-lg font-bold transition text-[11px] ${
                homeDistId === 'dist-3033'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              জয়দেবপুর (গাজীপুর)
            </button>
            <button
              onClick={() => {
                setHomeDivId('div-30');
                setHomeDistId('dist-3026');
                setHomeSubId('upz-3026-02');
                setHomeLeafId('');
              }}
              className={`px-2.5 py-1 rounded-lg font-bold transition text-[11px] ${
                homeDistId === 'dist-3026'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              সাভার (ঢাকা)
            </button>
            <button
              onClick={() => {
                setHomeDivId('div-20');
                setHomeDistId('dist-2015');
                setHomeSubId('');
                setHomeLeafId('');
              }}
              className={`px-2.5 py-1 rounded-lg font-bold transition text-[11px] ${
                homeDistId === 'dist-2015'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              চট্টগ্রাম সদর
            </button>
            <button
              onClick={() => {
                setHomeDivId('div-50');
                setHomeDistId('dist-5081');
                setHomeSubId('');
                setHomeLeafId('');
              }}
              className={`px-2.5 py-1 rounded-lg font-bold transition text-[11px] ${
                homeDistId === 'dist-5081'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              রাজশাহী সদর
            </button>
            <button
              onClick={() => {
                setHomeDivId('div-55');
                setHomeDistId('dist-5585');
                setHomeSubId('');
                setHomeLeafId('');
              }}
              className={`px-2.5 py-1 rounded-lg font-bold transition text-[11px] ${
                homeDistId === 'dist-5585'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 border border-emerald-300 dark:border-emerald-800'
              }`}
            >
              রংপুর সদর (রংপুর)
            </button>
          </div>
        </div>

        {/* 6 Quick Action Location Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 1. Nearest Police Station Shortcut */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-blue-200/80 dark:border-blue-900/40 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center font-black">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wide block">
                      {language === 'bn' ? 'নিকটস্থ থানা ও ওসি' : 'Nearest Police Station'}
                    </span>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base">
                      {homeMatchedPolice
                        ? (language === 'bn' ? homeMatchedPolice.stationBn : homeMatchedPolice.stationEn) + (language === 'bn' ? ' থানা' : ' Thana')
                        : (language === 'bn' ? 'জয়দেবপুর থানা (গাজীপুর)' : 'Joydebpur Thana')}
                    </h3>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[10px] font-bold shrink-0">
                  ২৪ ঘণ্টা
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">
                    {homeMatchedPolice ? homeMatchedPolice.designationBn : (language === 'bn' ? 'ওসি জয়দেবপুর' : 'OC Joydebpur')}:
                  </span>
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {homeMatchedPolice ? homeMatchedPolice.phone : '01713373363'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-tight">
                  {language === 'bn'
                    ? 'আকস্মিক অপরাধ, চুরি, মারামারি বা নিরাপত্তার প্রয়োজনে সরাসরি ওসির সরকারি নম্বরে যোগাযোগ করুন।'
                    : 'Contact the designated Officer-in-Charge for any law enforcement emergency.'}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <a
                href={`tel:${homeMatchedPolice ? homeMatchedPolice.phone : '01713373363'}`}
                className="flex-1 py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'ওসিকে কল করুন' : 'Call OC'}</span>
              </a>

              <button
                onClick={() => onTabChange('drafts')}
                className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 transition"
                title="GD Draft"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'জিডি' : 'GD Draft'}</span>
              </button>

              <button
                onClick={() => {
                  if (homeMatchedPolice && onSelectPolice) {
                    onSelectPolice(homeMatchedPolice.stationBn);
                  } else {
                    onTabChange('police');
                  }
                }}
                className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl transition"
                title="All Police Directory"
              >
                <Search className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 2. Local Hospital & ICU Shortcut */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-rose-200/80 dark:border-rose-900/40 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center font-black">
                    <HeartPulse className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wide block">
                      {language === 'bn' ? 'স্থানীয় সরকারি হাসপাতাল' : 'Local Public Hospital'}
                    </span>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base truncate max-w-[200px]">
                      {language === 'bn' ? homeMatchedHospital.nameBn : homeMatchedHospital.nameEn}
                    </h3>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300 text-[10px] font-bold shrink-0">
                  ইমার্জেন্সি
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">
                    {language === 'bn' ? 'জরুরি বিভাগ / আইসিইউ:' : 'Emergency / ICU:'}
                  </span>
                  <span className="font-mono font-bold text-rose-600 dark:text-rose-400">
                    {homeMatchedHospital.phone}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-tight">
                  {language === 'bn' ? homeMatchedHospital.typeBn : homeMatchedHospital.typeEn}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  📍 {language === 'bn' ? homeMatchedHospital.locationBn : homeMatchedHospital.locationEn}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <a
                href={`tel:${homeMatchedHospital.phone}`}
                className="flex-1 py-2 px-3 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'হাসপাতালে কল' : 'Call Hospital'}</span>
              </a>

              <button
                onClick={() => onTabChange('bazar-utility')}
                className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 transition"
                title="Blood & ICU directory"
              >
                <Heart className="w-3.5 h-3.5 text-rose-500" />
                <span>{language === 'bn' ? 'রক্ত ও আইসিইউ' : 'Blood & ICU'}</span>
              </button>
            </div>
          </div>

          {/* 3. Nearest Fire & Rescue Service Shortcut */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-amber-200/80 dark:border-amber-900/40 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center font-black">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wide block">
                      {language === 'bn' ? 'ফায়ার সার্ভিস ও সিভিল ডিফেন্স' : 'Fire Service & Rescue'}
                    </span>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base truncate max-w-[200px]">
                      {language === 'bn' ? homeMatchedFire.nameBn : homeMatchedFire.nameEn}
                    </h3>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-[10px] font-bold shrink-0">
                  ১০২ / ৯৯৯
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500 font-medium">
                    {language === 'bn' ? 'ডিউটি অফিসার নম্বর:' : 'Duty Officer Hotline:'}
                  </span>
                  <span className="font-mono font-bold text-amber-700 dark:text-amber-400">
                    {homeMatchedFire.phone}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-tight">
                  {language === 'bn'
                    ? 'অগ্নিকাণ্ড, সড়ক দুর্ঘটনা, ভবন ধস ও জরুরি উদ্ধারকাজে তাৎক্ষণিক যোগাযোগ করুন।'
                    : 'Fire emergency, road rescue, storm damage and life saving deployment.'}
                </p>
                <p className="text-[10px] text-slate-400 truncate">
                  📍 {language === 'bn' ? homeMatchedFire.locationBn : homeMatchedFire.locationEn}
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <a
                href={`tel:${homeMatchedFire.phone}`}
                className="flex-1 py-2 px-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'ফায়ার সার্ভিসে কল' : 'Call Fire Station'}</span>
              </a>

              <button
                onClick={() => onTabChange('emergency')}
                className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 transition"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                <span>{language === 'bn' ? 'এসওএস' : 'SOS'}</span>
              </button>
            </div>
          </div>

          {/* 4. Nearest Railway Station & Transit Shortcut */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-emerald-200/80 dark:border-emerald-900/40 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-black">
                    <Train className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wide block">
                      {language === 'bn' ? 'নিকটস্থ রেলওয়ে জংশন / স্টেশন' : 'Nearest Railway Junction'}
                    </span>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base truncate max-w-[200px]">
                      {language === 'bn' ? homeMatchedRailway.nameBn : homeMatchedRailway.nameEn}
                    </h3>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold shrink-0">
                  রেল সেবা
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                <span className="text-emerald-700 dark:text-emerald-400 font-bold block">
                  {language === 'bn' ? homeMatchedRailway.trainCountBn : homeMatchedRailway.trainCountEn}
                </span>
                <p className="text-[11px] text-slate-500 leading-tight">
                  {language === 'bn' ? homeMatchedRailway.popularRoutesBn : homeMatchedRailway.popularRoutesEn}
                </p>
                <div className="text-[10px] text-slate-400 pt-0.5">
                  SMS ট্র্যাকিং: <span className="font-mono font-bold text-slate-700 dark:text-slate-300">TR &lt;Train&gt; to 16318</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <button
                onClick={() => onTabChange('bd-railway')}
                className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
              >
                <Train className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'বিডি ট্রেন ট্র্যাকার' : 'BD Train Tracker'}</span>
              </button>

              <button
                onClick={() => onTabChange('tickets')}
                className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 transition"
              >
                <Ticket className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'টিকিট' : 'Tickets'}</span>
              </button>
            </div>
          </div>

          {/* 5. Local AC Land / Mutation Office Shortcut */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-teal-200/80 dark:border-teal-900/40 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300 flex items-center justify-center font-black">
                    <Building className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wide block">
                      {language === 'bn' ? 'উপজেলা ভূমি অফিস ও নামজারি' : 'Local AC Land Office'}
                    </span>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base truncate max-w-[200px]">
                      {language === 'bn' ? homeMatchedACLand.nameBn : homeMatchedACLand.nameEn}
                    </h3>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-[10px] font-bold shrink-0">
                  ১,১৭০ ৳
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                <span className="text-teal-700 dark:text-teal-400 font-bold block">
                  {language === 'bn' ? homeMatchedACLand.officialFeeBn : homeMatchedACLand.officialFeeEn}
                </span>
                <p className="text-[11px] text-slate-500 leading-tight">
                  {language === 'bn'
                    ? 'কোর্ট ফি ২০৳ + নোটিশ ৫০৳ + ডিসিআর ১,০০০৳ + খতিয়ান ১০০৳। দালাল প্রতিরোধে অনলাইন চালানে ফি দিন।'
                    : 'Pay officially via e-Challan at mutation.land.gov.bd.'}
                </p>
                <div className="text-[10px] text-slate-400">
                  পোর্টাল: <span className="font-bold text-slate-700 dark:text-slate-300">mutation.land.gov.bd</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <button
                onClick={() => onTabChange('bazar-utility')}
                className="flex-1 py-2 px-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'নামজারি ফি ক্যালকুলেটর' : 'Mutation Calculator'}</span>
              </button>

              <button
                onClick={() => onTabChange('services')}
                className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 transition"
              >
                <Search className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'খতিয়ান' : 'Khatian'}</span>
              </button>
            </div>
          </div>

          {/* 6. Local Electricity Office & Outage Desk */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-amber-200/80 dark:border-amber-900/40 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 flex items-center justify-center font-black">
                    <Zap className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wide block">
                      {language === 'bn' ? 'বিদ্যুৎ সেবা ও বিলিং ডেস্ক' : 'Electricity & Tariff Desk'}
                    </span>
                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base">
                      {language === 'bn'
                        ? (homeDistId === 'dist-3033' ? 'ডেসকো / পল্লী বিদ্যুৎ সমিতি-১ (গাজীপুর)' : 'স্থানীয় বিদ্যুৎ বিতরণ অফিস')
                        : 'Local Electricity Supply'}
                    </h3>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-[10px] font-bold shrink-0">
                  BERC
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1">
                <span className="text-amber-700 dark:text-amber-400 font-bold block">
                  {language === 'bn' ? 'আবাসিক লাইফলাইন ও স্ল্যাব ট্যারিফ' : 'Residential Slab Tariffs'}
                </span>
                <p className="text-[11px] text-slate-500 leading-tight">
                  {language === 'bn'
                    ? 'আপনার ইউনিটের সঠিক ধাপ ও ডিমান্ড চার্জসহ প্রকৃত বিল নিজে যাচাই করুন।'
                    : 'Calculate exact stepped electricity charges with Demand & VAT.'}
                </p>
                <div className="text-[10px] text-slate-400">
                  হটলাইন: <span className="font-bold text-slate-700 dark:text-slate-300">১৬৯৯৯ (বিদ্যুৎ সেবা)</span>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <button
                onClick={() => onTabChange('bazar-utility')}
                className="flex-1 py-2 px-3 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition active:scale-95"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'বিদ্যুৎ বিল হিসাবক' : 'Tariff Calculator'}</span>
              </button>

              <button
                onClick={() => onTabChange('dailyhub')}
                className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 transition"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-600" />
                <span>{language === 'bn' ? 'বিভ্রাট ম্যাপ' : 'Outages'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Citizen Support Widget for Local Government Offices based on Selected District */}
      <DistrictCitizenSupportWidget
        language={language}
        districtId={homeDistId}
        districtNameBn={locationService.getById(homeDistId)?.nameBn}
        districtNameEn={locationService.getById(homeDistId)?.nameEn}
        onNavigateToTab={onTabChange}
      />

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
