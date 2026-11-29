import React, { useEffect, useState } from 'react';
import {
  Building2,
  Calendar,
  ExternalLink,
  MapPin,
  Phone,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  X,
} from 'lucide-react';
import {
  BBS_STATISTICS,
  CITIZEN_SERVICES,
  DISTRICTS,
  DIVISIONS,
  GOV_AGENCIES,
  PUBLIC_NOTICES,
} from '../data/bangladeshData';
import { POLICE_STATION_CONTACTS } from '../data/policeDirectoryData';
import { REPRESENTATIVES_DATA } from '../data/representativeData';
import { travelTicketService } from '../services/travelTicketService';
import { superPlatformService } from '../services/superPlatformService';
import { extendedPlatformService } from '../services/extendedPlatformService';
import {
  BIR_SRESHTHO_HEROES,
  NATIONAL_HOTLINES,
  NATIONAL_MEGA_PROJECTS,
  NATIONAL_SYMBOLS,
} from '../data/bangladeshEncyclopediaData';
import { Language } from '../types';

interface GlobalSearchProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceId: string) => void;
  onSelectDivision: (divId: string) => void;
  onSelectPolice?: (query?: string) => void;
  onSelectCivic?: () => void;
  onSelectTab?: (tab: string) => void;
}

export const GlobalSearch: React.FC<GlobalSearchProps> = ({
  language,
  isOpen,
  onClose,
  onSelectService,
  onSelectDivision,
  onSelectPolice,
  onSelectCivic,
  onSelectTab,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase().trim();

  // Search results collections
  const matchingServices = q
    ? CITIZEN_SERVICES.filter(
        (s) =>
          s.nameBn.toLowerCase().includes(q) ||
          s.nameEn.toLowerCase().includes(q) ||
          s.descriptionBn.toLowerCase().includes(q) ||
          s.agencyBn.toLowerCase().includes(q)
      ).slice(0, 5)
    : [];

  const matchingAgencies = q
    ? GOV_AGENCIES.filter(
        (a) =>
          a.nameBn.toLowerCase().includes(q) ||
          a.nameEn.toLowerCase().includes(q) ||
          a.shortCode.toLowerCase().includes(q)
      ).slice(0, 4)
    : [];

  const matchingLocations = q
    ? [
        ...DIVISIONS.filter(
          (d) =>
            d.nameBn.toLowerCase().includes(q) ||
            d.nameEn.toLowerCase().includes(q)
        ).map((d) => ({ ...d, type: 'division' })),
        ...DISTRICTS.filter(
          (dst) =>
            dst.nameBn.toLowerCase().includes(q) ||
            dst.nameEn.toLowerCase().includes(q) ||
            dst.upazilas.some((u) => u.toLowerCase().includes(q))
        ).map((dst) => ({ ...dst, type: 'district' })),
      ].slice(0, 4)
    : [];

  const matchingNotices = q
    ? PUBLIC_NOTICES.filter(
        (n) =>
          n.titleBn.toLowerCase().includes(q) ||
          n.titleEn.toLowerCase().includes(q) ||
          n.referenceNo.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const matchingTickets = q
    ? travelTicketService
        .searchProviders({ query: q })
        .slice(0, 4)
    : [];

  const matchingJobs = q
    ? superPlatformService
        .searchJobs(q, 'all')
        .slice(0, 3)
    : [];

  const matchingHealth = q
    ? superPlatformService
        .searchHealth(q, 'all')
        .slice(0, 3)
    : [];

  const matchingPrices = q
    ? superPlatformService
        .getPriceCompareItems('all', q)
        .slice(0, 3)
    : [];

  const matchingInstitutions = q
    ? extendedPlatformService
        .searchInstitutions(q)
        .slice(0, 3)
    : [];

  const matchingHotlines = q
    ? NATIONAL_HOTLINES.filter(
        (hl) =>
          hl.shortcode.includes(q) ||
          hl.titleBn.toLowerCase().includes(q) ||
          hl.purposeBn.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const matchingNationalFacts = q
    ? [
        ...NATIONAL_MEGA_PROJECTS.filter(
          (m) =>
            m.titleBn.toLowerCase().includes(q) ||
            m.titleEn.toLowerCase().includes(q)
        ).map((m) => ({ title: m.titleBn, subtitle: `${m.sector} · ব্যয়: ${m.totalInvestmentCostBn}` })),
        ...NATIONAL_SYMBOLS.filter(
          (s) =>
            s.titleBn.toLowerCase().includes(q) ||
            s.titleEn.toLowerCase().includes(q)
        ).map((s) => ({ title: s.titleBn, subtitle: `জাতীয় প্রতীক · ${s.category}` })),
        ...BIR_SRESHTHO_HEROES.filter(
          (h) =>
            h.nameBn.toLowerCase().includes(q) ||
            h.nameEn.toLowerCase().includes(q)
        ).map((h) => ({ title: h.nameBn, subtitle: `বীরশ্রেষ্ঠ · সেক্টর ${h.sectorNo} · ${h.rankAndServiceBn}` })),
      ].slice(0, 3)
    : [];

  const matchingPolice = q
    ? POLICE_STATION_CONTACTS.filter(
        (p) =>
          p.stationBn.toLowerCase().includes(q) ||
          p.stationEn.toLowerCase().includes(q) ||
          p.phone.includes(q) ||
          p.districtBn.toLowerCase().includes(q) ||
          p.designationBn.toLowerCase().includes(q)
      ).slice(0, 5)
    : [];

  const matchingRepresentatives = q
    ? REPRESENTATIVES_DATA.filter(
        (r) =>
          r.nameBn.toLowerCase().includes(q) ||
          r.nameEn.toLowerCase().includes(q) ||
          r.constituencyBn.toLowerCase().includes(q) ||
          r.phone.includes(q) ||
          r.districtBn.toLowerCase().includes(q) ||
          r.designationBn.toLowerCase().includes(q) ||
          (r.ministryBn && r.ministryBn.toLowerCase().includes(q)) ||
          (r.portfolioBn && r.portfolioBn.toLowerCase().includes(q)) ||
          (r.constituencyNo !== undefined && r.constituencyNo.toString() === q)
      ).slice(0, 5)
    : [];

  const isCivicQuery = q
    ? ['অভিযোগ', 'সড়ক', 'বাতি', 'ড্রেন', 'পানি', 'খানাখন্দ', 'ময়লা', 'সমস্যা', 'complaint', 'grievance', 'civic'].some(
        (kw) => q.includes(kw)
      )
    : false;

  const totalResults =
    matchingServices.length +
    matchingPolice.length +
    matchingRepresentatives.length +
    (isCivicQuery ? 1 : 0) +
    matchingAgencies.length +
    matchingLocations.length +
    matchingNotices.length +
    matchingTickets.length +
    matchingJobs.length +
    matchingHealth.length +
    matchingPrices.length +
    matchingInstitutions.length +
    matchingHotlines.length +
    matchingNationalFacts.length;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm p-4 pt-16 sm:pt-24">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
          <Search className="w-5 h-5 text-emerald-600 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              language === 'bn'
                ? 'নাগরিক সেবা, মন্ত্রণালয়, জেলা, বা সার্কুলার অনুসন্ধান করুন...'
                : 'Search citizen services, ministries, districts, or notices...'
            }
            className="w-full bg-transparent text-base text-slate-900 dark:text-white focus:outline-none"
          />
          <button
            onClick={onClose}
            className="min-w-[38px] min-h-[38px] flex items-center justify-center p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label={language === 'bn' ? 'বন্ধ করুন' : 'Close'}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1 text-xs">
          {!q && (
            <div className="py-8 text-center text-slate-400">
              <p className="font-medium text-xs">
                {language === 'bn'
                  ? 'কীওয়ার্ড লিখে সার্চ শুরু করুন (যেমন: এনআইডি, পাসপোর্ট, ভূমি, আয়কর, ঢাকা)'
                  : 'Type keywords to begin search (e.g. NID, Passport, Land, Tax, Dhaka)'}
              </p>
            </div>
          )}

          {q && totalResults === 0 && (
            <div className="py-8 text-center text-slate-400">
              <p>{language === 'bn' ? 'কোনো ফলাফল পাওয়া যায়নি।' : 'No matching results found.'}</p>
            </div>
          )}

          {/* Quick Hub Jump Shortcuts */}
          {q && onSelectTab && (
            <div className="flex flex-wrap gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">

              {(q.includes('জরুরি') || q.includes('হটলাইন') || q.includes('এসওএস') || q.includes('রক্ত') || q.includes('emergency') || q.includes('sos') || q.includes('blood') || q.includes('999')) && (
                <button
                  onClick={() => {
                    onSelectTab('emergency');
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                >
                  <span>🚨</span>
                  <span>{language === 'bn' ? 'জরুরি সেবা ও এসওএস উইং খুলুন' : 'Open Emergency & SOS'}</span>
                </button>
              )}

              {(q.includes('নির্বাচন') || q.includes('ভোট') || q.includes('উপনির্বাচন') || q.includes('ঠাকুরগাঁও') || q.includes('হলফনামা') || q.includes('গণভোট') || q.includes('পোস্টাল') || q.includes('উপদেষ্টা') || q.includes('ইউনূস') || q.includes('মন্ত্রী') || q.includes('আসন') || q.includes('সংসদ') || q.includes('গেজেট') || q.includes('কমিশন') || q.includes('election') || q.includes('by-election') || q.includes('affidavit') || q.includes('referendum') || q.includes('postal') || q.includes('vote') || q.includes('cabinet') || q.includes('minister') || q.includes('parliament')) && (
                <>
                  <button
                    onClick={() => {
                      onSelectTab('elections');
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-[#006A4E] hover:bg-[#00543E] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                  >
                    <span>🗳️</span>
                    <span>{language === 'bn' ? 'নির্বাচন ইকোসিস্টেম (১৯৭৩–২০২৬)' : 'Election Ecosystem (1973–2026)'}</span>
                  </button>
                  <button
                    onClick={() => {
                      onSelectTab('gov-election');
                      onClose();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                  >
                    <span>🏛️</span>
                    <span>{language === 'bn' ? 'সরকার ও নির্বাচন ইন্টেলিজেন্স (৩০০ আসন)' : 'Gov & Election Intelligence'}</span>
                  </button>
                </>
              )}

              {(q.includes('পত্রিকা') || q.includes('ই-পেপার') || q.includes('সংবাদপত্র') || q.includes('সমকাল') || q.includes('যুগান্তর') || q.includes('ইত্তেফাক') || q.includes('newspaper') || q.includes('epaper') || q.includes('news')) && (
                <button
                  onClick={() => {
                    onSelectTab('newspapers');
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-amber-700 hover:bg-amber-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                >
                  <span>🗞️</span>
                  <span>{language === 'bn' ? 'ফ্রি ই-পেপার ও সংবাদপত্র (২১+ পত্রিকা)' : 'Free e-Papers & Newspapers'}</span>
                </button>
              )}

              {(q.includes('ফি') || q.includes('ক্যালকুলেটর') || q.includes('স্ট্যাম্প') || q.includes('শুল্ক') || q.includes('রেজিস্ট্রেশন') || q.includes('fee') || q.includes('calculator') || q.includes('stamp')) && (
                <button
                  onClick={() => {
                    onSelectTab('calculators');
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                >
                  <span>🧮</span>
                  <span>{language === 'bn' ? 'ফি ও শুল্ক ক্যালকুলেটর খুলুন' : 'Open Fee Calculators'}</span>
                </button>
              )}

              {(q.includes('জিডি') || q.includes('দরখাস্ত') || q.includes('আবেদন') || q.includes('ওয়ারিশান') || q.includes('প্রত্যয়ন') || q.includes('gd') || q.includes('draft') || q.includes('lost')) && (
                <button
                  onClick={() => {
                    onSelectTab('drafts');
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                >
                  <span>📝</span>
                  <span>{language === 'bn' ? 'জিডি ও দরখাস্ত ড্রাফটার খুলুন' : 'Open GD & Draft Generator'}</span>
                </button>
              )}

              {(q.includes('শ্রমিক') || q.includes('মজুরি') || q.includes('বাজারদর') || q.includes('ভোক্তা') || q.includes('টিসিবি') || q.includes('ঘূর্ণিঝড়') || q.includes('বন্যা') || q.includes('নদী') || q.includes('পোস্টকোড') || q.includes('ক্যাশ') || q.includes('মেগা') || q.includes('100') || q.includes('labor') || q.includes('market') || q.includes('disaster')) && (
                <button
                  onClick={() => {
                    onSelectTab('megahub');
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                >
                  <span>🌟</span>
                  <span>{language === 'bn' ? 'মেগা হাব (শ্রমিক, বাজারদর ও ১০০ ফিচার)' : 'Open Mega Hub'}</span>
                </button>
              )}

              {(q.includes('এমপি') || q.includes('সংসদ') || q.includes('মেয়র') || q.includes('চেয়ারম্যান') || q.includes('জনপ্রতিনিধি') || q.includes('mp') || q.includes('mayor') || q.includes('representative')) && (
                <button
                  onClick={() => {
                    onSelectTab('representatives');
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                >
                  <span>🏛️</span>
                  <span>{language === 'bn' ? 'জনপ্রতিনিধি ডিরেক্টরি (MP ও মেয়র)' : 'Open Representatives'}</span>
                </button>
              )}

              {(q.includes('ফিডব্যাক') || q.includes('অনুপস্থিত') || q.includes('প্রস্তাব') || q.includes('মতামত') || q.includes('সংযোজন') || q.includes('রিপোর্ট') || q.includes('feedback') || q.includes('missing') || q.includes('suggest')) && (
                <button
                  onClick={() => {
                    onSelectTab('feedback');
                    onClose();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition"
                >
                  <span>💬</span>
                  <span>{language === 'bn' ? 'অনুপস্থিত তথ্য ও ক্যাটাগরি প্রস্তাবনা' : 'Citizen Feedback & Suggestions'}</span>
                </button>
              )}
            </div>
          )}

          {/* Citizen Services */}
          {matchingServices.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">
                {language === 'bn' ? 'নাগরিক সেবা নির্দেশিকা' : 'Citizen Services'}
              </span>
              <div className="space-y-1">
                {matchingServices.map((svc) => (
                  <div
                    key={svc.id}
                    onClick={() => {
                      onSelectService(svc.id);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                        {language === 'bn' ? svc.nameBn : svc.nameEn}
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {language === 'bn' ? svc.agencyBn : svc.agencyEn}
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold text-emerald-600">
                      {svc.officialTimelineBn}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bangladesh Police Station OCs */}
          {matchingPolice.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 block mb-1">
                {language === 'bn' ? 'বাংলাদেশ পুলিশ থানা ও ওসি ডিরেক্টরি' : 'Police Stations & OCs'}
              </span>
              <div className="space-y-1">
                {matchingPolice.map((station) => (
                  <div
                    key={station.id}
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition border border-blue-100 dark:border-blue-900/40"
                  >
                    <div
                      className="cursor-pointer flex-1"
                      onClick={() => {
                        if (onSelectPolice) onSelectPolice(station.stationBn);
                        onClose();
                      }}
                    >
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                        <span>{language === 'bn' ? station.stationBn : station.stationEn} {language === 'bn' && !station.stationBn.includes('থানা') ? 'থানা' : ''}</span>
                        <span className="text-[10px] text-blue-600 font-normal">({station.designationBn})</span>
                      </h4>
                      <p className="text-[11px] text-slate-500">
                        {station.divisionOrZoneBn} · {station.districtBn}
                      </p>
                    </div>

                    <a
                      href={`tel:${station.phone}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold shrink-0 transition"
                      title={language === 'bn' ? 'সরাসরি কল করুন' : 'Direct Call'}
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>{station.phone}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bangladesh Elected Representatives (MP & Mayors) */}
          {matchingRepresentatives.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400 block mb-1">
                {language === 'bn' ? 'জাতীয় সংসদ ও স্থানীয় সরকার জনপ্রতিনিধি' : 'Elected Public Representatives'}
              </span>
              <div className="space-y-1">
                {matchingRepresentatives.map((rep) => (
                  <div
                    key={rep.id}
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition border border-purple-100 dark:border-purple-900/40"
                  >
                    <div
                      className="cursor-pointer flex-1"
                      onClick={() => {
                        if (onSelectTab) onSelectTab('representatives');
                        onClose();
                      }}
                    >
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-bold">
                          {language === 'bn' ? rep.designationBn : rep.designationEn}
                        </span>
                        <span>{language === 'bn' ? rep.nameBn : rep.nameEn}</span>
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {language === 'bn' ? rep.constituencyBn : rep.constituencyEn} · {rep.districtBn}
                      </p>
                    </div>

                    <a
                      href={`tel:${rep.phone}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-mono text-xs font-bold shrink-0 transition"
                      title={language === 'bn' ? 'সরাসরি কল করুন' : 'Direct Call'}
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>{rep.phone}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Civic Issue Complaint Quick Match */}
          {isCivicQuery && onSelectCivic && (
            <div
              onClick={() => {
                onSelectCivic();
                onClose();
              }}
              className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/60 hover:bg-rose-100 dark:hover:bg-rose-900/40 cursor-pointer flex items-center justify-between transition"
            >
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" />
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                    {language === 'bn' ? 'নাগরিক সমস্যার অভিযোগ ফরম খুলুন' : 'Open Civic Grievance Form'}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {language === 'bn' ? 'ক্ষতিগ্রস্ত সড়ক, অকেজো বাতি, জলাবদ্ধতা বা আবর্জনা রিপোর্ট করুন' : 'Report damaged roads, streetlights, or drainage'}
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold">
                {language === 'bn' ? 'অভিযোগ জানান' : 'File Report'}
              </span>
            </div>
          )}

          {/* National Hotlines */}
          {matchingHotlines.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400 block mb-1">
                {language === 'bn' ? 'জরুরি জাতীয় হটলাইন' : 'National Hotlines'}
              </span>
              <div className="space-y-1">
                {matchingHotlines.map((hl) => (
                  <a
                    key={hl.id}
                    href={hl.directDialUri}
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition border border-rose-100 dark:border-rose-950/60"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-2">
                        <span className="font-mono text-rose-600 font-black">{hl.shortcode}</span>
                        <span>·</span>
                        <span>{hl.titleBn}</span>
                      </h4>
                      <p className="text-[11px] text-slate-500">{hl.purposeBn}</p>
                    </div>
                    <span className="text-[11px] text-rose-600 font-bold">কল করুন</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* National Facts & Encyclopedia */}
          {matchingNationalFacts.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400 block mb-1">
                {language === 'bn' ? 'জাতীয় বিশ্বকোষ ও মেগা তথ্য' : 'National Facts & Encyclopedia'}
              </span>
              <div className="space-y-1">
                {matchingNationalFacts.map((fact, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                        {fact.title}
                      </h4>
                      <p className="text-[11px] text-purple-700 dark:text-purple-300">{fact.subtitle}</p>
                    </div>
                    <span className="text-[10px] font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                      ভেরিফায়েড
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Government Agencies */}
          {matchingAgencies.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400 block mb-1">
                {language === 'bn' ? 'মন্ত্রণালয় ও অধিদপ্তর' : 'Agencies & Ministries'}
              </span>
              <div className="space-y-1">
                {matchingAgencies.map((agency) => (
                  <a
                    key={agency.id}
                    href={agency.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                        {language === 'bn' ? agency.nameBn : agency.nameEn}
                      </h4>
                      <p className="text-[11px] text-slate-500">{agency.hotline}</p>
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Locations */}
          {matchingLocations.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block mb-1">
                {language === 'bn' ? 'ভৌগোলিক এলাকা ও জেলা' : 'Administrative Units'}
              </span>
              <div className="space-y-1">
                {matchingLocations.map((loc: any) => (
                  <div
                    key={loc.id}
                    onClick={() => {
                      if (loc.type === 'division') onSelectDivision(loc.id);
                      else onSelectDivision(loc.divisionId);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-600" />
                      <span className="font-bold text-slate-900 dark:text-white">
                        {language === 'bn' ? loc.nameBn : loc.nameEn}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-500 capitalize">{loc.type}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Ticket Booking Providers */}
          {matchingTickets.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
                  {language === 'bn' ? 'ভ্রমণ ও টিকিট বুকিং' : 'Travel & Tickets'}
                </span>
                {onSelectTab && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectTab('bd-railway');
                      onClose();
                    }}
                    className="text-[11px] font-bold text-[#006A4E] dark:text-emerald-400 hover:underline cursor-pointer"
                  >
                    {language === 'bn' ? 'বিডি ট্রেন ট্র্যাকার দেখুন →' : 'Open BD Train Tracker →'}
                  </button>
                )}
              </div>
              <div className="space-y-1">
                {matchingTickets.map((t) => (
                  <a
                    key={t.id}
                    href={t.directBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                        {language === 'bn' ? t.nameBn : t.nameEn}
                      </h4>
                      <p className="text-[11px] text-slate-500">{t.subcategoryBn}</p>
                    </div>
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                      <span>বুকিং</span>
                      <ExternalLink className="w-3 h-3" />
                    </span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Jobs & Careers */}
          {matchingJobs.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">
                {language === 'bn' ? 'নিয়োগ ও সার্কুলার' : 'Jobs & Careers'}
              </span>
              <div className="space-y-1">
                {matchingJobs.map((j) => (
                  <a
                    key={j.id}
                    href={j.officialAnnouncementUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                        {language === 'bn' ? j.titleBn : j.titleEn}
                      </h4>
                      <p className="text-[11px] text-slate-500">{j.employerBn}</p>
                    </div>
                    <span className="text-[10px] text-red-600 font-bold">{j.applicationDeadline}</span>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Health & Hospitals */}
          {matchingHealth.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-red-700 dark:text-red-400 block mb-1">
                {language === 'bn' ? 'স্বাস্থ্য ও জরুরি সেবা' : 'Health & Emergency'}
              </span>
              <div className="space-y-1">
                {matchingHealth.map((h) => (
                  <div
                    key={h.id}
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                        {language === 'bn' ? h.nameBn : h.nameEn}
                      </h4>
                      <p className="text-[11px] text-slate-500">{h.addressBn}</p>
                    </div>
                    <a
                      href={`tel:${h.contactNumber.split('/')[0].trim()}`}
                      className="text-[10px] text-red-600 font-bold px-2 py-0.5 rounded-lg bg-red-50 dark:bg-red-950/40"
                    >
                      {h.contactNumber}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Commodity Market Prices */}
          {matchingPrices.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block mb-1">
                {language === 'bn' ? 'নিত্যপ্রয়োজনীয় বাজারদর (টিসিবি)' : 'Commodity Prices (TCB)'}
              </span>
              <div className="space-y-1">
                {matchingPrices.map((prc) => (
                  <div
                    key={prc.id}
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                        {language === 'bn' ? prc.itemBn : prc.itemEn}
                      </h4>
                      <p className="text-[11px] text-slate-500">গড়: ৳ {prc.openMarketAverage} / {prc.unitBn}</p>
                    </div>
                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-lg">
                      ৳ {prc.tcbRetailMin} - ৳ {prc.tcbRetailMax}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Educational Institutions (EIIN) */}
          {matchingInstitutions.length > 0 && (
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400 block mb-1">
                {language === 'bn' ? 'শিক্ষা প্রতিষ্ঠান (EIIN)' : 'Institutions (EIIN)'}
              </span>
              <div className="space-y-1">
                {matchingInstitutions.map((ins) => (
                  <div
                    key={ins.id}
                    className="p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-between transition"
                  >
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-xs">
                        {language === 'bn' ? ins.nameBn : ins.nameEn}
                      </h4>
                      <p className="text-[11px] text-slate-500">{ins.districtNameBn} · {ins.typeBn}</p>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-teal-600 bg-teal-50 dark:bg-teal-950 px-2 py-0.5 rounded-lg">
                      EIIN: {ins.eiinNumber}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Search Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 flex items-center justify-between">
          <span>{language === 'bn' ? 'ESC চেপে বন্ধ করুন' : 'Press ESC to close'}</span>
          <span>ONEBD Search Index</span>
        </div>
      </div>
    </div>
  );
};
