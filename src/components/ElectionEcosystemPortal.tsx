import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck2,
  FileText,
  Filter,
  Gavel,
  History,
  Landmark,
  MailCheck,
  MapPin,
  Scale,
  Search,
  ShieldCheck,
  Users,
  Vote,
  Wrench,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { DISTRICTS, DIVISIONS } from '../data/bangladeshData';
import { PARLIAMENT_SEATS_2026 } from '../data/representativeData';
import { OFFICIAL_GAZETTES } from '../data/governmentElectionData';
import {
  ELECTION_TYPES_CATALOG,
  POSTAL_VOTING_PROVISIONS,
} from '../data/electionEcosystemData';
import {
  ElectionDatasetResultBadge,
} from './elections/ElectionStatusHelper';
import {
  ByElectionLifecycleStatus,
  ByElectionRegistryRecord,
  CandidateBallotStatus,
  CandidateMasterProfile,
  EcosystemElectionTypeCode,
  ElectionMasterRecord,
  LocalElectionRecord,
  PoliticalPartyProfile,
} from '../types/electionEcosystemTypes';
import { Language, UserRole } from '../types';
import {
  ElectionEcosystemDataset,
  electionsApiService,
  FALLBACK_ECOSYSTEM_DATASET,
} from '../services/electionsApiService';
import { ElectionAdminPanel } from './elections/ElectionAdminPanel';
import { trackClick } from '../services/analyticsService';

interface ElectionEcosystemPortalProps {
  language: Language;
  userRole: UserRole;
  currentPath: string;
  onNavigatePath: (path: string) => void;
  onNavigateTab: (tab: string) => void;
}

type EcosystemSection =
  | 'overview'
  | 'national_2026'
  | 'results'
  | 'parties'
  | 'constituencies'
  | 'candidates'
  | 'districts'
  | 'referendum'
  | 'affidavits'
  | 'by_elections'
  | 'local'
  | 'postal_voting'
  | 'expenditure'
  | 'schedule'
  | 'disputes'
  | 'history'
  | 'gazettes'
  | 'notices'
  | 'admin';

interface ParsedElectionRoute {
  section: EcosystemSection;
  slug?: string;
  year?: number;
  localType?: LocalElectionRecord['bodyType'];
}

export function parseElectionPath(pathname: string): ParsedElectionRoute {
  const clean = pathname.replace(/\/+$/, '') || '/elections';
  if (clean === '/elections' || clean === '/elections/national') {
    return { section: clean === '/elections/national' ? 'national_2026' : 'overview' };
  }
  if (clean === '/elections/2026') return { section: 'national_2026' };
  if (clean === '/elections/2026/results') return { section: 'results' };
  if (clean === '/elections/2026/parties') return { section: 'parties' };
  if (clean === '/elections/2026/constituencies') return { section: 'constituencies' };
  if (clean === '/elections/2026/candidates') return { section: 'candidates' };
  if (clean === '/elections/2026/districts') return { section: 'districts' };
  if (clean === '/elections/2026/referendum') return { section: 'referendum' };
  if (clean === '/elections/2026/affidavits') return { section: 'affidavits' };
  if (clean === '/elections/2026/by-elections') return { section: 'by_elections' };
  if (clean === '/elections/2026/local') return { section: 'local' };
  if (clean === '/elections/2026/postal-voting') return { section: 'postal_voting' };
  if (clean === '/elections/gazettes') return { section: 'gazettes' };
  if (clean === '/elections/notices') return { section: 'notices' };
  if (clean === '/elections/history') return { section: 'history' };

  const historyYearMatch = clean.match(/^\/elections\/history\/(\d{4})$/);
  if (historyYearMatch) {
    return { section: 'history', year: parseInt(historyYearMatch[1], 10) };
  }

  if (clean === '/elections/candidates') return { section: 'candidates' };
  const candSlug = clean.match(/^\/elections\/candidates\/([^/]+)$/);
  if (candSlug) return { section: 'candidates', slug: decodeURIComponent(candSlug[1]) };

  const partySlug = clean.match(/^\/elections\/parties\/([^/]+)$/);
  if (partySlug) return { section: 'parties', slug: decodeURIComponent(partySlug[1]) };

  const constSlug = clean.match(/^\/elections\/constituencies\/([^/]+)$/);
  if (constSlug) return { section: 'constituencies', slug: decodeURIComponent(constSlug[1]) };

  if (clean === '/elections/by-elections') return { section: 'by_elections' };
  const bySlug = clean.match(/^\/elections\/(?:2026\/)?by-elections\/([^/]+)$/);
  if (bySlug) return { section: 'by_elections', slug: decodeURIComponent(bySlug[1]) };

  if (clean === '/elections/local') return { section: 'local' };
  const localType = clean.match(/^\/elections\/local\/([^/]+)$/);
  if (localType) {
    return {
      section: 'local',
      localType: localType[1] as LocalElectionRecord['bodyType'],
    };
  }

  return { section: 'overview' };
}

export const ElectionEcosystemPortal: React.FC<ElectionEcosystemPortalProps> = ({
  language,
  userRole,
  currentPath,
  onNavigatePath,
  onNavigateTab,
}) => {
  const [dataset, setDataset] = useState<ElectionEcosystemDataset>(FALLBACK_ECOSYSTEM_DATASET);
  const [isLiveBackend, setIsLiveBackend] = useState<boolean>(false);

  const parsedRoute = useMemo(() => parseElectionPath(currentPath), [currentPath]);
  const [activeSection, setActiveSection] = useState<EcosystemSection>(parsedRoute.section);

  // Selected entity drill-down states synchronized with URL path slugs
  const [selectedCandidateSlug, setSelectedCandidateSlug] = useState<string | null>(
    parsedRoute.section === 'candidates' && parsedRoute.slug ? parsedRoute.slug : null
  );
  const [selectedPartySlug, setSelectedPartySlug] = useState<string | null>(
    parsedRoute.section === 'parties' && parsedRoute.slug ? parsedRoute.slug : null
  );
  const [selectedConstituencySlug, setSelectedConstituencySlug] = useState<string | null>(
    parsedRoute.section === 'constituencies' && parsedRoute.slug ? parsedRoute.slug : null
  );
  const [selectedByElectionSlug, setSelectedByElectionSlug] = useState<string | null>(
    parsedRoute.section === 'by_elections' && parsedRoute.slug ? parsedRoute.slug : null
  );
  const [selectedHistoryYear, setSelectedHistoryYear] = useState<number | null>(
    parsedRoute.year ?? null
  );
  const [selectedLocalType, setSelectedLocalType] = useState<LocalElectionRecord['bodyType'] | 'all'>(
    parsedRoute.localType || 'all'
  );

  // Interactive Filters & Pagination
  const [globalQuery, setGlobalQuery] = useState('');
  const [divisionFilter, setDivisionFilter] = useState('all');
  const [districtFilter, setDistrictFilter] = useState('all');
  const [electionTypeFilter, setElectionTypeFilter] = useState<EcosystemElectionTypeCode | 'all'>('all');
  const [candidateStatusFilter, setCandidateStatusFilter] = useState<CandidateBallotStatus | 'all'>('all');
  const [byElectionStatusFilter, setByElectionStatusFilter] = useState<ByElectionLifecycleStatus | 'all'>('all');
  const [seatPage, setSeatPage] = useState(1);
  const SEATS_PER_PAGE = 24;

  // Comparison years in History archive
  const [compareYearA, setCompareYearA] = useState<number>(2026);
  const [compareYearB, setCompareYearB] = useState<number>(2008);

  // Load live backend dataset
  useEffect(() => {
    electionsApiService.fetchEcosystem().then(({ dataset: d, isLiveBackend: live }) => {
      setDataset(d);
      setIsLiveBackend(live);
    });
  }, []);

  // Sync component view whenever browser URL / currentPath changes
  useEffect(() => {
    setActiveSection(parsedRoute.section);
    setSelectedCandidateSlug(parsedRoute.section === 'candidates' ? parsedRoute.slug || null : null);
    setSelectedPartySlug(parsedRoute.section === 'parties' ? parsedRoute.slug || null : null);
    setSelectedConstituencySlug(
      parsedRoute.section === 'constituencies' ? parsedRoute.slug || null : null
    );
    setSelectedByElectionSlug(
      parsedRoute.section === 'by_elections' ? parsedRoute.slug || null : null
    );
    setSelectedHistoryYear(parsedRoute.year ?? null);
    if (parsedRoute.localType) setSelectedLocalType(parsedRoute.localType);
  }, [parsedRoute]);

  // Update SEO document title per sub-route
  useEffect(() => {
    const baseTitle = 'ONEBD — Bangladesh Election Ecosystem';
    if (selectedCandidateSlug) {
      const c = dataset.candidates.find((x) => x.slug === selectedCandidateSlug);
      if (c) document.title = `${c.nameEn} (${c.nameBn}) | ${baseTitle}`;
      return;
    }
    if (selectedByElectionSlug) {
      const b = dataset.byElections.find((x) => x.slug === selectedByElectionSlug);
      if (b) document.title = `${b.electionNameEn} | ${baseTitle}`;
      return;
    }
    if (selectedPartySlug) {
      const p = dataset.parties.find((x) => x.slug === selectedPartySlug);
      if (p) document.title = `${p.nameEn} | ${baseTitle}`;
      return;
    }
    document.title = `${baseTitle} (/elections)`;
  }, [selectedCandidateSlug, selectedByElectionSlug, selectedPartySlug, dataset]);

  const go = (section: EcosystemSection, urlPath: string) => {
    setActiveSection(section);
    onNavigatePath(urlPath);
    trackClick(`elections.nav.${section}`, 'elections', urlPath);
  };

  // Filtered 300 Constituencies
  const filteredSeats = useMemo(() => {
    const q = globalQuery.toLowerCase().trim();
    return PARLIAMENT_SEATS_2026.filter((seat) => {
      if (divisionFilter !== 'all' && seat.divisionBn !== divisionFilter) return false;
      if (districtFilter !== 'all' && seat.districtBn !== districtFilter) return false;
      if (q) {
        return (
          seat.nameBn.toLowerCase().includes(q) ||
          seat.nameEn.toLowerCase().includes(q) ||
          seat.districtBn.toLowerCase().includes(q) ||
          seat.coveredAreasBn.toLowerCase().includes(q) ||
          String(seat.constituencyNo || '') === q
        );
      }
      return true;
    });
  }, [divisionFilter, districtFilter, globalQuery]);

  const totalSeatPages = Math.max(1, Math.ceil(filteredSeats.length / SEATS_PER_PAGE));
  const pagedSeats = filteredSeats.slice((seatPage - 1) * SEATS_PER_PAGE, seatPage * SEATS_PER_PAGE);

  // Filtered Elections
  const filteredElections = useMemo(() => {
    const q = globalQuery.toLowerCase().trim();
    return dataset.elections.filter((e) => {
      if (electionTypeFilter !== 'all' && e.typeCode !== electionTypeFilter) return false;
      if (selectedHistoryYear && e.year !== selectedHistoryYear) return false;
      if (q) {
        return (
          e.titleBn.toLowerCase().includes(q) ||
          e.titleEn.toLowerCase().includes(q) ||
          String(e.year).includes(q)
        );
      }
      return true;
    });
  }, [dataset.elections, electionTypeFilter, selectedHistoryYear, globalQuery]);

  // Filtered By-Elections
  const filteredByElections = useMemo(() => {
    const q = globalQuery.toLowerCase().trim();
    return dataset.byElections.filter((b) => {
      if (byElectionStatusFilter !== 'all' && b.currentStatus !== byElectionStatusFilter) return false;
      if (divisionFilter !== 'all' && b.divisionBn !== divisionFilter) return false;
      if (districtFilter !== 'all' && b.districtBn !== districtFilter) return false;
      if (q) {
        return (
          b.electionNameBn.toLowerCase().includes(q) ||
          b.electionNameEn.toLowerCase().includes(q) ||
          b.districtBn.toLowerCase().includes(q) ||
          (b.winnerNameBn || '').toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [dataset.byElections, byElectionStatusFilter, divisionFilter, districtFilter, globalQuery]);

  // Filtered Participations / Candidates
  const filteredParticipations = useMemo(() => {
    const q = globalQuery.toLowerCase().trim();
    return dataset.participations.filter((p) => {
      if (candidateStatusFilter !== 'all' && p.winningStatus !== candidateStatusFilter) return false;
      if (divisionFilter !== 'all' && p.divisionBn !== divisionFilter) return false;
      if (districtFilter !== 'all' && p.districtBn !== districtFilter) return false;
      if (q) {
        const cand = dataset.candidates.find((c) => c.id === p.candidateId);
        return (
          p.constituencyNameBn.toLowerCase().includes(q) ||
          p.partyNameBn.toLowerCase().includes(q) ||
          (cand?.nameBn.toLowerCase().includes(q) ?? false) ||
          (cand?.nameEn.toLowerCase().includes(q) ?? false)
        );
      }
      return true;
    });
  }, [dataset.participations, dataset.candidates, candidateStatusFilter, divisionFilter, districtFilter, globalQuery]);

  // Selected Detail Entities
  const activeCandidate: CandidateMasterProfile | null = useMemo(
    () => (selectedCandidateSlug ? dataset.candidates.find((c) => c.slug === selectedCandidateSlug) || null : null),
    [selectedCandidateSlug, dataset.candidates]
  );

  const activeParty: PoliticalPartyProfile | null = useMemo(
    () => (selectedPartySlug ? dataset.parties.find((p) => p.slug === selectedPartySlug) || null : null),
    [selectedPartySlug, dataset.parties]
  );

  const activeByElection: ByElectionRegistryRecord | null = useMemo(
    () => (selectedByElectionSlug ? dataset.byElections.find((b) => b.slug === selectedByElectionSlug) || null : null),
    [selectedByElectionSlug, dataset.byElections]
  );

  const activeConstituency = useMemo(
    () =>
      selectedConstituencySlug
        ? PARLIAMENT_SEATS_2026.find(
            (s) =>
              s.id === selectedConstituencySlug ||
              String(s.constituencyNo) === selectedConstituencySlug ||
              s.constituencyEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').includes(selectedConstituencySlug.toLowerCase())
          ) || null
        : null,
    [selectedConstituencySlug]
  );

  const election2026 = dataset.elections.find((e) => e.id === 'elec-2026-nat') || dataset.elections[0];
  const referendum2026 = dataset.referendums.find((r) => r.year === 2026);

  // District counts across 64 districts
  const districtSeatSummary = useMemo(() => {
    return DISTRICTS.map((dist) => {
      const seats = PARLIAMENT_SEATS_2026.filter(
        (s) => s.districtBn === dist.nameBn || s.districtEn.toLowerCase() === dist.nameEn.toLowerCase()
      );
      const byCount = dataset.byElections.filter((b) => b.districtBn === dist.nameBn).length;
      const divObj = DIVISIONS.find((dv) => dv.id === dist.divisionId);
      return {
        district: dist,
        divisionNameBn: divObj?.nameBn || '',
        seatCount: seats.length,
        byElectionCount: byCount,
        seats,
      };
    }).filter((d) => {
      if (divisionFilter !== 'all' && d.divisionNameBn !== divisionFilter) return false;
      if (globalQuery.trim()) {
        const q = globalQuery.toLowerCase().trim();
        return (
          d.district.nameBn.toLowerCase().includes(q) ||
          d.district.nameEn.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [divisionFilter, globalQuery, dataset.byElections]);

  const navButtons: { id: EcosystemSection; path: string; bn: string; en: string }[] = [
    { id: 'overview', path: '/elections', bn: 'নির্বাচন ড্যাশবোর্ড', en: 'Dashboard' },
    { id: 'national_2026', path: '/elections/2026', bn: 'জাতীয় নির্বাচন ২০২৬', en: 'National 2026' },
    { id: 'results', path: '/elections/2026/results', bn: 'ফলাফল', en: 'Results' },
    { id: 'by_elections', path: '/elections/by-elections', bn: 'উপনির্বাচন', en: 'By-Elections' },
    { id: 'candidates', path: '/elections/candidates', bn: 'সকল প্রার্থী', en: 'Candidates' },
    { id: 'parties', path: '/elections/2026/parties', bn: 'রাজনৈতিক দল', en: 'Parties' },
    { id: 'constituencies', path: '/elections/2026/constituencies', bn: '৩০০ আসন', en: '300 Seats' },
    { id: 'districts', path: '/elections/2026/districts', bn: '৬৪ জেলা ম্যাপ', en: 'Districts' },
    { id: 'referendum', path: '/elections/2026/referendum', bn: 'গণভোট', en: 'Referendum' },
    { id: 'affidavits', path: '/elections/2026/affidavits', bn: 'হলফনামা ও ব্যয়', en: 'Affidavits' },
    { id: 'local', path: '/elections/local', bn: 'স্থানীয় নির্বাচন', en: 'Local Polls' },
    { id: 'postal_voting', path: '/elections/2026/postal-voting', bn: 'পোস্টাল ভোট', en: 'Postal Voting' },
    { id: 'history', path: '/elections/history', bn: 'ইতিহাস (১৯৭৩–২০২৬)', en: 'History 1973+' },
    { id: 'gazettes', path: '/elections/gazettes', bn: 'গেজেট ও নোটিশ', en: 'Gazettes & Notices' },
    { id: 'admin', path: '/elections', bn: 'অ্যাডমিন ও CSV', en: 'Admin & CSV' },
  ];

  return (
    <div className="space-y-6">
      {/* Top Portal Header */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
              <Vote className="w-4 h-4 shrink-0" />
              <span>ONEBD /elections</span>
              <span aria-hidden="true">·</span>
              <span>{language === 'bn' ? 'বাংলাদেশ কেন্দ্রীয় নির্বাচন আর্কাইভ (১৯৭৩–২০২৬)' : 'Complete Bangladesh Election Archive (1973–2026)'}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-500 dark:text-slate-400 font-normal">
                {isLiveBackend
                  ? language === 'bn'
                    ? 'লাইভ ডাটাবেজ সংযুক্ত'
                    : 'Connected to Live API'
                  : language === 'bn'
                  ? 'যাচাইকৃত আর্কাইভ মোড'
                  : 'Verified Archive'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              {language === 'bn'
                ? 'বাংলাদেশ নির্বাচন, উপনির্বাচন, প্রার্থী ও ফলাফল ইকোসিস্টেম'
                : 'Bangladesh Complete Election, By-Election & Candidate Ecosystem'}
            </h1>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'bn'
                ? 'জাতীয় সংসদ নির্বাচন (৩০০ সাধারণ ও ৫০ সংরক্ষিত আসন), উপনির্বাচন, গণভোট, সিটি কর্পোরেশন, পৌরসভা, উপজেলা ও ইউনিয়ন নির্বাচন, প্রার্থীর হলফনামা ও ১৯৭৩ সাল থেকে ঐতিহাসিক ফলাফল আর্কাইভ।'
                : 'Unified verifiable registry covering National Parliamentary Elections, By-Elections, Referendums, Local Government elections, central Candidate profiles, Affidavits, Political Parties, and 1973–2026 archives.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigateTab('gov-election')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Landmark className="w-3.5 h-3.5 text-[#006A4E]" />
              <span>{language === 'bn' ? 'সরকার ও সংসদ ডিরেক্টরি' : 'Gov & Parliament Directory'}</span>
            </button>
            <a
              href="https://ecs.gov.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-semibold transition-colors"
            >
              <span>{language === 'bn' ? 'নির্বাচন কমিশন (ecs.gov.bd)' : 'ECS Official Portal'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Navigation Strip */}
        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-x-auto scrollbar-none">
            {navButtons.map((tab) => {
              const isActive = activeSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => go(tab.id, tab.path)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg whitespace-nowrap transition-colors min-h-[38px] ${
                    isActive
                      ? 'bg-white dark:bg-slate-900 text-[#006A4E] dark:text-emerald-400 font-bold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {language === 'bn' ? tab.bn : tab.en}
                </button>
              );
            })}
          </div>
        </div>

        {/* Global Search & Division Filter Bar */}
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <div className="sm:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={globalQuery}
              onChange={(e) => {
                setGlobalQuery(e.target.value);
                setSeatPage(1);
              }}
              placeholder={
                language === 'bn'
                  ? 'প্রার্থী, আসন (যেমন: ঠাকুরগাঁও-১), দল, জেলা বা বছর খুঁজুন...'
                  : 'Search candidate, constituency, party, district, or year...'
              }
              className="w-full min-h-[40px] pl-9 pr-3 py-2 text-base sm:text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#006A4E]"
            />
          </div>

          <div className="sm:col-span-3">
            <select
              value={divisionFilter}
              onChange={(e) => {
                setDivisionFilter(e.target.value);
                setDistrictFilter('all');
                setSeatPage(1);
              }}
              className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              aria-label="Filter by division"
            >
              <option value="all">{language === 'bn' ? 'সকল বিভাগ (৮টি)' : 'All Divisions (8)'}</option>
              {DIVISIONS.map((div) => (
                <option key={div.id} value={div.nameBn}>
                  {language === 'bn' ? `${div.nameBn} বিভাগ` : `${div.nameEn} Division`}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-3">
            <select
              value={districtFilter}
              onChange={(e) => {
                setDistrictFilter(e.target.value);
                setSeatPage(1);
              }}
              className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
              aria-label="Filter by district"
            >
              <option value="all">{language === 'bn' ? 'সকল জেলা (৬৪টি)' : 'All Districts (64)'}</option>
              {DISTRICTS.map((dist) => (
                <option key={dist.id} value={dist.nameBn}>
                  {language === 'bn' ? dist.nameBn : dist.nameEn}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* OVERVIEW DASHBOARD (/elections)                                       */}
      {/* ===================================================================== */}
      {activeSection === 'overview' && (
        <div className="space-y-6">
          {/* Headline KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'bn' ? 'সাধারণ ও সংরক্ষিত আসন' : 'Parliamentary Seats'}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
                ৩০০ + ৫০
              </div>
              <div className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1">
                {language === 'bn' ? 'সাধারণ ও সংরক্ষিত নারী আসন' : 'General & Reserved Women Seats'}
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'bn' ? '২০২৬ জাতীয় নির্বাচন ও গণভোট উপস্থিতি' : '2026 Turnout (Parliament & Referendum)'}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
                60.26%
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {language === 'bn' ? 'সূত্র: ইসি ও প্রকাশিত প্রতিবেদন' : 'Declared & Media Verified'}
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'bn' ? 'উপনির্বাচন রেজিস্ট্রি' : 'By-Election Registry'}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
                {dataset.byElections.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {language === 'bn' ? 'ঠাকুরগাঁও-১ (২৯ অক্টো ২০২৬) সহ' : 'Including Thakurgaon-1 (Oct 29, 2026)'}
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                {language === 'bn' ? 'নির্বাচনী ইতিহাস আর্কাইভ' : 'Election History Span'}
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 tabular-nums">
                1973–2026
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                {language === 'bn' ? '১১টি সাংবিধানিক ও স্থানীয় ধরন' : 'All 11 Constitutional & Local Types'}
              </div>
            </div>
          </div>

          {/* 2026 National Election Seat Distribution + Featured By-Election */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="text-xs text-slate-500">
                    {language === 'bn' ? 'ত্রয়োদশ জাতীয় সংসদ · ফেব্রুয়ারি ২০২৬' : '13th National Parliament · 2026'}
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? 'দলভিত্তিক আসন বিন্যাস ও ফলাফল সারসংক্ষেপ' : '2026 Parliamentary Seat Breakdown'}
                  </h2>
                </div>
                <button
                  onClick={() => go('national_2026', '/elections/2026')}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline"
                >
                  <span>{language === 'bn' ? 'পূর্ণাঙ্গ ২০২৬ হাব' : 'Open 2026 Hub'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {election2026?.partySeatSummary && (
                <div className="mt-4 space-y-4">
                  <div className="h-52 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={election2026.partySeatSummary}
                        layout="vertical"
                        margin={{ top: 4, right: 24, left: 10, bottom: 4 }}
                      >
                        <XAxis type="number" tick={{ fontSize: 11 }} />
                        <YAxis
                          type="category"
                          dataKey="partyNameEn"
                          width={145}
                          tick={{ fontSize: 11 }}
                        />
                        <Tooltip />
                        <Bar dataKey="seatsWon" radius={[0, 6, 6, 0]}>
                          {election2026.partySeatSummary.map((entry) => (
                            <Cell key={entry.partyId} fill={entry.colorHex} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    {election2026.partySeatSummary.map((p) => (
                      <div key={p.partyId} className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-100 dark:border-slate-800">
                        <div className="text-[11px] text-slate-500 truncate">{language === 'bn' ? p.partyNameBn : p.partyNameEn}</div>
                        <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums mt-0.5">
                          {p.seatsWon} {language === 'bn' ? 'আসন' : 'seats'}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Featured Recent By-Election: Thakurgaon-1 (29 Oct 2026) */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <div className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
                      {language === 'bn' ? 'উপনির্বাচন আর্কাইভ · ২৯ অক্টোবর ২০২৬' : 'By-Election Spotlight · 29 Oct 2026'}
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {language === 'bn' ? 'ঠাকুরগাঁও-১ সংসদীয় উপনির্বাচন' : 'Thakurgaon-1 By-Election'}
                    </h2>
                  </div>
                  <ElectionDatasetResultBadge level="unofficial_media" language={language} />
                </div>

                {dataset.byElections[0] && (
                  <div className="mt-3 space-y-3 text-xs">
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {dataset.byElections[0].vacancyReasonBn}
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
                      <span>{language === 'bn' ? 'ভোটকেন্দ্র: ১৮৫' : 'Centres: 185'}</span>
                      <span>·</span>
                      <span className="tabular-nums">{language === 'bn' ? 'উপস্থিতি: ৬৪.৮১%' : 'Turnout: 64.81%'}</span>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden">
                      {dataset.byElections[0].candidates.slice(0, 3).map((c) => (
                        <div key={c.candidateId} className="px-3 py-2 flex items-center justify-between gap-2 bg-slate-50/50 dark:bg-slate-800/30">
                          <div className="min-w-0">
                            <div className="font-semibold text-slate-900 dark:text-white truncate">{c.nameBn}</div>
                            <div className="text-[11px] text-slate-500">{c.partyBn}</div>
                          </div>
                          <div className="font-mono font-bold text-slate-900 dark:text-white tabular-nums shrink-0">
                            {c.votes?.toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                onClick={() => {
                  setSelectedByElectionSlug('thakurgaon-1');
                  go('by_elections', '/elections/by-elections/thakurgaon-1');
                }}
                className="mt-4 w-full min-h-[40px] flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
              >
                <span>{language === 'bn' ? 'সকল প্রার্থী, তফসিল ও তথ্যসূত্র দেখুন' : 'View Full Schedule, Candidates & Sources'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* All 11 Supported Election Types Directory */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? 'বাংলাদেশ নির্বাচন কমিশন পরিচালিত সকল ১১ ধরনের নির্বাচন'
                  : 'All 11 Legally Recognized Bangladesh Election Categories'}
              </h2>
              <span className="text-xs text-slate-500">
                {language === 'bn' ? 'যেকোনোটিতে ক্লিক করে ফিল্টার করুন' : 'Select any type to filter'}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ELECTION_TYPES_CATALOG.map((t) => (
                <button
                  key={t.code}
                  onClick={() => {
                    setElectionTypeFilter(t.code);
                    if (
                      t.code === 'city_corporation' ||
                      t.code === 'municipality' ||
                      t.code === 'upazila_parishad' ||
                      t.code === 'union_parishad' ||
                      t.code === 'district_council'
                    ) {
                      setSelectedLocalType(t.code);
                      go('local', `/elections/local/${t.code}`);
                    } else if (t.code === 'parliamentary_by_election') {
                      go('by_elections', '/elections/by-elections');
                    } else if (t.code === 'national_referendum') {
                      go('referendum', '/elections/2026/referendum');
                    } else {
                      go('history', '/elections/history');
                    }
                  }}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#006A4E] dark:hover:border-emerald-600 text-left transition-colors bg-slate-50/40 dark:bg-slate-950/40"
                >
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? t.nameBn : t.nameEn}
                  </div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                    {language === 'bn' ? t.scopeBn : t.scopeEn}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1.5">{t.legalBasisBn}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* NATIONAL ELECTION 2026 HUB (/elections/2026 & /elections/national)    */}
      {/* ===================================================================== */}
      {activeSection === 'national_2026' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                  {language === 'bn' ? 'ত্রয়োদশ জাতীয় সংসদ নির্বাচন ২০২৬ · পূর্ণাঙ্গ মডিউল' : '13th National Parliamentary Election 2026'}
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {language === 'bn' ? '২০২৬ জাতীয় নির্বাচনের ১৪টি বিভাগ ও উপাত্ত' : 'All 14 Sections of National Election 2026'}
                </h2>
              </div>
              <ElectionDatasetResultBadge level="declared" language={language} />
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
              {[
                { labelBn: 'ফলাফল ও দলীয় আসন', labelEn: 'Results', sec: 'results' as EcosystemSection, path: '/elections/2026/results' },
                { labelBn: 'রাজনৈতিক দলসমূহ', labelEn: 'Political Parties', sec: 'parties' as EcosystemSection, path: '/elections/2026/parties' },
                { labelBn: '৩০০ সংসদীয় আসন', labelEn: '300 Constituencies', sec: 'constituencies' as EcosystemSection, path: '/elections/2026/constituencies' },
                { labelBn: 'সকল প্রার্থী তালিকা', labelEn: 'All Candidates', sec: 'candidates' as EcosystemSection, path: '/elections/2026/candidates' },
                { labelBn: 'জেলাভিত্তিক ফলাফল (৬৪)', labelEn: 'District Results', sec: 'districts' as EcosystemSection, path: '/elections/2026/districts' },
                { labelBn: 'জাতীয় গণভোট ২০২৬', labelEn: 'Referendum 2026', sec: 'referendum' as EcosystemSection, path: '/elections/2026/referendum' },
                { labelBn: 'প্রার্থীর হলফনামা', labelEn: 'Affidavits', sec: 'affidavits' as EcosystemSection, path: '/elections/2026/affidavits' },
                { labelBn: 'নির্বাচনী ব্যয় বিবরণী', labelEn: 'Expenditure', sec: 'expenditure' as EcosystemSection, path: '/elections/2026/affidavits' },
                { labelBn: 'পোস্টাল ভোটিং গাইড', labelEn: 'Postal Voting', sec: 'postal_voting' as EcosystemSection, path: '/elections/2026/postal-voting' },
                { labelBn: '২০২৬ উপনির্বাচন', labelEn: '2026 By-Elections', sec: 'by_elections' as EcosystemSection, path: '/elections/2026/by-elections' },
                { labelBn: 'স্থানীয় নির্বাচন ২০২৬', labelEn: 'Local Elections', sec: 'local' as EcosystemSection, path: '/elections/2026/local' },
                { labelBn: 'নির্বাচনী তফসিল', labelEn: 'Schedule', sec: 'schedule' as EcosystemSection, path: '/elections/2026' },
                { labelBn: 'নির্বাচনী বিরোধ ও পিটিশন', labelEn: 'Disputes', sec: 'disputes' as EcosystemSection, path: '/elections/notices' },
                { labelBn: 'গেজেট ও সরকারি নথি', labelEn: 'Gazettes & Docs', sec: 'gazettes' as EcosystemSection, path: '/elections/gazettes' },
              ].map((tile) => (
                <button
                  key={tile.labelEn}
                  onClick={() => go(tile.sec, tile.path)}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#006A4E] text-left bg-slate-50/50 dark:bg-slate-800/40 transition-colors"
                >
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? tile.labelBn : tile.labelEn}
                  </div>
                  <div className="text-[11px] text-[#006A4E] dark:text-emerald-400 mt-1 flex items-center gap-1">
                    <span>{language === 'bn' ? 'প্রবেশ করুন' : 'Open'}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>
              ))}
            </div>

            {/* Embedded 2026 Schedule Timeline */}
            {election2026?.schedules && (
              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                  {language === 'bn' ? 'ত্রয়োদশ সংসদ নির্বাচন ২০২৬ — তফসিল টাইমলাইন' : '13th Parliament 2026 Schedule Milestones'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
                  {election2026.schedules.map((m) => (
                    <div key={m.stageCode} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50">
                      <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-400 tabular-nums">{m.date}</div>
                      <div className="text-xs font-semibold text-slate-900 dark:text-white mt-1">
                        {language === 'bn' ? m.labelBn : m.labelEn}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* RESULTS VIEW (/elections/2026/results)                                */}
      {/* ===================================================================== */}
      {activeSection === 'results' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'নির্বাচনী ফলাফল ও যাচাই স্তরবিন্যাস' : 'Election Results & Verification Tiers'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'bn'
                  ? 'সাময়িক (Provisional), অনানুষ্ঠানিক সংবাদমাধ্যম (Unofficial Media), ঘোষিত (Declared) এবং গেজেটেড (Gazetted) ফলাফল স্পষ্টভাবে পৃথক রাখা হয়েছে।'
                  : 'Provisional, Unofficial Media, Declared, and Official Gazetted results are strictly separated.'}
              </p>
            </div>
            <a
              href="https://ecs.gov.bd/en/category/Bd2026"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline"
            >
              <span>ECS 2026 Official Results</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="space-y-3">
            {dataset.elections.slice(0, 6).map((el) => (
              <div key={el.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span className="tabular-nums font-semibold text-slate-800 dark:text-slate-200">{el.year}</span>
                    <span>·</span>
                    <span>{el.votingDate}</span>
                    <span>·</span>
                    <ElectionDatasetResultBadge level={el.resultStatus} language={language} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? el.titleBn : el.titleEn}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? el.summaryBn : el.summaryEn}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  {el.turnoutPct !== undefined && (
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {el.turnoutPct}%
                    </div>
                  )}
                  <div className="text-[11px] text-slate-500">
                    {el.totalSeatsOrOffices} {language === 'bn' ? 'টি আসন/পদ' : 'seats/offices'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* BY-ELECTIONS REGISTRY (/elections/by-elections & /:slug)              */}
      {/* ===================================================================== */}
      {activeSection === 'by_elections' && (
        <div className="space-y-5">
          {activeByElection ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
              <button
                onClick={() => {
                  setSelectedByElectionSlug(null);
                  go('by_elections', '/elections/by-elections');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'সকল উপনির্বাচনে ফিরে যান' : 'Back to By-Election Registry'}</span>
              </button>

              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                    <span>{activeByElection.constituencyNameBn}</span>
                    <span>·</span>
                    <span>{activeByElection.districtBn}, {activeByElection.divisionBn}</span>
                    <span>·</span>
                    <ElectionDatasetResultBadge level={activeByElection.resultStatus} language={language} />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    {language === 'bn' ? activeByElection.electionNameBn : activeByElection.electionNameEn}
                  </h2>
                </div>
                <span className="text-xs font-semibold text-[#006A4E] dark:text-emerald-400">
                  {activeByElection.currentStatus}
                </span>
              </div>

              {/* Vacancy & Schedule Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'পূর্ববর্তী সংসদ সদস্য' : 'Previous MP / Holder'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{activeByElection.previousHolderBn}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'শূন্য হওয়ার তারিখ ও কারণ' : 'Vacancy Date & Reason'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{activeByElection.vacancyDate} — {activeByElection.vacancyReasonBn}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'ভোটগ্রহণের তারিখ ও কেন্দ্র' : 'Voting Date & Centres'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                    {activeByElection.votingDate} · {activeByElection.pollingCentresCount || '—'} {language === 'bn' ? 'টি কেন্দ্র' : 'centres'}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'ভোটার উপস্থিতি ও গেজেট' : 'Turnout & Gazette'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                    {activeByElection.turnoutPct ? `${activeByElection.turnoutPct}%` : '—'} · {activeByElection.gazettePublicationRef || 'Pending'}
                  </div>
                </div>
              </div>

              {/* Complete Schedule Stages */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5">
                  {language === 'bn' ? 'নির্বাচনী তফসিল ধাপসমূহ' : 'By-Election Schedule Stages'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2 text-[11px]">
                  {[
                    { kBn: 'ঘোষণা', d: activeByElection.announcementDate },
                    { kBn: 'মনোনয়ন শেষ', d: activeByElection.nominationDeadline },
                    { kBn: 'বাছাই', d: activeByElection.scrutinyDate },
                    { kBn: 'আপিল শেষ', d: activeByElection.appealDeadline },
                    { kBn: 'প্রত্যাহার শেষ', d: activeByElection.withdrawalDeadline },
                    { kBn: 'প্রতীক বরাদ্দ', d: activeByElection.symbolAllocationDate },
                    { kBn: 'ভোটগ্রহণ', d: activeByElection.votingDate },
                    { kBn: 'গণনা', d: activeByElection.countingDate },
                  ].map((st) => (
                    <div key={st.kBn} className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                      <div className="text-slate-500">{st.kBn}</div>
                      <div className="font-mono font-semibold text-slate-900 dark:text-white mt-0.5 tabular-nums">{st.d}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Candidate Vote Breakdown Table */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? 'প্রতিদ্বন্দ্বী প্রার্থীদের প্রাপ্ত ভোট ও ফলাফল' : 'Candidate Vote Breakdown'}
                  </h3>
                  <span className="text-xs text-slate-500">{activeByElection.sourceNoteBn}</span>
                </div>

                <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300">
                      <tr>
                        <th className="px-4 py-3 font-semibold">{language === 'bn' ? 'প্রার্থী' : 'Candidate'}</th>
                        <th className="px-4 py-3 font-semibold">{language === 'bn' ? 'দল ও প্রতীক' : 'Party & Symbol'}</th>
                        <th className="px-4 py-3 font-semibold text-right">{language === 'bn' ? 'প্রাপ্ত ভোট' : 'Votes'}</th>
                        <th className="px-4 py-3 font-semibold text-right">{language === 'bn' ? 'হার' : '%'}</th>
                        <th className="px-4 py-3 font-semibold">{language === 'bn' ? 'অবস্থান' : 'Status'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {activeByElection.candidates.map((c) => (
                        <tr key={c.candidateId} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                          <td className="px-4 py-3 font-semibold text-slate-900 dark:text-white">
                            {c.nameBn}
                            <div className="text-[11px] font-normal text-slate-500">{c.nameEn}</div>
                          </td>
                          <td className="px-4 py-3 text-slate-700 dark:text-slate-300">
                            {c.partyBn} · {c.symbolBn}
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                            {c.votes !== undefined ? c.votes.toLocaleString() : '—'}
                          </td>
                          <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-600 dark:text-slate-400">
                            {c.votePct !== undefined ? `${c.votePct}%` : '—'}
                          </td>
                          <td className="px-4 py-3 font-semibold">
                            <span className={c.ballotStatus === 'winner' ? 'text-[#006A4E] dark:text-emerald-400' : 'text-slate-500'}>
                              {c.ballotStatus === 'winner'
                                ? language === 'bn' ? 'বিজয়ী' : 'Winner'
                                : language === 'bn' ? 'প্রতিদ্বন্দ্বী' : 'Contested'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="mt-3 flex flex-wrap gap-3 text-xs">
                  {activeByElection.sourceLinks.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#006A4E] dark:text-emerald-400 hover:underline font-medium"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? 'স্থায়ী উপনির্বাচন রেজিস্ট্রি (By-Elections)' : 'Permanent By-Election Registry'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {language === 'bn'
                      ? 'শূন্য আসন, তফসিল, প্রার্থী, ফলাফল ও গেজেট অবস্থা'
                      : 'Constituency vacancies, schedules, candidates, results, and gazettes'}
                  </p>
                </div>

                <select
                  value={byElectionStatusFilter}
                  onChange={(e) => setByElectionStatusFilter(e.target.value as any)}
                  className="min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                >
                  <option value="all">{language === 'bn' ? 'সকল অবস্থা' : 'All Statuses'}</option>
                  {['Scheduled', 'Nomination Open', 'Scrutiny', 'Withdrawal', 'Voting', 'Counting', 'Result Published', 'Gazette Published', 'Cancelled', 'Postponed'].map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredByElections.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#006A4E] transition-colors space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#006A4E] dark:text-emerald-400">{b.constituencyNameBn}</span>
                      <ElectionDatasetResultBadge level={b.resultStatus} language={language} />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {language === 'bn' ? b.electionNameBn : b.electionNameEn}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{b.vacancyReasonBn}</p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500 tabular-nums">
                      <span>{language === 'bn' ? 'ভোট:' : 'Vote:'} {b.votingDate}</span>
                      <span>·</span>
                      <span>{language === 'bn' ? 'বিজয়ী:' : 'Winner:'} {b.winnerNameBn || '—'}</span>
                      <span>·</span>
                      <span>{b.currentStatus}</span>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedByElectionSlug(b.slug);
                        go('by_elections', `/elections/by-elections/${b.slug}`);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline pt-1"
                    >
                      <span>{language === 'bn' ? 'বিস্তারিত ফলাফল ও তফসিল' : 'Inspect Details & Schedule'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* COMPLETE CANDIDATE DIRECTORY (/elections/candidates & /:slug)         */}
      {/* ===================================================================== */}
      {activeSection === 'candidates' && (
        <div className="space-y-5">
          {activeCandidate ? (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
              <button
                onClick={() => {
                  setSelectedCandidateSlug(null);
                  go('candidates', '/elections/candidates');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'সকল প্রার্থীর তালিকায় ফিরে যান' : 'Back to Candidate Directory'}</span>
              </button>

              <div className="pb-4 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                    ID: {activeCandidate.id} · {activeCandidate.homeDistrictBn}
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                    {activeCandidate.nameBn} ({activeCandidate.nameEn})
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{activeCandidate.biographyBn}</p>
                </div>

                {activeCandidate.linkedParliamentSeatNo && (
                  <button
                    onClick={() => onNavigateTab('gov-election')}
                    className="shrink-0 min-h-[40px] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    {language === 'bn'
                      ? `আসন নং ${activeCandidate.linkedParliamentSeatNo} (সংসদ ডিরেক্টরি)`
                      : `Seat ${activeCandidate.linkedParliamentSeatNo} in Parliament`}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'শিক্ষাগত যোগ্যতা' : 'Education'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{activeCandidate.educationBn}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'পেশা' : 'Occupation'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{activeCandidate.occupationBn}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'নিজ জেলা' : 'Home District'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{activeCandidate.homeDistrictBn}</div>
                </div>
              </div>

              {/* Multi-election Participation History */}
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5">
                  {language === 'bn' ? 'পূর্ববর্তী ও বর্তমান সকল নির্বাচনে অংশগ্রহণের ইতিহাস' : 'Historical Election Participation Record'}
                </h3>
                <div className="space-y-2.5">
                  {dataset.participations
                    .filter((p) => p.candidateId === activeCandidate.id)
                    .map((p) => (
                      <div key={p.id} className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            {p.electionTitleBn} · {p.constituencyNameBn}
                          </div>
                          <div className="text-slate-500 mt-0.5">
                            {p.partyNameBn} ({p.symbolBn}) · Ballot: {p.finalBallotStatus}
                          </div>
                        </div>
                        <div className="text-right tabular-nums">
                          <div className="font-bold text-slate-900 dark:text-white">
                            {p.voteCount !== undefined ? `${p.voteCount.toLocaleString()} ভোট` : p.winningStatus}
                          </div>
                          <ElectionDatasetResultBadge level={p.resultStatus} language={language} />
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Linked Affidavit */}
              {dataset.affidavits
                .filter((a) => a.candidateId === activeCandidate.id)
                .map((aff) => (
                  <div key={aff.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {language === 'bn' ? 'অফিশিয়াল হলফনামা ও ব্যয় বিবরণী' : 'Official Affidavit Disclosure'}
                      </span>
                      <a
                        href={aff.officialDocumentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#006A4E] dark:text-emerald-400 hover:underline font-semibold"
                      >
                        <span>ECS Affidavit Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">
                      {aff.annualIncomeBn} · {aff.movableAssetsBn} · {aff.electionExpenseLimitBn}
                    </p>
                  </div>
                ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'bn' ? 'কেন্দ্রীয় প্রার্থী ডিরেক্টরি' : 'Central Candidate Directory'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {language === 'bn'
                      ? 'বিজয়ী, পরাজিত, স্বতন্ত্র, মনোনয়ন বাতিল ও প্রত্যাহারকৃত প্রার্থী আলাদা স্ট্যাটাসসহ'
                      : 'Separately tracks Winners, Defeated, Independents, Rejected & Withdrawn nominees'}
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto scrollbar-none">
                  {[
                    { id: 'all', bn: 'সকল', en: 'All' },
                    { id: 'winner', bn: 'বিজয়ী', en: 'Winners' },
                    { id: 'defeated', bn: 'পরাজিত', en: 'Defeated' },
                    { id: 'independent', bn: 'স্বতন্ত্র', en: 'Independent' },
                    { id: 'rejected', bn: 'বাতিল', en: 'Rejected' },
                    { id: 'withdrawn', bn: 'প্রত্যাহার', en: 'Withdrawn' },
                  ].map((st) => (
                    <button
                      key={st.id}
                      onClick={() => setCandidateStatusFilter(st.id as any)}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                        candidateStatusFilter === st.id
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-semibold'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {language === 'bn' ? st.bn : st.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredParticipations.map((p) => {
                  const cand = dataset.candidates.find((c) => c.id === p.candidateId);
                  if (!cand) return null;
                  const canShowVotes = p.finalBallotStatus !== 'rejected' && p.finalBallotStatus !== 'withdrawn';
                  return (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#006A4E] transition-colors flex flex-col justify-between gap-2"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                          <span>{p.electionTitleBn}</span>
                          <ElectionDatasetResultBadge level={p.resultStatus} language={language} />
                        </div>
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                          {cand.nameBn}
                        </h3>
                        <div className="text-xs text-slate-600 dark:text-slate-400">
                          {p.constituencyNameBn} · {p.partyNameBn} ({p.symbolBn})
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                        <span className="font-mono font-bold tabular-nums text-slate-800 dark:text-slate-200">
                          {canShowVotes && p.voteCount !== undefined
                            ? `${p.voteCount.toLocaleString()} ভোট (${p.votePercentage ?? '—'}%)`
                            : p.winningStatus}
                        </span>
                        <button
                          onClick={() => {
                            setSelectedCandidateSlug(cand.slug);
                            go('candidates', `/elections/candidates/${cand.slug}`);
                          }}
                          className="font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline"
                        >
                          {language === 'bn' ? 'প্রোফাইল দেখুন →' : 'Profile →'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* POLITICAL PARTIES (/elections/2026/parties & /parties/:slug)          */}
      {/* ===================================================================== */}
      {activeSection === 'parties' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
          {activeParty ? (
            <div className="space-y-4">
              <button
                onClick={() => {
                  setSelectedPartySlug(null);
                  go('parties', '/elections/2026/parties');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'সকল রাজনৈতিক দলে ফিরুন' : 'All Political Parties'}</span>
              </button>

              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="text-xs text-slate-500">
                  {activeParty.partyCode} · {activeParty.registrationNo}
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {activeParty.nameBn} ({activeParty.nameEn})
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'নির্বাচনী প্রতীক' : 'Electoral Symbol'}</div>
                  <div className="font-bold text-slate-900 dark:text-white mt-0.5">{activeParty.symbolBn} ({activeParty.symbolEn})</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'দলীয় প্রধান / মহাসচিব' : 'Leadership'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{activeParty.presidentOrChiefBn} · {activeParty.secretaryGeneralBn}</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'ঐতিহাসিক পূর্বনাম' : 'Historical Names'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-0.5">{activeParty.historicalNamesBn.join(', ')}</div>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400">
                {activeParty.electionsParticipatedSummaryBn} — {activeParty.centralOfficeBn}
              </p>
            </div>
          ) : (
            <>
              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'নিবন্ধিত ও ঐতিহাসিক রাজনৈতিক দল ডাটাবেজ' : 'Political Party Database'}
                </h2>
                <p className="text-xs text-slate-500">
                  {language === 'bn'
                    ? 'ইসি নিবন্ধন, প্রতীক, নেতৃত্ব, ঐতিহাসিক নাম ও নির্বাচনের তারিখভিত্তিক দলীয় অংশগ্রহণ'
                    : 'EC registration, symbols, leadership, historical names & dated parliamentary representation'}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {dataset.parties.map((party) => (
                  <div key={party.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 flex flex-col justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span>{party.symbolBn}</span>
                        <span className="tabular-nums">{party.foundedYear}</span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">{party.nameBn}</h3>
                      <div className="text-xs text-slate-500">{party.presidentOrChiefBn}</div>
                      {party.seatsIn2026Parliament !== undefined && (
                        <div className="text-xs font-bold text-[#006A4E] dark:text-emerald-400 tabular-nums pt-1">
                          ২০২৬ সংসদীয় আসন: {party.seatsIn2026Parliament} টি
                        </div>
                      )}
                    </div>
                    <button
                      onClick={() => {
                        setSelectedPartySlug(party.slug);
                        go('parties', `/elections/parties/${party.slug}`);
                      }}
                      className="text-left text-xs font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline pt-2"
                    >
                      {language === 'bn' ? 'বিস্তারিত দলীয় প্রোফাইল →' : 'View Party Profile →'}
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 300 CONSTITUENCIES EXPLORER (/elections/2026/constituencies & /:slug) */}
      {/* ===================================================================== */}
      {activeSection === 'constituencies' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          {activeConstituency ? (
            <div className="space-y-4">
              <button
                onClick={() => {
                  setSelectedConstituencySlug(null);
                  go('constituencies', '/elections/2026/constituencies');
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? '৩০০ আসনের তালিকায় ফিরুন' : 'All 300 Constituencies'}</span>
              </button>

              <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold">
                  আসন নং {activeConstituency.constituencyNo} · {activeConstituency.districtBn}, {activeConstituency.divisionBn} বিভাগ
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                  {activeConstituency.constituencyBn} ({activeConstituency.constituencyEn})
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'অন্তর্ভুক্ত এলাকা (সীমানা)' : 'Constituency Boundary Areas'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-1">{activeConstituency.coveredAreasBn}</div>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-slate-500">{language === 'bn' ? 'কার্যালয় ও রিটার্নিং যোগাযোগ' : 'Office & Contact'}</div>
                  <div className="font-semibold text-slate-900 dark:text-white mt-1">
                    {activeConstituency.officeAddressBn} · {activeConstituency.phone}
                  </div>
                </div>
              </div>

              {/* Linked By-Elections or Candidates for this seat */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'এই আসনের নির্বাচন ও উপনির্বাচন রেকর্ড' : 'Linked Elections & By-Elections'}
                </h3>
                {dataset.byElections
                  .filter((b) => b.constituencyNo === activeConstituency.constituencyNo)
                  .map((b) => (
                    <div key={b.id} className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs">
                      <span>{b.electionNameBn} ({b.votingDate})</span>
                      <button
                        onClick={() => {
                          setSelectedByElectionSlug(b.slug);
                          go('by_elections', `/elections/by-elections/${b.slug}`);
                        }}
                        className="font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline"
                      >
                        বিস্তারিত →
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                    {language === 'bn'
                      ? `৩০০ সংসদীয় আসন এক্সপ্লোরার (${filteredSeats.length}টি প্রদর্শিত)`
                      : `300 Parliamentary Constituencies (${filteredSeats.length})`}
                  </h2>
                </div>
                <div className="text-xs text-slate-500 tabular-nums">
                  পৃষ্ঠা {seatPage} / {totalSeatPages}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {pagedSeats.map((seat) => (
                  <button
                    key={seat.id}
                    onClick={() => {
                      setSelectedConstituencySlug(seat.id);
                      go('constituencies', `/elections/constituencies/${seat.id}`);
                    }}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-[#006A4E] text-left transition-colors"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <span className="tabular-nums font-semibold text-[#006A4E] dark:text-emerald-400">
                        আসন #{seat.constituencyNo}
                      </span>
                      <span>{seat.districtBn} · {seat.divisionBn}</span>
                    </div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                      {seat.constituencyBn}
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-400 truncate mt-1">
                      {seat.coveredAreasBn}
                    </div>
                  </button>
                ))}
              </div>

              {totalSeatPages > 1 && (
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <button
                    disabled={seatPage <= 1}
                    onClick={() => setSeatPage((p) => Math.max(1, p - 1))}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
                  >
                    {language === 'bn' ? 'পূর্ববর্তী' : 'Previous'}
                  </button>
                  <button
                    disabled={seatPage >= totalSeatPages}
                    onClick={() => setSeatPage((p) => Math.min(totalSeatPages, p + 1))}
                    className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40"
                  >
                    {language === 'bn' ? 'পরবর্তী' : 'Next'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* 64 DISTRICTS RESULTS MATRIX (/elections/2026/districts)               */}
      {/* ===================================================================== */}
      {activeSection === 'districts' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {language === 'bn' ? '৬৪ জেলাভিত্তিক নির্বাচনী আসন ও ফলাফল মানচিত্র' : '64-District Constituency & Results Explorer'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {districtSeatSummary.map((item) => (
              <div
                key={item.district.id}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5"
              >
                <div className="flex items-center justify-between text-[11px] text-slate-500">
                  <span>{item.divisionNameBn} বিভাগ</span>
                  <span className="tabular-nums font-bold text-[#006A4E] dark:text-emerald-400">
                    {item.seatCount} আসন
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? item.district.nameBn : item.district.nameEn}
                </div>
                <button
                  onClick={() => {
                    setDistrictFilter(item.district.nameBn);
                    go('constituencies', '/elections/2026/constituencies');
                  }}
                  className="text-xs font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline"
                >
                  {language === 'bn' ? 'আসনসমূহ দেখুন →' : 'View Seats →'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* REFERENDUMS (/elections/2026/referendum)                              */}
      {/* ===================================================================== */}
      {activeSection === 'referendum' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {language === 'bn' ? 'জাতীয় গণভোট আর্কাইভ (১৯৭৭–২০২৬)' : 'National Referendums Registry (1977–2026)'}
            </h2>
          </div>

          <div className="space-y-3">
            {dataset.referendums.map((ref) => (
              <div key={ref.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="tabular-nums font-semibold">{ref.votingDate}</span>
                  <ElectionDatasetResultBadge level={ref.resultStatus} language={language} />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? ref.titleBn : ref.titleEn}
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-300">{ref.questionBn}</p>
                <div className="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-400 tabular-nums pt-1">
                  {ref.turnoutPct !== undefined && <span>উপস্থিতি: <strong>{ref.turnoutPct}%</strong></span>}
                  {ref.yesPct !== undefined && <span>হ্যাঁ: <strong>{ref.yesPct}%</strong></span>}
                  {ref.noPct !== undefined && <span>না: <strong>{ref.noPct}%</strong></span>}
                </div>
                <p className="text-xs text-emerald-700 dark:text-emerald-400">{ref.officialOutcomeBn}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* AFFIDAVITS & EXPENDITURE (/elections/2026/affidavits)                 */}
      {/* ===================================================================== */}
      {(activeSection === 'affidavits' || activeSection === 'expenditure') && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="pb-3 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? 'প্রার্থীদের হলফনামা, সম্পদ ও নির্বাচনী ব্যয় সিস্টেম'
                  : 'Candidate Affidavits, Assets & Election Expenditure System'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {language === 'bn'
                  ? 'কেবলমাত্র বাংলাদেশ নির্বাচন কমিশনে প্রকাশিত আনুষ্ঠানিক নথির তথ্য — কোনো ব্যক্তিগত অনুমান বা অপ্রকাশিত তথ্য প্রদর্শিত হয় না।'
                  : 'Public official affidavit disclosures only — linked directly to Election Commission documents.'}
              </p>
            </div>
            <a
              href="https://ecs.gov.bd/en/category/candidates%2B2026"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
            >
              <span>ECS Affidavit Archive</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dataset.affidavits.map((aff) => (
              <div key={aff.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">{aff.candidateNameBn}</span>
                  <span className="text-slate-500 tabular-nums">{aff.submissionDate}</span>
                </div>
                <div className="text-emerald-700 dark:text-emerald-400 font-medium">{aff.constituencyNameBn}</div>
                <div className="space-y-1 text-slate-600 dark:text-slate-400 pt-1">
                  <div><strong>শিক্ষা ও পেশা:</strong> {aff.educationDeclaredBn} · {aff.professionDeclaredBn}</div>
                  <div><strong>আয় ও আয়কর:</strong> {aff.annualIncomeBn} · {aff.taxPaidBn}</div>
                  <div><strong>অস্থাবর ও স্থাবর সম্পদ:</strong> {aff.movableAssetsBn} · {aff.immovableAssetsBn}</div>
                  <div><strong>দায়-দেনা/ঋণ:</strong> {aff.liabilitiesAndLoansBn}</div>
                  <div><strong>নির্বাচনী ব্যয়সীমা:</strong> {aff.electionExpenseLimitBn}</div>
                  <div><strong>মামলা সংক্রান্ত ঘোষণা:</strong> {aff.criminalCaseDisclosureBn}</div>
                </div>
                <a
                  href={aff.officialDocumentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#006A4E] dark:text-emerald-400 hover:underline font-semibold pt-1"
                >
                  <span>মূল হলফনামা নথি দেখুন (ecs.gov.bd)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* LOCAL ELECTIONS DATABASE (/elections/local)                           */}
      {/* ===================================================================== */}
      {activeSection === 'local' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? 'স্থানীয় সরকার নির্বাচন ডাটাবেজ (জাতীয় সংসদ থেকে পৃথক)'
                  : 'Local Government Election Database (Separate from MPs)'}
              </h2>
              <p className="text-xs text-slate-500">
                {language === 'bn'
                  ? 'সিটি কর্পোরেশন, পৌরসভা, উপজেলা পরিষদ, ইউনিয়ন পরিষদ ও জেলা পরিষদ নির্বাচন'
                  : 'City Corporation, Municipality, Upazila, Union Parishad & District Council Elections'}
              </p>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto scrollbar-none">
              {[
                { id: 'all', bn: 'সকল', en: 'All' },
                { id: 'city_corporation', bn: 'সিটি কর্পোরেশন', en: 'City Corp' },
                { id: 'municipality', bn: 'পৌরসভা', en: 'Municipality' },
                { id: 'upazila_parishad', bn: 'উপজেলা', en: 'Upazila' },
                { id: 'union_parishad', bn: 'ইউনিয়ন', en: 'Union' },
                { id: 'district_council', bn: 'জেলা পরিষদ', en: 'District Council' },
              ].map((lt) => (
                <button
                  key={lt.id}
                  onClick={() => {
                    setSelectedLocalType(lt.id as any);
                    onNavigatePath(lt.id === 'all' ? '/elections/local' : `/elections/local/${lt.id}`);
                  }}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap ${
                    selectedLocalType === lt.id
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-semibold'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {language === 'bn' ? lt.bn : lt.en}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dataset.localElections
              .filter((le) => selectedLocalType === 'all' || le.bodyType === selectedLocalType)
              .filter((le) => divisionFilter === 'all' || le.divisionBn === divisionFilter)
              .map((le) => (
                <div key={le.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-slate-500">
                    <span>{le.officeRoleBn} · {le.districtBn}, {le.divisionBn}</span>
                    <span className="tabular-nums font-semibold">{le.electionYear}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">{le.bodyNameBn}</h3>
                  <div className="text-slate-700 dark:text-slate-300 font-medium">{le.officeholderNameBn}</div>
                  <div className="text-slate-500">{le.wardOrAreaBn} · মেয়াদ: {le.termStart} — {le.termEnd}</div>
                  {le.hasByElectionHistory && le.byElectionNoteBn && (
                    <div className="text-amber-700 dark:text-amber-400 pt-1">{le.byElectionNoteBn}</div>
                  )}
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* POSTAL VOTING (/elections/2026/postal-voting)                         */}
      {/* ===================================================================== */}
      {activeSection === 'postal_voting' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {language === 'bn' ? POSTAL_VOTING_PROVISIONS.titleBn : POSTAL_VOTING_PROVISIONS.titleEn}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">যোগ্য ভোটার শ্রেণি (RPO বিধান)</h3>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                {POSTAL_VOTING_PROVISIONS.eligibilityGroupsBn.map((g) => (
                  <li key={g}>{g}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white">আবেদন ও ভোট প্রদানের ধাপ</h3>
              <ul className="space-y-1.5 text-slate-600 dark:text-slate-300">
                {POSTAL_VOTING_PROVISIONS.applicationProcessBn.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* HISTORY 1973–2026 & COMPARISON (/elections/history & /:year)          */}
      {/* ===================================================================== */}
      {activeSection === 'history' && (
        <div className="space-y-5">
          {/* Year Comparison Box */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn'
                  ? '১৯৭৩–২০২৬ ঐতিহাসিক নির্বাচন আর্কাইভ ও বছর তুলনা'
                  : 'Election History (1973–2026) & Year-by-Year Comparison'}
              </h2>
              {selectedHistoryYear && (
                <button
                  onClick={() => {
                    setSelectedHistoryYear(null);
                    go('history', '/elections/history');
                  }}
                  className="text-xs font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline"
                >
                  {language === 'bn' ? 'সকল বছর দেখুন' : 'Show All Years'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[compareYearA, compareYearB].map((yr, i) => {
                const rec = dataset.elections.find((e) => e.year === yr && e.typeCode === 'national_parliament') || dataset.elections[0];
                return (
                  <div key={i} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-500">
                        {i === 0 ? 'নির্বাচন তুলনা কলাম ১' : 'নির্বাচন তুলনা কলাম ২'}
                      </span>
                      <select
                        value={yr}
                        onChange={(e) => (i === 0 ? setCompareYearA(Number(e.target.value)) : setCompareYearB(Number(e.target.value)))}
                        className="min-h-[36px] px-2.5 py-1 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      >
                        {[2026, 2024, 2018, 2014, 2008, 2001, 1996, 1991, 1986, 1979, 1973].map((y) => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </select>
                    </div>
                    {rec && (
                      <>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">{rec.titleBn}</div>
                        <div className="text-slate-600 dark:text-slate-400 tabular-nums">
                          তারিখ: {rec.votingDate} · উপস্থিতি: {rec.turnoutPct ?? '—'}% · আসন: {rec.totalSeatsOrOffices}
                        </div>
                        <p className="text-slate-500">{rec.summaryBn}</p>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl">
              {filteredElections.map((el) => (
                <div key={el.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white">{el.titleBn}</div>
                    <div className="text-slate-500 mt-0.5 tabular-nums">
                      {el.votingDate} · {el.geographicalScopeBn} · Turnout: {el.turnoutPct ? `${el.turnoutPct}%` : 'Verified Archive'}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedHistoryYear(el.year);
                      go('history', `/elections/history/${el.year}`);
                    }}
                    className="self-start sm:self-center font-semibold text-[#006A4E] dark:text-emerald-400 hover:underline shrink-0"
                  >
                    {el.year} আর্কাইভ →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* GAZETTES, NOTICES & DISPUTES (/elections/gazettes & /notices)         */}
      {/* ===================================================================== */}
      {(activeSection === 'gazettes' || activeSection === 'notices' || activeSection === 'disputes' || activeSection === 'schedule') && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
              {language === 'bn' ? 'নির্বাচনী নোটিশ, গেজেট ও আইনি বিরোধ' : 'Election Gazettes, Notices & Disputes'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dataset.notices.map((n) => (
                <div key={n.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                  <div className="text-slate-500 tabular-nums">{n.publishedDate} · {n.memoNo}</div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{n.titleBn}</div>
                  <p className="text-slate-600 dark:text-slate-400">{n.summaryBn}</p>
                  <a href={n.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#006A4E] dark:text-emerald-400 hover:underline font-semibold">
                    <span>অফিশিয়াল পোর্টাল</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}

              {OFFICIAL_GAZETTES.filter((g) => g.category === 'election_order' || g.category === 'delimitation').map((g) => (
                <div key={g.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1.5 text-xs">
                  <div className="text-slate-500 tabular-nums">{g.publishedDate} · {g.memoNumber}</div>
                  <div className="font-bold text-sm text-slate-900 dark:text-white">{g.titleBn}</div>
                  <p className="text-slate-600 dark:text-slate-400">{g.summaryBn}</p>
                  <a href={g.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#006A4E] dark:text-emerald-400 hover:underline font-semibold">
                    <span>BGPress / ECS গেজেট</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2.5">
              {language === 'bn' ? 'নির্বাচনী বিরোধ ও ট্রাইব্যুনাল আবেদন' : 'Election Disputes & Tribunals'}
            </h3>
            {dataset.disputes.map((d) => (
              <div key={d.id} className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-slate-900 dark:text-white">{d.caseReference}</span>
                  <span className="text-amber-700 dark:text-amber-400">{d.status}</span>
                </div>
                <div className="text-slate-500">{d.forumBn} · {d.filingDate}</div>
                <p className="text-slate-600 dark:text-slate-400">{d.summaryBn}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* ADMIN CONTROL PANEL                                                   */}
      {/* ===================================================================== */}
      {activeSection === 'admin' && (
        <ElectionAdminPanel
          language={language}
          dataset={dataset}
          onDatasetUpdated={(next) => setDataset(next)}
        />
      )}
    </div>
  );
};
