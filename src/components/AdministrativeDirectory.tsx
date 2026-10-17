import React, { useMemo, useState } from 'react';
import {
  ExternalLink,
  MapPin,
  Search,
  Users,
  Layers,
  ChevronRight,
  Maximize2,
  Navigation,
  Compass,
  CheckCircle,
  Copy,
  Check,
  Building2,
} from 'lucide-react';
import { DISTRICTS, DIVISIONS } from '../data/bangladeshData';
import { District, Division, Language } from '../types';
import { BangladeshMap } from './BangladeshMap';
import { locationService } from '../services/administrativeLocationService';

interface AdministrativeDirectoryProps {
  language: Language;
  onNavigateToLocations?: () => void;
}

export const AdministrativeDirectory: React.FC<AdministrativeDirectoryProps> = ({
  language,
  onNavigateToLocations,
}) => {
  const [selectedDivisionId, setSelectedDivisionId] = useState<string | null>('dhaka');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string | null>('dhaka');
  const [selectedUpazilaName, setSelectedUpazilaName] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedCoords, setCopiedCoords] = useState<boolean>(false);

  // Lookup Unions for selected Upazila
  const unionsOfSelectedUpazila = useMemo(() => {
    if (!selectedUpazilaName || !selectedDistrictId) return [];
    const cleanU = selectedUpazilaName.replace(/উপজেলা|সদর|থানা/g, '').trim().toLowerCase();
    const all = locationService.getAll();
    const matchingUpazila = all.find(
      (l) =>
        ['upazila', 'city_corporation', 'municipality'].includes(l.adminType) &&
        (l.nameBn.toLowerCase().includes(cleanU) ||
          cleanU.includes(l.nameBn.toLowerCase()) ||
          l.nameEn.toLowerCase().includes(cleanU))
    );
    if (!matchingUpazila) return [];
    return all.filter((l) => l.adminType === 'union_parishad' && l.parentId === matchingUpazila.id);
  }, [selectedUpazilaName, selectedDistrictId]);

  const currentDivision = selectedDivisionId
    ? DIVISIONS.find((d) => d.id === selectedDivisionId) || null
    : null;

  const districtsOfDivision = selectedDivisionId
    ? DISTRICTS.filter((dst) => dst.divisionId === selectedDivisionId)
    : DISTRICTS;

  const filteredDistricts = districtsOfDivision.filter((dst) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      dst.nameBn.toLowerCase().includes(q) ||
      dst.nameEn.toLowerCase().includes(q) ||
      dst.headquartersBn.toLowerCase().includes(q) ||
      dst.headquartersEn.toLowerCase().includes(q) ||
      dst.upazilas.some((u) => u.toLowerCase().includes(q))
    );
  });

  const activeDistrict: District | null = selectedDistrictId
    ? DISTRICTS.find((d) => d.id === selectedDistrictId) || null
    : null;

  const handleCopyCoords = (coords: string) => {
    navigator.clipboard.writeText(coords);
    setCopiedCoords(true);
    setTimeout(() => setCopiedCoords(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Module Title Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <span>{language === 'bn' ? 'প্রশাসনিক কাঠামো ও ভৌগোলিক পরিক্রমা' : 'Administrative Geography'}</span>
              <span>·</span>
              <span>{language === 'bn' ? '৮ বিভাগ · ৬৪ জেলা · ৪৯৫ উপজেলা · ৪৫৭১ ইউনিয়ন পরিষদ · মোট জনসংখ্যা ১৬.৯৮ কোটি' : '8 Divisions · 64 Districts · 495 Upazilas · 4,571 Unions · Population 16.98 Cr'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
              {language === 'bn' ? 'বাংলাদেশ প্রশাসনিক ডিরেক্টরি ও ডিজিটাল ম্যাপ' : 'Bangladesh Administrative Directory & Map'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
              {language === 'bn'
                ? 'ইন্টারেক্টিভ লিফলেট (Leaflet.js) ম্যাপের মাধ্যমে যেকোনো জেলা নির্বাচন করুন এবং ভৌগোলিক স্থানাঙ্ক, আয়তন, জনসংখ্যা ও উপজেলাসমূহ প্রত্যক্ষ করুন।'
                : 'Click any district in the directory or interactive Leaflet.js map to center, view verified GPS coordinates, 2022 Census population, and constituent upazilas.'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">
              {language === 'bn' ? 'উৎস: বাংলাদেশ পরিসংখ্যান ব্যুরো ও জাতীয় তথ্য বাতায়ন' : 'Source: BBS & Bangladesh National Portal'}
            </span>
          </div>
        </div>

        {/* Statutory National Administrative Structure Cards */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-0.5">
              {language === 'bn' ? 'মোট বিভাগ' : 'Divisions'}
            </div>
            <div className="text-lg font-black text-slate-900 dark:text-white">৮ টি</div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-0.5">
              {language === 'bn' ? 'প্রশাসনিক জেলা' : 'Districts'}
            </div>
            <div className="text-lg font-black text-slate-900 dark:text-white">৬৪ টি</div>
          </div>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-0.5">
              {language === 'bn' ? 'উপজেলা' : 'Upazilas'}
            </div>
            <div className="text-lg font-black text-slate-900 dark:text-white">৪৯৫ টি</div>
          </div>

          <button
            type="button"
            onClick={onNavigateToLocations}
            className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-left hover:border-emerald-500 transition group"
          >
            <div className="flex items-center justify-between text-emerald-800 dark:text-emerald-300 mb-0.5">
              <span className="text-[11px] font-black">{language === 'bn' ? 'ইউনিয়ন পরিষদ' : 'Union Parishads'}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="text-lg font-black text-emerald-900 dark:text-emerald-200">৪,৫৭১ টি</div>
            <div className="text-[10px] text-emerald-700 dark:text-emerald-400 font-semibold group-hover:underline">
              {language === 'bn' ? 'সকল ইউনিয়ন ডাটাবেজ →' : 'Explore all unions →'}
            </div>
          </button>

          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 col-span-2 sm:col-span-1">
            <div className="text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-0.5">
              {language === 'bn' ? 'মোট জনসংখ্যা (শুমারি)' : 'Population (Census)'}
            </div>
            <div className="text-lg font-black text-slate-900 dark:text-white">১৬.৯৮ কোটি</div>
            <div className="text-[10px] text-slate-400 font-mono">BBS শুমারি ২০২২</div>
          </div>
        </div>

        {/* Division Selector Buttons */}
        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none border-t border-slate-100 dark:border-slate-800 pt-4">
          <Layers className="w-4 h-4 text-emerald-600 shrink-0 mr-1" />
          <button
            onClick={() => {
              setSelectedDivisionId(null);
              setSelectedDistrictId(null);
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
              selectedDivisionId === null
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {language === 'bn' ? 'সমগ্র বাংলাদেশ' : 'All Bangladesh'}
          </button>

          {DIVISIONS.map((div) => (
            <button
              key={div.id}
              onClick={() => {
                setSelectedDivisionId(div.id);
                // Default to first district of that division
                const firstDist = DISTRICTS.find((d) => d.divisionId === div.id);
                setSelectedDistrictId(firstDist ? firstDist.id : null);
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                selectedDivisionId === div.id
                  ? 'bg-[#006A4E] text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {language === 'bn' ? div.nameBn : div.nameEn} {language === 'bn' ? 'বিভাগ' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Interactive Map + District Hierarchy Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Leaflet Map Column (Span 2) */}
        <div className="lg:col-span-2 space-y-4">
          <BangladeshMap
            language={language}
            selectedDivisionId={selectedDivisionId}
            selectedDistrictId={selectedDistrictId}
            onSelectDivision={(divId) => {
              setSelectedDivisionId(divId);
              const firstDist = DISTRICTS.find((d) => d.divisionId === divId);
              setSelectedDistrictId(firstDist ? firstDist.id : null);
            }}
            onSelectDistrict={(distId) => {
              setSelectedDistrictId(distId);
              const target = DISTRICTS.find((d) => d.id === distId);
              if (target) setSelectedDivisionId(target.divisionId);
            }}
            onResetView={() => {
              setSelectedDivisionId(null);
              setSelectedDistrictId(null);
            }}
          />

          {/* Selected District Interactive Focus Card */}
          {activeDistrict ? (
            <div className="bg-white dark:bg-slate-900 border-2 border-emerald-500/40 dark:border-emerald-500/30 rounded-2xl p-5 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {language === 'bn' ? activeDistrict.nameBn : activeDistrict.nameEn} {language === 'bn' ? 'জেলা' : 'District'}
                      </h3>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                        {language === 'bn' ? 'ম্যাপে ফোকাস করা হয়েছে' : 'Focused on Map'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {language === 'bn' ? 'সদর দপ্তর:' : 'Headquarters:'}{' '}
                      <strong className="text-slate-700 dark:text-slate-300">
                        {language === 'bn' ? activeDistrict.headquartersBn : activeDistrict.headquartersEn}
                      </strong>
                    </p>
                  </div>
                </div>

                {/* GPS Coordinates with copy button */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleCopyCoords(`${activeDistrict.lat.toFixed(4)}, ${activeDistrict.lng.toFixed(4)}`)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-mono text-slate-700 dark:text-slate-300 transition"
                    title="Copy GPS Coordinates"
                  >
                    <Compass className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{activeDistrict.lat.toFixed(4)}°N, {activeDistrict.lng.toFixed(4)}°E</span>
                    {copiedCoords ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
                  </button>

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${activeDistrict.lat},${activeDistrict.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-semibold shadow-sm transition"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'দিকনির্দেশনা' : 'Navigate'}</span>
                  </a>
                </div>
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-center">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[11px] text-slate-500">{language === 'bn' ? 'মোট জনসংখ্যা' : 'Population (2022)'}</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {activeDistrict.population2022.toLocaleString()}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[11px] text-slate-500">{language === 'bn' ? 'আয়তন' : 'Land Area'}</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {activeDistrict.areaSqKm.toLocaleString()} {language === 'bn' ? 'বর্গকিমি' : 'sq km'}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <span className="block text-[11px] text-slate-500">{language === 'bn' ? 'উপজেলার সংখ্যা' : 'Upazilas'}</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {activeDistrict.upazilas.length} {language === 'bn' ? 'টি' : ''}
                  </span>
                </div>
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl flex items-center justify-center">
                  <a
                    href={activeDistrict.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-sky-600 hover:underline flex items-center gap-1"
                  >
                    <span>{language === 'bn' ? 'অফিশিয়াল জেলা বাতায়ন' : 'Official Portal'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Upazilas of the district */}
              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {language === 'bn'
                      ? 'আওতাধীন উপজেলা ও প্রশাসনিক অঞ্চল (ইউনিয়ন দেখতে ক্লিক করুন):'
                      : 'Constituent Upazilas (Click to view Union Parishads):'}
                  </span>
                  {selectedUpazilaName && (
                    <button
                      type="button"
                      onClick={() => setSelectedUpazilaName(null)}
                      className="text-[10px] text-emerald-600 hover:underline font-semibold"
                    >
                      {language === 'bn' ? 'সংক্ষেপ করুন' : 'Collapse'}
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {activeDistrict.upazilas.map((u, uIdx) => {
                    const isSelected = selectedUpazilaName === u;
                    return (
                      <button
                        type="button"
                        key={uIdx}
                        onClick={() => setSelectedUpazilaName(isSelected ? null : u)}
                        className={`px-2.5 py-1 text-xs rounded-lg border transition-all flex items-center gap-1.5 ${
                          isSelected
                            ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm font-bold'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
                        }`}
                      >
                        <span>{u}</span>
                        <span
                          className={`text-[9px] px-1 py-0.2 rounded font-semibold ${
                            isSelected
                              ? 'bg-emerald-700 text-emerald-100'
                              : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {language === 'bn' ? 'ইউনিয়ন' : 'Unions'}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Expanded Unions of Selected Upazila */}
                {selectedUpazilaName && (
                  <div className="mt-3 p-3.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 animate-fadeIn">
                    <div className="flex items-center justify-between mb-2 pb-2 border-b border-emerald-200/60 dark:border-emerald-900/60">
                      <div className="flex items-center gap-1.5">
                        <Building2 className="w-4 h-4 text-emerald-600" />
                        <h4 className="font-extrabold text-xs text-emerald-900 dark:text-emerald-200">
                          {selectedUpazilaName} {language === 'bn' ? 'উপজেলার অধীনস্থ সকল ইউনিয়ন পরিষদ' : 'All Union Parishads'}{' '}
                          <span className="text-[11px] font-normal opacity-85">
                            ({unionsOfSelectedUpazila.length} {language === 'bn' ? 'টি পরিষদ' : 'unions'})
                          </span>
                        </h4>
                      </div>

                      {onNavigateToLocations && (
                        <button
                          type="button"
                          onClick={onNavigateToLocations}
                          className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 hover:underline flex items-center gap-1"
                        >
                          <span>{language === 'bn' ? 'সম্পূর্ণ ডাটাবেজে দেখুন' : 'Full Database'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </div>

                    {unionsOfSelectedUpazila.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs max-h-56 overflow-y-auto pr-1">
                        {unionsOfSelectedUpazila.map((un) => (
                          <div
                            key={un.id}
                            className="p-2 rounded-lg bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-emerald-900/60 shadow-2xs hover:border-emerald-400 transition"
                          >
                            <div className="font-bold text-slate-900 dark:text-white line-clamp-1">
                              {language === 'bn' ? un.nameBn : un.nameEn}
                            </div>
                            <div className="text-[10px] text-slate-500 font-mono mt-0.5 flex items-center justify-between">
                              <span>BBS: {un.bbsGeocode || 'N/A'}</span>
                              <span className="text-emerald-600 dark:text-emerald-400 font-sans font-semibold">
                                {language === 'bn' ? 'ইউনিয়ন পরিষদ' : 'Union'}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 italic">
                        {language === 'bn'
                          ? 'এই উপজেলার ইউনিয়ন তথ্য প্রস্তুত হচ্ছে...'
                          : 'Loading union parishad details...'}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>
          ) : currentDivision ? (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? currentDivision.nameBn : currentDivision.nameEn} {language === 'bn' ? 'বিভাগীয় সারসংক্ষেপ' : 'Division Overview'}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'ডানপাশের তালিকা অথবা ম্যাপ থেকে যেকোনো জেলায় ক্লিক করে বিস্তারিত তথ্য ও স্থানাঙ্ক পর্যবেক্ষণ করুন।'
                  : 'Click any district in the side list or on the map pins to zoom and view full coordinates.'}
              </p>
            </div>
          ) : null}
        </div>

        {/* Districts & Upazilas Hierarchy Explorer (Span 1) */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm flex flex-col h-[540px]">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center justify-between">
              <span>{language === 'bn' ? 'জেলা তালিকা (ম্যাপে ক্লিক করুন)' : 'Districts (Click to Pin on Map)'}</span>
              <span className="text-xs text-emerald-600 font-semibold">{filteredDistricts.length}</span>
            </h3>

            {/* Filter Districts Search */}
            <div className="relative mt-2">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'bn' ? 'জেলা বা উপজেলা খুঁজুন...' : 'Filter district or upazila...'}
                className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Districts List */}
          <div className="overflow-y-auto flex-1 divide-y divide-slate-100 dark:divide-slate-800 py-1 pr-1">
            {filteredDistricts.map((dst) => {
              const isSelected = selectedDistrictId === dst.id;
              return (
                <div
                  key={dst.id}
                  onClick={() => {
                    setSelectedDistrictId(dst.id);
                    setSelectedDivisionId(dst.divisionId);
                  }}
                  className={`p-3 rounded-xl transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                        {isSelected && <span className="w-2 h-2 rounded-full bg-[#F42A41]" />}
                        <span>{language === 'bn' ? dst.nameBn : dst.nameEn}</span>
                        <span className="text-slate-400 font-normal">
                          ({language === 'bn' ? dst.nameEn : dst.nameBn})
                        </span>
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {language === 'bn' ? 'জনসংখ্যা:' : 'Pop:'} {dst.population2022.toLocaleString()} ·{' '}
                        {dst.upazilas.length} {language === 'bn' ? 'উপজেলা' : 'Upazilas'}
                      </p>
                    </div>

                    <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                      <span>{isSelected ? (language === 'bn' ? 'ম্যাপে দৃশ্যমান' : 'Focused') : (language === 'bn' ? 'ম্যাপে দেখুন' : 'View')}</span>
                      <ChevronRight
                        className={`w-3.5 h-3.5 transition-transform ${
                          isSelected ? 'rotate-90' : ''
                        }`}
                      />
                    </div>
                  </div>

                  {/* Expanded Upazilas list when selected */}
                  {isSelected && (
                    <div className="mt-3 pt-3 border-t border-emerald-200 dark:border-emerald-900/50 text-xs">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {language === 'bn' ? 'উপজেলাসমূহ:' : 'Upazilas:'}
                        </span>
                        <a
                          href={dst.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-600 hover:underline flex items-center gap-1 text-[11px]"
                        >
                          <span>{language === 'bn' ? 'জেলা বাতায়ন' : 'Portal'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {dst.upazilas.map((u, uIdx) => (
                          <span
                            key={uIdx}
                            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-2 py-0.5 rounded text-[11px] text-slate-700 dark:text-slate-300"
                          >
                            {u}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
