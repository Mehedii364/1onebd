import React, { useState, useMemo } from 'react';
import {
  Users,
  Search,
  PhoneCall,
  Mail,
  MapPin,
  Building,
  Award,
  Copy,
  Check,
  ExternalLink,
  MessageSquare,
  ShieldCheck,
  ChevronDown,
  Filter,
  Sparkles,
  Crown,
  Briefcase,
  HelpCircle,
  Vote,
} from 'lucide-react';
import {
  REPRESENTATIVES_DATA,
  Representative,
  RepresentativeType,
} from '../data/representativeData';
import { DISTRICTS } from '../data/bangladeshData';
import { Language } from '../types';
import { trackClick } from '../services/analyticsService';

interface RepresentativeDirectoryProps {
  language: Language;
  initialType?: RepresentativeType | 'all';
}

export const RepresentativeDirectory: React.FC<RepresentativeDirectoryProps> = ({
  language,
  initialType = 'all',
}) => {
  const [selectedType, setSelectedType] = useState<RepresentativeType | 'all'>(initialType);
  const [selectedDivision, setSelectedDivision] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const divisions = [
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

  // District options derived based on selected division
  const availableDistricts = useMemo(() => {
    if (selectedDivision === 'all') {
      return DISTRICTS;
    }
    const divKeyMap: Record<string, string> = {
      'ঢাকা': 'dhaka',
      'চট্টগ্রাম': 'chattogram',
      'রাজশাহী': 'rajshahi',
      'খুলনা': 'khulna',
      'বরিশাল': 'barishal',
      'সিলেট': 'sylhet',
      'রংপুর': 'rangpur',
      'ময়মনসিংহ': 'mymensingh',
    };
    const targetKey = divKeyMap[selectedDivision];
    return DISTRICTS.filter((d) => d.divisionId === targetKey);
  }, [selectedDivision]);

  // Reset district filter if not present in new division
  const handleDivisionChange = (div: string) => {
    setSelectedDivision(div);
    setSelectedDistrict('all');
  };

  const filteredRepresentatives = useMemo(() => {
    return REPRESENTATIVES_DATA.filter((rep) => {
      // Type filter
      if (selectedType !== 'all' && rep.type !== selectedType) {
        return false;
      }
      // Division filter
      if (selectedDivision !== 'all' && rep.divisionBn !== selectedDivision) {
        return false;
      }
      // District filter
      if (selectedDistrict !== 'all' && rep.districtBn !== selectedDistrict) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName =
          rep.nameBn.toLowerCase().includes(q) || rep.nameEn.toLowerCase().includes(q);
        const matchConstituency =
          rep.constituencyBn.toLowerCase().includes(q) ||
          rep.constituencyEn.toLowerCase().includes(q);
        const matchDistrict =
          rep.districtBn.toLowerCase().includes(q) || rep.districtEn.toLowerCase().includes(q);
        const matchDivision =
          rep.divisionBn.toLowerCase().includes(q) || rep.divisionEn.toLowerCase().includes(q);
        const matchPhone = rep.phone.includes(q) || (rep.altPhone && rep.altPhone.includes(q));
        const matchCovered = rep.coveredAreasBn.toLowerCase().includes(q);
        const matchMinistry =
          rep.ministryBn?.toLowerCase().includes(q) ||
          rep.portfolioBn?.toLowerCase().includes(q) ||
          rep.designationBn.toLowerCase().includes(q);
        const matchSeatNo =
          rep.constituencyNo !== undefined &&
          (rep.constituencyNo.toString() === q ||
            `আসন ${rep.constituencyNo}`.includes(q) ||
            `seat ${rep.constituencyNo}`.includes(q));

        return (
          matchName ||
          matchConstituency ||
          matchDistrict ||
          matchDivision ||
          matchPhone ||
          matchCovered ||
          matchMinistry ||
          matchSeatNo
        );
      }
      return true;
    });
  }, [selectedType, selectedDivision, selectedDistrict, searchQuery]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    trackClick('representatives.copy_info', 'representatives', '/representatives');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: 2026 Election & Ministers Update */}
      <div className="relative rounded-3xl bg-gradient-to-r from-emerald-900 via-teal-950 to-slate-900 p-6 sm:p-8 text-white shadow-xl overflow-hidden border border-emerald-700/50">
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-4xl space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 text-xs font-black">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{language === 'bn' ? '২০২৬ নির্বাচনী সংস্কার ও আপডেট' : '2026 Election Reform Update'}</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 text-xs font-semibold">
              <Vote className="w-3.5 h-3.5 text-indigo-300" />
              <span>{language === 'bn' ? 'ত্রয়োদশ জাতীয় সংসদ ও মন্ত্রী পরিষদ' : 'Parliament & Cabinet'}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            {language === 'bn'
              ? 'সংসদ সদস্য (MP) ও মেয়র-চেয়ারম্যানদের যোগাযোগের ডিরেক্টরি'
              : 'Members of Parliament (MP), Ministers & Local Govt Directory'}
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-3xl">
            {language === 'bn'
              ? 'বাংলাদেশের ৩০০ সংসদীয় আসনের মাননীয় সংসদ সদস্য (এমপি), রাষ্ট্রীয় উপদেষ্টা ও মন্ত্রী পরিষদ ২০২৬, ১২টি সিটি কর্পোরেশনের মেয়র ও প্রশাসক, উপজেলা পরিষদ ও জেলা পরিষদ চেয়ারম্যানদের নির্বাচনী আসন, মোবাইল নম্বর, ইমেইল ও কার্যালয়ের ঠিকানা।'
              : 'Constituencies, official mobile contacts, email addresses, and headquarters offices of Members of Parliament (MPs), Cabinet Ministers/Advisors, 12 City Mayors, and Upazila Parishad Chairmen updated for 2026.'}
          </p>

          {/* Key Stat Cards Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-3 text-xs">
            <button
              onClick={() => setSelectedType('mp')}
              className={`p-2.5 rounded-xl border text-left transition ${
                selectedType === 'mp'
                  ? 'bg-emerald-500/30 border-emerald-400 text-white'
                  : 'bg-white/10 hover:bg-white/15 border-white/10 text-emerald-100'
              }`}
            >
              <span className="block text-[11px] text-emerald-300 font-medium">
                {language === 'bn' ? 'সংসদীয় আসন' : 'Parliament Seats'}
              </span>
              <span className="text-base font-extrabold text-white">৩০০ টি</span>
            </button>

            <button
              onClick={() => setSelectedType('minister')}
              className={`p-2.5 rounded-xl border text-left transition ${
                selectedType === 'minister'
                  ? 'bg-emerald-500/30 border-emerald-400 text-white'
                  : 'bg-white/10 hover:bg-white/15 border-white/10 text-emerald-100'
              }`}
            >
              <span className="block text-[11px] text-amber-300 font-medium">
                {language === 'bn' ? 'উপদেষ্টা ও মন্ত্রী' : 'Ministers & Advisors'}
              </span>
              <span className="text-base font-extrabold text-amber-300">১৪+ সদস্য</span>
            </button>

            <button
              onClick={() => setSelectedType('city_mayor')}
              className={`p-2.5 rounded-xl border text-left transition ${
                selectedType === 'city_mayor'
                  ? 'bg-emerald-500/30 border-emerald-400 text-white'
                  : 'bg-white/10 hover:bg-white/15 border-white/10 text-emerald-100'
              }`}
            >
              <span className="block text-[11px] text-emerald-300 font-medium">
                {language === 'bn' ? 'সিটি কর্পোরেশন' : 'City Corporations'}
              </span>
              <span className="text-base font-extrabold text-white">১২ টি</span>
            </button>

            <button
              onClick={() => setSelectedType('upazila_chairman')}
              className={`p-2.5 rounded-xl border text-left transition ${
                selectedType === 'upazila_chairman'
                  ? 'bg-emerald-500/30 border-emerald-400 text-white'
                  : 'bg-white/10 hover:bg-white/15 border-white/10 text-emerald-100'
              }`}
            >
              <span className="block text-[11px] text-emerald-300 font-medium">
                {language === 'bn' ? 'উপজেলা পরিষদ' : 'Upazilas'}
              </span>
              <span className="text-base font-extrabold text-white">৪৯৫ টি</span>
            </button>

            <button
              onClick={() => setSelectedType('zila_chairman')}
              className={`p-2.5 rounded-xl border text-left transition ${
                selectedType === 'zila_chairman'
                  ? 'bg-emerald-500/30 border-emerald-400 text-white'
                  : 'bg-white/10 hover:bg-white/15 border-white/10 text-emerald-100'
              }`}
            >
              <span className="block text-[11px] text-emerald-300 font-medium">
                {language === 'bn' ? 'জেলা পরিষদ' : 'Zila Parishads'}
              </span>
              <span className="text-base font-extrabold text-white">৬৪ টি</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Panel */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        {/* Type Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold scrollbar-thin">
          {[
            { id: 'all', labelBn: 'সকল জনপ্রতিনিধি', labelEn: 'All Representatives' },
            { id: 'mp', labelBn: '🏛️ ২০২৬ সংসদীয় আসন ও এমপি (১-৩০০)', labelEn: '🏛️ 2026 MPs & Seats (1-300)' },
            { id: 'minister', labelBn: '👑 মন্ত্রী ও উপদেষ্টা পরিষদ', labelEn: '👑 Ministers & Advisors' },
            { id: 'city_mayor', labelBn: '🏙️ ১২টি সিটি কর্পোরেশন মেয়র / প্রশাসক', labelEn: '🏙️ 12 City Mayors' },
            { id: 'upazila_chairman', labelBn: '🌾 উপজেলা পরিষদ প্রশাসন', labelEn: '🌾 Upazila Parishad' },
            { id: 'zila_chairman', labelBn: '🏢 জেলা পরিষদ প্রশাসন', labelEn: '🏢 Zila Parishad' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setSelectedType(tab.id as any);
                trackClick(`representatives.tab_${tab.id}`, 'representatives', '/representatives');
              }}
              className={`px-3.5 py-2.5 rounded-xl whitespace-nowrap transition flex items-center gap-1.5 ${
                selectedType === tab.id
                  ? 'bg-emerald-700 text-white font-black shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <span>{language === 'bn' ? tab.labelBn : tab.labelEn}</span>
            </button>
          ))}
        </div>

        {/* Search bar & Dual Dropdowns (Division & District) */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          {/* Universal Search Input */}
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'bn'
                  ? 'নাম, আসন নং (যেমন: ১৯, ১৮৩), নির্বাচনী এলাকা, মন্ত্রণালয় বা ফোন...'
                  : 'Search by MP/Minister name, seat no (e.g. 19, 183), district, or ministry...'
              }
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Division Filter Dropdown */}
          <div className="sm:col-span-3 flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedDivision}
              onChange={(e) => handleDivisionChange(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {divisions.map((d) => (
                <option key={d.id} value={d.id}>
                  {language === 'bn' ? d.nameBn : d.nameEn}
                </option>
              ))}
            </select>
          </div>

          {/* District Filter Dropdown */}
          <div className="sm:col-span-3 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">
                {language === 'bn'
                  ? `সকল জেলা (${availableDistricts.length}টি)`
                  : `All Districts (${availableDistricts.length})`}
              </option>
              {availableDistricts.map((dist) => (
                <option key={dist.id} value={dist.nameBn}>
                  {language === 'bn' ? dist.nameBn : dist.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Results Count & Quick Filter Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-500 px-1 gap-2">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-800 dark:text-slate-200">
            {language === 'bn'
              ? `মোট প্রদর্শিত: ${filteredRepresentatives.length} টি রেকর্ড`
              : `Showing: ${filteredRepresentatives.length} records`}
          </span>
          {selectedDivision !== 'all' && (
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-semibold">
              {selectedDivision} বিভাগ
            </span>
          )}
          {selectedDistrict !== 'all' && (
            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 font-semibold">
              {selectedDistrict} জেলা
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{language === 'bn' ? 'অফিসিয়াল বাংলাদেশ সচিবালয় ও জাতীয় সংসদ ডাটাবেজ' : 'Official Secretariat & Parliament Directory'}</span>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredRepresentatives.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center space-y-3 bg-white dark:bg-slate-900">
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            {language === 'bn' ? 'কোনো ফলাফল পাওয়া যায়নি' : 'No Representatives Found'}
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {language === 'bn'
              ? 'অনুসন্ধান শব্দটি সঠিক কিনা যাচাই করুন অথবা ফিল্টার অপশন পরিবর্তন করে আবার চেষ্টা করুন।'
              : 'Try clearing your search query or selecting a different division/district filter.'}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedDivision('all');
              setSelectedDistrict('all');
              setSelectedType('all');
            }}
            className="px-4 py-2 bg-emerald-700 text-white rounded-xl text-xs font-bold hover:bg-emerald-800 transition"
          >
            {language === 'bn' ? 'ফিল্টার রিসেট করুন' : 'Reset Filters'}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRepresentatives.map((rep) => {
            const isCopied = copiedId === rep.id;
            const isMinister = rep.type === 'minister';
            const isMP = rep.type === 'mp';
            const isMayor = rep.type === 'city_mayor';

            return (
              <div
                key={rep.id}
                className={`rounded-2xl border bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between space-y-4 ${
                  isMinister
                    ? 'border-amber-400/50 dark:border-amber-500/30 ring-1 ring-amber-400/20'
                    : 'border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  {/* Card Header: Category Badge & Seat / Term Badge */}
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full flex items-center gap-1 ${
                        isMinister
                          ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300 border border-amber-300 dark:border-amber-700'
                          : isMP
                          ? 'bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-300'
                          : isMayor
                          ? 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-300'
                          : 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {isMinister && <Crown className="w-3 h-3 text-amber-600 dark:text-amber-400" />}
                      <span>{language === 'bn' ? rep.designationBn : rep.designationEn}</span>
                    </span>

                    {rep.constituencyNo !== undefined ? (
                      <span className="text-[10px] font-mono font-bold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                        {language === 'bn' ? `আসন নং ${rep.constituencyNo}` : `Seat #${rep.constituencyNo}`}
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                        {rep.divisionBn} বিভাগ
                      </span>
                    )}
                  </div>

                  {/* Name & Ministry / Constituency Title */}
                  <div>
                    <h3 className="font-black text-base text-slate-900 dark:text-slate-100 leading-snug">
                      {language === 'bn' ? rep.nameBn : rep.nameEn}
                    </h3>

                    {rep.ministryBn && (
                      <div className="mt-1 flex items-center gap-1 text-xs text-amber-800 dark:text-amber-300 font-bold">
                        <Briefcase className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                        <span className="truncate">{rep.ministryBn}</span>
                      </div>
                    )}

                    <div className="flex items-center gap-1.5 text-xs text-emerald-700 dark:text-emerald-400 font-semibold mt-1">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span>{language === 'bn' ? rep.constituencyBn : rep.constituencyEn}</span>
                    </div>
                  </div>

                  {/* Details Container: Covered Areas & Portfolio */}
                  <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                    {rep.portfolioBn && (
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 block">
                          {language === 'bn' ? 'দাপ্তরিক কর্মপরিধি:' : 'Portfolio:'}
                        </span>
                        <p className="text-[11px] font-medium text-slate-700 dark:text-slate-200 leading-relaxed">
                          {rep.portfolioBn}
                        </p>
                      </div>
                    )}

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        {language === 'bn' ? 'আওতাভুক্ত এলাকা ও সীমানা:' : 'Covered Jurisdiction:'}
                      </span>
                      <p className="text-[11px] leading-relaxed">
                        {language === 'bn' ? rep.coveredAreasBn : rep.coveredAreasEn}
                      </p>
                    </div>

                    {rep.voterCountBn && (
                      <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">
                          {language === 'bn' ? 'ভোটার সংখ্যা:' : 'Voter Count:'}
                        </span>
                        <span className="font-bold text-slate-700 dark:text-slate-200">
                          {rep.voterCountBn}
                        </span>
                      </div>
                    )}

                    <div className="pt-1.5 border-t border-slate-200 dark:border-slate-800">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                        {language === 'bn' ? 'কার্যালয় / দপ্তর:' : 'Headquarters / Office:'}
                      </span>
                      <p className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        {language === 'bn' ? rep.officeAddressBn : rep.officeAddressEn}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Call, SMS, Email, Copy */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2">
                    {/* Direct Call */}
                    <a
                      href={`tel:${rep.phone}`}
                      onClick={() => trackClick('representatives.call', 'representatives', '/representatives')}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-sm transition active:scale-95"
                      title={language === 'bn' ? 'সরাসরি সরকারি নম্বরে কল করুন' : 'Call Official Phone'}
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span className="truncate">{rep.phone}</span>
                    </a>

                    {/* Direct SMS Shortcut */}
                    <a
                      href={`sms:${rep.phone}`}
                      onClick={() => trackClick('representatives.sms', 'representatives', '/representatives')}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition"
                      title={language === 'bn' ? 'এসএমএস বার্তা পাঠান' : 'Send SMS'}
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                      <span>SMS</span>
                    </a>

                    {/* Copy Info Button */}
                    <button
                      onClick={() =>
                        handleCopy(
                          rep.id,
                          `${rep.nameBn} - ${rep.designationBn}\n${rep.constituencyBn}\nফোন: ${rep.phone}\nইমেইল: ${rep.email}\nঅফিস: ${rep.officeAddressBn}`
                        )
                      }
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition"
                      title={language === 'bn' ? 'যোগাযোগের তথ্য কপি করুন' : 'Copy contact info'}
                    >
                      {isCopied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Email & Status */}
                  <div className="flex items-center justify-between text-[11px] text-slate-500 px-1 pt-1">
                    <span className="flex items-center gap-1 truncate max-w-[200px]">
                      <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                      <a
                        href={`mailto:${rep.email}`}
                        className="hover:underline truncate text-slate-600 dark:text-slate-300"
                      >
                        {rep.email}
                      </a>
                    </span>
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-300 font-bold bg-emerald-50 dark:bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-200 dark:border-emerald-800 shrink-0">
                      {rep.statusBn || 'যাচাইকৃত'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 2026 Election & Constituency Information Guide Box */}
      <div className="rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white p-6 border border-indigo-800/40 shadow-lg space-y-3">
        <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>{language === 'bn' ? '২০২৬ সংসদীয় আসন বিন্যাস ও ভোটার হেল্পলাইন গাইড' : '2026 Constituency Delimitation & Voter Guidance'}</span>
        </div>
        <h3 className="text-lg font-bold text-white">
          {language === 'bn'
            ? 'নির্বাচনী আসন সীমানা ও বাংলাদেশ নির্বাচন কমিশন (ইসি) যোগাযোগ'
            : 'Constituency Delimitation & Election Commission Communications'}
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
          {language === 'bn'
            ? 'গণপ্রজাতন্ত্রী বাংলাদেশ সংবিধানের অনুচ্ছেদ ১১৯ অনুযায়ী নির্বাচন কমিশন ৩টি পার্বত্য জেলাসহ ৬৪টি জেলায় ৩০০ সংসদীয় আসনের সীমানা নির্ধারণ করে। নতুন ভোটার আইডি তৈরি, এলাকা স্থানান্তর বা ভোটার তালিকা সংশোধন সংক্রান্ত যেকোনো তথ্যের জন্য জেলা নির্বাচন অফিসার ও উপজেলা নির্বাচন কর্মকর্তার কার্যালয়ে যোগাযোগ করুন।'
            : 'Under Article 119 of the Constitution of Bangladesh, the Election Commission administers 300 constituencies across 64 districts. For new voter registration, constituency transfers, or voter list corrections, visit your local Upazila Election Officer or District Election Office.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="p-3 rounded-xl bg-white/10 border border-white/10">
            <span className="text-indigo-200 text-[11px] block font-medium">{language === 'bn' ? 'জাতীয় সংসদ সচিবালয়' : 'Parliament Secretariat'}</span>
            <span className="font-bold text-white">শেরেবাংলা নগর, ঢাকা ১২০৭</span>
            <span className="block text-[11px] text-indigo-300 mt-0.5">টেলিফোন: ০২-৫৫৬৬৩০০০</span>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/10">
            <span className="text-indigo-200 text-[11px] block font-medium">{language === 'bn' ? 'নির্বাচন কমিশন সচিবালয়' : 'Election Commission'}</span>
            <span className="font-bold text-white">নির্বাচন ভবন, আগারগাঁও, ঢাকা</span>
            <span className="block text-[11px] text-indigo-300 mt-0.5">টোল-ফ্রি হেল্পলাইন: ১০৫</span>
          </div>
          <div className="p-3 rounded-xl bg-white/10 border border-white/10">
            <span className="text-indigo-200 text-[11px] block font-medium">{language === 'bn' ? 'মন্ত্রিপরিষদ বিভাগ' : 'Cabinet Division'}</span>
            <span className="font-bold text-white">ভবন- ১, বাংলাদেশ সচিবালয়, ঢাকা</span>
            <span className="block text-[11px] text-indigo-300 mt-0.5">ফোন: ০২-৯৫১১০৫০</span>
          </div>
        </div>
      </div>
    </div>
  );
};
