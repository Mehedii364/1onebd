import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Search,
  Flag,
  Award,
  Shield,
  PhoneCall,
  MapPin,
  Anchor,
  Compass,
  GraduationCap,
  Building2,
  ExternalLink,
  Copy,
  CheckCircle2,
  Phone,
  Layers,
  Sparkles,
  Droplets,
  Landmark,
} from 'lucide-react';
import {
  BANGLADESH_PORTS,
  BANGLADESH_RIVERS,
  BIR_SRESHTHO_HEROES,
  CONSTITUTIONAL_FRAMEWORKS,
  DETAILED_DISTRICT_PROFILES,
  HIGHER_EDUCATION_INSTITUTES,
  NATIONAL_HOTLINES,
  NATIONAL_MEGA_PROJECTS,
  NATIONAL_SYMBOLS,
  WORLD_HERITAGE_AND_GI,
} from '../data/bangladeshEncyclopediaData';
import { Language } from '../types';

interface BangladeshEncyclopediaProps {
  language: Language;
}

export const BangladeshEncyclopedia: React.FC<BangladeshEncyclopediaProps> = ({ language }) => {
  const [activeSection, setActiveSection] = useState<string>('symbols');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDistrictDivision, setSelectedDistrictDivision] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const SECTIONS = [
    { id: 'symbols', labelBn: 'জাতীয় প্রতীক', labelEn: 'Symbols', icon: Flag, count: NATIONAL_SYMBOLS.length },
    { id: 'heroes', labelBn: '৭ বীরশ্রেষ্ঠ', labelEn: 'Bir Sreshtho', icon: Award, count: BIR_SRESHTHO_HEROES.length },
    { id: 'hotlines', labelBn: 'জাতীয় হটলাইন', labelEn: 'Hotlines', icon: PhoneCall, count: NATIONAL_HOTLINES.length },
    { id: 'districts', labelBn: '৬৪ জেলা প্রোফাইল', labelEn: '64 Districts', icon: MapPin, count: DETAILED_DISTRICT_PROFILES.length },
    { id: 'megaprojects', labelBn: 'মেগা প্রকল্প', labelEn: 'Mega Projects', icon: Landmark, count: NATIONAL_MEGA_PROJECTS.length },
    { id: 'constitution', labelBn: 'সংবিধান ও রাষ্ট্র', labelEn: 'Constitution', icon: Shield, count: CONSTITUTIONAL_FRAMEWORKS.length },
    { id: 'heritage', labelBn: 'ঐতিহ্য ও জিআই', labelEn: 'Heritage & GI', icon: Compass, count: WORLD_HERITAGE_AND_GI.length },
    { id: 'rivers', labelBn: 'নদ-নদী', labelEn: 'Rivers', icon: Droplets, count: BANGLADESH_RIVERS.length },
    { id: 'ports', labelBn: 'বন্দরসমূহ', labelEn: 'Ports', icon: Anchor, count: BANGLADESH_PORTS.length },
    { id: 'universities', labelBn: 'উচ্চশিক্ষা ও ভার্সিটি', labelEn: 'Universities', icon: GraduationCap, count: HIGHER_EDUCATION_INSTITUTES.length },
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Filtered symbols
  const filteredSymbols = useMemo(() => {
    if (!searchQuery.trim()) return NATIONAL_SYMBOLS;
    const q = searchQuery.toLowerCase().trim();
    return NATIONAL_SYMBOLS.filter(
      (s) =>
        s.titleBn.toLowerCase().includes(q) ||
        s.titleEn.toLowerCase().includes(q) ||
        s.descriptionBn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filtered heroes
  const filteredHeroes = useMemo(() => {
    if (!searchQuery.trim()) return BIR_SRESHTHO_HEROES;
    const q = searchQuery.toLowerCase().trim();
    return BIR_SRESHTHO_HEROES.filter(
      (h) =>
        h.nameBn.toLowerCase().includes(q) ||
        h.nameEn.toLowerCase().includes(q) ||
        h.rankAndServiceBn.toLowerCase().includes(q) ||
        h.birthPlaceDistrictBn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filtered hotlines
  const filteredHotlines = useMemo(() => {
    if (!searchQuery.trim()) return NATIONAL_HOTLINES;
    const q = searchQuery.toLowerCase().trim();
    return NATIONAL_HOTLINES.filter(
      (hl) =>
        hl.shortcode.includes(q) ||
        hl.titleBn.toLowerCase().includes(q) ||
        hl.purposeBn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filtered districts
  const filteredDistricts = useMemo(() => {
    let list = DETAILED_DISTRICT_PROFILES;
    if (selectedDistrictDivision !== 'all') {
      list = list.filter((d) => d.divisionId === selectedDistrictDivision);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (d) =>
          d.nameBn.toLowerCase().includes(q) ||
          d.nameEn.toLowerCase().includes(q) ||
          d.headquartersBn.toLowerCase().includes(q) ||
          d.economicSpecialtyBn.toLowerCase().includes(q)
      );
    }
    return list;
  }, [selectedDistrictDivision, searchQuery]);

  // Filtered mega projects
  const filteredMegaProjects = useMemo(() => {
    if (!searchQuery.trim()) return NATIONAL_MEGA_PROJECTS;
    const q = searchQuery.toLowerCase().trim();
    return NATIONAL_MEGA_PROJECTS.filter(
      (mp) =>
        mp.titleBn.toLowerCase().includes(q) ||
        mp.titleEn.toLowerCase().includes(q) ||
        mp.economicImpactBn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filtered constitution
  const filteredConstitution = useMemo(() => {
    if (!searchQuery.trim()) return CONSTITUTIONAL_FRAMEWORKS;
    const q = searchQuery.toLowerCase().trim();
    return CONSTITUTIONAL_FRAMEWORKS.filter(
      (c) =>
        c.titleBn.toLowerCase().includes(q) ||
        c.descriptionBn.toLowerCase().includes(q) ||
        (c.articleReferenceBn && c.articleReferenceBn.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  // Filtered heritage & GI
  const filteredHeritage = useMemo(() => {
    if (!searchQuery.trim()) return WORLD_HERITAGE_AND_GI;
    const q = searchQuery.toLowerCase().trim();
    return WORLD_HERITAGE_AND_GI.filter(
      (h) =>
        h.titleBn.toLowerCase().includes(q) ||
        h.titleEn.toLowerCase().includes(q) ||
        h.districtOrRegionBn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filtered rivers
  const filteredRivers = useMemo(() => {
    if (!searchQuery.trim()) return BANGLADESH_RIVERS;
    const q = searchQuery.toLowerCase().trim();
    return BANGLADESH_RIVERS.filter(
      (r) =>
        r.nameBn.toLowerCase().includes(q) ||
        r.nameEn.toLowerCase().includes(q) ||
        r.originLocationBn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filtered ports
  const filteredPorts = useMemo(() => {
    if (!searchQuery.trim()) return BANGLADESH_PORTS;
    const q = searchQuery.toLowerCase().trim();
    return BANGLADESH_PORTS.filter(
      (p) =>
        p.nameBn.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.districtBn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  // Filtered universities
  const filteredUniversities = useMemo(() => {
    if (!searchQuery.trim()) return HIGHER_EDUCATION_INSTITUTES;
    const q = searchQuery.toLowerCase().trim();
    return HIGHER_EDUCATION_INSTITUTES.filter(
      (u) =>
        u.nameBn.toLowerCase().includes(q) ||
        u.nameEn.toLowerCase().includes(q) ||
        u.shortCode.toLowerCase().includes(q) ||
        u.districtBn.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#006A4E] via-[#004D38] to-[#002B1F] p-6 sm:p-8 text-white overflow-hidden shadow-xl border border-emerald-700/60">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#F42A41]/15 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-bold border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>
              {language === 'bn' ? 'ওয়ানবিডি জাতীয় বিশ্বকোষ ও উপাত্ত ভাণ্ডার' : 'ONEBD National Encyclopedia & Data Vault'}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            {language === 'bn' ? 'বাংলাদেশের সবকিছু এক ঠিকানায় (১০০% ভেরিফায়েড)' : 'Everything of Bangladesh In One Verified Place'}
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-2xl">
            {language === 'bn'
              ? 'জাতীয় প্রতীক, বীরশ্রেষ্ঠদের ইতিহাস, সংবিধান, জরুরি হটলাইন, ৬৪ জেলার ডিসি অফিস ও ভৌগোলিক নির্দেশক (GI) পণ্য, মেগা প্রকল্প এবং পাবলিক বিশ্ববিদ্যালয়ের পূর্ণাঙ্গ অফিশিয়াল তথ্যকোষ।'
              : 'Official national symbols, 7 Bir Sreshtho heroes, constitutional articles, emergency hotlines, 64 districts DC directories, GI products, mega projects, and public universities.'}
          </p>

          {/* Search box */}
          <div className="pt-2 max-w-xl">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'bn'
                    ? 'বিশ্বকোষে খুঁজুন (যেমন: পদ্মা সেতু, ইলিশ, ৯৯৯, গাইবান্ধা, ঢাবি)...'
                    : 'Search encyclopedia (e.g. Padma Bridge, Hilsa, 999, Dhaka University)...'
                }
                className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-white text-slate-800 placeholder-slate-400 text-xs sm:text-sm shadow-md focus:outline-none focus:ring-2 focus:ring-emerald-400"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-3 text-xs text-slate-400 hover:text-slate-600"
                >
                  ক্লিয়ার
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Pills Bar */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {SECTIONS.map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition shrink-0 ${
                isActive
                  ? 'bg-[#006A4E] text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-600'}`} />
              <span>{language === 'bn' ? sec.labelBn : sec.labelEn}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                  isActive ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                }`}
              >
                {sec.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: NATIONAL SYMBOLS */}
      {activeSection === 'symbols' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSymbols.map((sym) => (
            <div
              key={sym.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{sym.titleBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{sym.titleEn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {sym.category}
                </span>
              </div>

              {sym.scientificOrSpecificName && (
                <p className="text-[11px] text-emerald-600 dark:text-emerald-400 italic font-serif">
                  বৈজ্ঞানিক নাম: {sym.scientificOrSpecificName}
                </p>
              )}

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{sym.descriptionBn}</p>

              <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                <span className="font-bold text-[11px] text-slate-700 dark:text-slate-300 block">তাৎপর্য ও পটভূমি:</span>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">{sym.significanceBn}</p>
              </div>

              <div className="space-y-1 pt-1">
                <span className="font-bold text-[11px] text-slate-500 block">গুরুত্বপূর্ণ তথ্য:</span>
                <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-400 text-[11px]">
                  {sym.keyFactsBn.map((fact, idx) => (
                    <li key={idx}>{fact}</li>
                  ))}
                </ul>
              </div>

              {sym.designerOrCreatorBn && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
                  রূপকার / রচয়িতা: {sym.designerOrCreatorBn}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* SECTION 2: 7 BIR SRESHTHO HEROES */}
      {activeSection === 'heroes' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredHeroes.map((hero) => (
            <div
              key={hero.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{hero.nameBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{hero.nameEn}</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                  সেক্টর নং {hero.sectorNo}
                </span>
              </div>

              <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 rounded-xl space-y-1">
                <span className="font-bold text-emerald-900 dark:text-emerald-300">পদবি ও বাহিনী:</span>
                <p className="text-emerald-800 dark:text-emerald-200">{hero.rankAndServiceBn}</p>
              </div>

              <div className="space-y-1 text-slate-600 dark:text-slate-300">
                <p><strong>জন্মস্থান ও তারিখ:</strong> {hero.birthPlaceDistrictBn} ({hero.birthDate})</p>
                <p><strong>শাহাদাতবরণ:</strong> {hero.martyrdomPlaceBn} ({hero.martyrdomDate})</p>
                <p><strong>চিরনিদ্রায় শায়িত:</strong> {hero.restingPlaceBn}</p>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1 text-slate-700 dark:text-slate-300">
                <span className="font-bold block text-slate-900 dark:text-white">বীরত্বগাথা ও আত্মত্যাগ:</span>
                <p className="leading-relaxed">{hero.heroicDeedSummaryBn}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 3: NATIONAL HOTLINES */}
      {activeSection === 'hotlines' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHotlines.map((hl) => (
            <div
              key={hl.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black font-mono text-emerald-600 dark:text-emerald-400">
                    {hl.shortcode}
                  </span>
                  {hl.isTollFree && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                      টোল ফ্রি
                    </span>
                  )}
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold">
                  {hl.category}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{hl.titleBn}</h4>
                <span className="text-slate-400 text-[11px]">{hl.operatingDepartmentBn}</span>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{hl.purposeBn}</p>

              <div className="space-y-0.5 text-[11px] text-slate-500">
                <p>সময়: {hl.serviceHoursBn}</p>
                <p>চার্জ: {hl.chargeInfoBn}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => handleCopy(hl.shortcode, hl.id)}
                  className="text-slate-500 hover:text-slate-700 inline-flex items-center gap-1 font-semibold text-[11px]"
                >
                  {copiedId === hl.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-600">কপি হয়েছে!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>নম্বর কপি</span>
                    </>
                  )}
                </button>

                <a
                  href={hl.directDialUri}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1.5 transition"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>সরাসরি কল করুন</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 4: 64 DISTRICTS DETAILED PROFILE */}
      {activeSection === 'districts' && (
        <div className="space-y-4">
          {/* Division Filter */}
          <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
            <button
              onClick={() => setSelectedDistrictDivision('all')}
              className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                selectedDistrictDivision === 'all'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border'
              }`}
            >
              সকল বিভাগ ({DETAILED_DISTRICT_PROFILES.length})
            </button>
            {['dhaka', 'chittagong', 'rajshahi', 'khulna', 'barisal', 'sylhet', 'rangpur', 'mymensingh'].map((div) => (
              <button
                key={div}
                onClick={() => setSelectedDistrictDivision(div)}
                className={`px-3 py-1.5 rounded-xl font-semibold capitalize whitespace-nowrap transition ${
                  selectedDistrictDivision === div
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border'
                }`}
              >
                {div}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredDistricts.map((dst) => (
              <div
                key={dst.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{dst.nameBn} জেলা</h3>
                    <span className="text-slate-400 text-[11px] font-mono">{dst.nameEn} ({dst.divisionNameBn} বিভাগ)</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600">
                    স্থাপিত: {dst.establishedYear}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px]">
                  <div>
                    <span className="text-slate-400 block">জনসংখ্যা (২০২২):</span>
                    <span className="font-bold font-mono text-slate-800 dark:text-slate-200">
                      {dst.population2022.toLocaleString('bn-BD')}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">আয়তন:</span>
                    <span className="font-bold font-mono text-slate-800 dark:text-slate-200">
                      {dst.areaSqKm.toLocaleString('bn-BD')} বর্গ কিমি
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">সাক্ষরতার হার:</span>
                    <span className="font-bold font-mono text-emerald-600">
                      {dst.literacyRate}%
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">উপজেলা / ইউনিয়ন:</span>
                    <span className="font-bold font-mono text-slate-800 dark:text-slate-200">
                      {dst.upazilaCount} / {dst.unionCount}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px]">
                  <p><strong>অর্থনৈতিক বৈশিষ্ট্য:</strong> {dst.economicSpecialtyBn}</p>
                  <p><strong>প্রধান নদ-নদী:</strong> {dst.majorRivers.join(', ')}</p>
                  <p><strong>ঐতিহ্যবাহী খাবার ও জিআই:</strong> {dst.famousFoodsAndGi.join(', ')}</p>
                  <p><strong>বিখ্যাত ব্যক্তিত্ব:</strong> {dst.prominentPersonalities.join(', ')}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1 text-emerald-600 font-mono font-bold">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{dst.dcOfficeHelpline}</span>
                  </div>
                  <a
                    href={dst.dcWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-bold inline-flex items-center gap-1"
                  >
                    <span>ডিসি পোর্টাল</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 5: MEGA PROJECTS */}
      {activeSection === 'megaprojects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredMegaProjects.map((mp) => (
            <div
              key={mp.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{mp.titleBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{mp.titleEn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                  {mp.sector}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px]">
                <div>
                  <span className="text-slate-400 block">দৈর্ঘ্য / ক্ষমতা:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{mp.lengthOrCapacityBn}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">মোট ব্যয়:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{mp.totalInvestmentCostBn}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">উদ্বোধন:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{mp.inaugurationDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">বাস্তবায়নকারী:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{mp.implementingAgencyBn}</span>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                <strong>অর্থনৈতিক প্রভাব:</strong> {mp.economicImpactBn}
              </p>

              <div>
                <span className="font-bold text-[11px] text-slate-500 block">ইঞ্জিনিয়ারিং সাফল্য:</span>
                <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-400 text-[11px]">
                  {mp.engineeringHighlightsBn.map((h, idx) => (
                    <li key={idx}>{h}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 6: CONSTITUTION */}
      {activeSection === 'constitution' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredConstitution.map((c) => (
            <div
              key={c.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{c.titleBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{c.titleEn}</span>
                </div>
                {c.articleReferenceBn && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                    {c.articleReferenceBn}
                  </span>
                )}
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{c.descriptionBn}</p>

              <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                <span className="font-bold text-[11px] text-slate-700 dark:text-slate-300 block">মূল দায়িত্ব ও সাংবিধানিক বিধান:</span>
                <ul className="list-disc list-inside space-y-0.5 text-slate-600 dark:text-slate-400 text-[11px]">
                  {c.keyResponsibilitiesBn.map((r, idx) => (
                    <li key={idx}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 7: HERITAGE & GI */}
      {activeSection === 'heritage' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHeritage.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{item.titleBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{item.titleEn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {item.category}
                </span>
              </div>

              <p className="text-slate-600 dark:text-slate-300">{item.descriptionBn}</p>

              <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1 text-[11px]">
                <p><strong>স্বীকৃতি সংস্থা:</strong> {item.recognitionBodyBn} ({item.recognitionYear})</p>
                <p><strong>অঞ্চল / জেলা:</strong> {item.districtOrRegionBn}</p>
                {item.certificateOrReferenceNo && (
                  <p className="font-mono text-emerald-600">রেফারেন্স: {item.certificateOrReferenceNo}</p>
                )}
              </div>

              <div className="p-2 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-300 rounded-lg text-[11px]">
                💎 <strong>অনন্যতা:</strong> {item.uniquenessBn}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 8: RIVERS */}
      {activeSection === 'rivers' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRivers.map((r) => (
            <div
              key={r.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{r.nameBn} নদী</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{r.nameEn} River</span>
                </div>
                {r.isTransboundary && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                    আন্তঃসীমান্ত নদী
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2 p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl text-[11px]">
                <div>
                  <span className="text-slate-400 block">বাংলাদেশে দৈর্ঘ্য:</span>
                  <span className="font-bold font-mono text-emerald-600">{r.lengthInBangladeshKm} কিমি</span>
                </div>
                <div>
                  <span className="text-slate-400 block">মোট দৈর্ঘ্য:</span>
                  <span className="font-bold font-mono text-slate-800 dark:text-slate-200">{r.totalLengthKm} কিমি</span>
                </div>
                <div>
                  <span className="text-slate-400 block">উৎপত্তি:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{r.originLocationBn}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">পতন / মিলনস্থল:</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{r.outflowLocationBn}</span>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300">
                <strong>অর্থনৈতিক গুরুত্ব:</strong> {r.economicSignificanceBn}
              </p>
              <p className="text-slate-500 text-[11px]">
                <strong>প্রবাহিত জেলাসমূহ:</strong> {r.districtsTraversed.join(', ')}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* SECTION 9: PORTS */}
      {activeSection === 'ports' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPorts.map((p) => (
            <div
              key={p.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{p.nameBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">{p.nameEn} ({p.districtBn})</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  {p.portType}
                </span>
              </div>

              <div className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px]">
                <p><strong>পরিচালনাকারী কর্তৃপক্ষ:</strong> {p.operatingAuthorityBn}</p>
                <p><strong>বার্ষিক সক্ষমতা:</strong> {p.annualCargoOrPassageCapacityBn}</p>
                {p.connectedBorderOrCountryBn && (
                  <p><strong>সংযুক্ত সীমান্ত / দেশ:</strong> {p.connectedBorderOrCountryBn}</p>
                )}
                <p><strong>গুরুত্ব:</strong> {p.importanceBn}</p>
              </div>

              {p.officialWebsite && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <a
                    href={p.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-700 font-bold inline-flex items-center gap-1"
                  >
                    <span>অফিসিয়াল পোর্টাল</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* SECTION 10: UNIVERSITIES */}
      {activeSection === 'universities' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredUniversities.map((u) => (
            <div
              key={u.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{u.nameBn}</h3>
                  <span className="text-slate-400 text-[11px] font-mono">({u.shortCode}) · স্থাপিত {u.establishedYear}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                  {u.instituteType}
                </span>
              </div>

              <div className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px]">
                <p><strong>ক্যাম্পাস অবস্থান:</strong> {u.campusLocationBn}, {u.districtBn}</p>
                <p><strong>আনুমানিক শিক্ষার্থী:</strong> {u.approxStudentCount.toLocaleString('bn-BD')}+</p>
                <p><strong>উপাচার্য / প্রধান:</strong> {u.viceChancellorOrPrincipalBn}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <a
                  href={u.admissionPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 font-bold hover:underline"
                >
                  ভর্তি পোর্টাল
                </a>
                <a
                  href={u.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-600 hover:text-purple-700 font-bold inline-flex items-center gap-1"
                >
                  <span>অফিসিয়াল ওয়েবসাইট</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
