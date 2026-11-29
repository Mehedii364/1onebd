import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  History,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { Language } from '../../types';
import {
  ByElectionLifecycleStatus,
  EcosystemElectionTypeCode,
  ElectionResultStatusLevel,
} from '../../types/electionEcosystemTypes';
import { ElectionEcosystemDataset, electionsApiService } from '../../services/electionsApiService';

interface ElectionAdminPanelProps {
  language: Language;
  dataset: ElectionEcosystemDataset;
  onDatasetUpdated: (next: ElectionEcosystemDataset) => void;
}

export const ElectionAdminPanel: React.FC<ElectionAdminPanelProps> = ({
  language,
  dataset,
  onDatasetUpdated,
}) => {
  const [sessionState, setSessionState] = useState<{
    checked: boolean;
    authenticated: boolean;
    username?: string;
    role?: string;
  }>({ checked: false, authenticated: false });

  const [loginUsername, setLoginUsername] = useState('admin');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [activeAdminTab, setActiveAdminTab] = useState<'create' | 'verify' | 'csv' | 'audit'>('create');
  const [statusFeedback, setStatusFeedback] = useState<string | null>(null);
  const [errorFeedback, setErrorFeedback] = useState<string | null>(null);

  // Create Election / By-Election Form
  const [entryMode, setEntryMode] = useState<'election' | 'by_election' | 'candidate'>('by_election');
  const [titleBn, setTitleBn] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [constituencyBn, setConstituencyBn] = useState('');
  const [districtBn, setDistrictBn] = useState('');
  const [divisionBn, setDivisionBn] = useState('ঢাকা');
  const [votingDate, setVotingDate] = useState('2026-11-20');
  const [typeCode, setTypeCode] = useState<EcosystemElectionTypeCode>('parliamentary_by_election');
  const [byStatus, setByStatus] = useState<ByElectionLifecycleStatus>('Scheduled');
  const [resultStatus, setResultStatus] = useState<ElectionResultStatusLevel>('provisional');
  const [vacancyReasonBn, setVacancyReasonBn] = useState('');
  const [previousHolderBn, setPreviousHolderBn] = useState('');
  const [sourceUrl, setSourceUrl] = useState('https://ecs.gov.bd/');

  // Bulk CSV Paste State
  const [csvCollection, setCsvCollection] = useState<'elections' | 'candidates'>('candidates');
  const [csvPayload, setCsvPayload] = useState(
    'cand-sample-csv-1,sample-candidate-1,উদাহরণ প্রার্থী (যাচাইকৃত),Verified Candidate Sample,ঢাকা,স্নাতকোত্তর,আইনজীবী'
  );

  useEffect(() => {
    electionsApiService.checkBackendSession().then((res) => {
      setSessionState({ checked: true, ...res });
    });
  }, []);

  const showToast = (msg: string, isErr = false) => {
    if (isErr) {
      setErrorFeedback(msg);
      setStatusFeedback(null);
    } else {
      setStatusFeedback(msg);
      setErrorFeedback(null);
    }
    setTimeout(() => {
      setStatusFeedback(null);
      setErrorFeedback(null);
    }, 5000);
  };

  const handleBackendLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);
    const res = await electionsApiService.loginBackend(loginUsername, loginPassword);
    setIsLoggingIn(false);
    if (!res.ok) {
      setLoginError(res.error || 'Authentication failed');
      return;
    }
    setSessionState({
      checked: true,
      authenticated: true,
      username: loginUsername,
      role: res.role,
    });
    setLoginPassword('');
    showToast(
      language === 'bn'
        ? `অ্যাডমিন সেশন সক্রিয় হয়েছে (${loginUsername})`
        : `Authenticated as ${loginUsername}`
    );
  };

  const handleCreateRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!titleBn.trim()) {
      showToast(language === 'bn' ? 'শিরোনাম বা নাম অবশ্যই দিতে হবে।' : 'Title / Name is required.', true);
      return;
    }

    try {
      const slugBase = (titleEn || titleBn)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || `rec-${Date.now()}`;

      if (entryMode === 'election') {
        const next = await electionsApiService.upsertRecord('elections', {
          id: `elec-custom-${Date.now()}`,
          slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
          typeCode,
          year: Number(votingDate.slice(0, 4)) || 2026,
          titleBn: titleBn.trim(),
          titleEn: titleEn.trim() || titleBn.trim(),
          geographicalScopeBn: districtBn ? `${districtBn}, ${divisionBn}` : divisionBn,
          geographicalScopeEn: districtBn || divisionBn,
          votingDate,
          totalSeatsOrOffices: 1,
          status: byStatus,
          resultStatus,
          summaryBn: vacancyReasonBn || 'নির্বাচন কমিশনের অফিশিয়াল তথ্যসূত্র থেকে সংযোজিত।',
          summaryEn: vacancyReasonBn || 'Added from official Election Commission source.',
          sourceNameBn: 'অ্যাডমিন যাচাইকৃত এন্ট্রি',
          sourceUrl,
          verificationStatus: 'VERIFIED',
        });
        onDatasetUpdated(next);
      } else if (entryMode === 'by_election') {
        const next = await electionsApiService.upsertRecord('byElections', {
          id: `by-custom-${Date.now()}`,
          slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
          electionId: 'elec-2026-nat',
          electionNameBn: titleBn.trim(),
          electionNameEn: titleEn.trim() || titleBn.trim(),
          electionType: 'parliamentary_by_election',
          constituencyNameBn: constituencyBn || titleBn.trim(),
          constituencyNameEn: constituencyBn || titleEn || titleBn.trim(),
          districtBn: districtBn || 'ঢাকা',
          divisionBn,
          previousHolderBn: previousHolderBn || 'পূর্ববর্তী দায়িত্বপ্রাপ্ত প্রতিনিধি',
          previousHolderEn: previousHolderBn || 'Previous Officeholder',
          vacancyDate: votingDate,
          vacancyReasonBn: vacancyReasonBn || 'আসন শূন্য ঘোষণা সংক্রান্ত গেজেট',
          vacancyReasonEn: vacancyReasonBn || 'Constituency vacancy gazette',
          announcementDate: votingDate,
          nominationDeadline: votingDate,
          scrutinyDate: votingDate,
          appealDeadline: votingDate,
          withdrawalDeadline: votingDate,
          symbolAllocationDate: votingDate,
          votingDate,
          countingDate: votingDate,
          resultStatus,
          currentStatus: byStatus,
          candidates: [],
          sourceNoteBn: 'অ্যাডমিন প্যানেল থেকে যাচাইপূর্বক সংযুক্ত।',
          sourceLinks: [{ label: 'Official Source', url: sourceUrl }],
          verificationStatus: 'VERIFIED',
        });
        onDatasetUpdated(next);
      } else {
        const next = await electionsApiService.upsertRecord('candidates', {
          id: `cand-custom-${Date.now()}`,
          slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
          nameBn: titleBn.trim(),
          nameEn: titleEn.trim() || titleBn.trim(),
          biographyBn: vacancyReasonBn || 'অফিশিয়াল হলফনামা ও প্রার্থী তালিকা থেকে সংযুক্ত।',
          biographyEn: vacancyReasonBn || 'Added from official ECS candidate directory.',
          educationBn: 'অফিশিয়াল নথি দ্রষ্টব্য',
          occupationBn: previousHolderBn || 'জনপ্রতিনিধি / প্রার্থী',
          homeDistrictBn: districtBn || 'ঢাকা',
          verifiedSourceRefs: [{ label: 'ECS Official Source', url: sourceUrl }],
          verificationStatus: 'VERIFIED',
        });
        onDatasetUpdated(next);
      }

      setTitleBn('');
      setTitleEn('');
      setVacancyReasonBn('');
      showToast(language === 'bn' ? 'ডাটাবেজে সফলভাবে সংরক্ষিত হয়েছে এবং অডিট লগ যুক্ত হয়েছে।' : 'Saved to database & audit log recorded.');
    } catch (err: any) {
      showToast(err.message || 'Save failed', true);
    }
  };

  const handleVerifyStatus = async (
    collection: 'elections' | 'byElections' | 'affidavits',
    recordId: string,
    newStatus: string,
    nextResultStatus?: ElectionResultStatusLevel
  ) => {
    try {
      const next = await electionsApiService.verifyRecord({
        collection,
        recordId,
        newStatus,
        resultStatus: nextResultStatus,
        notes: `Workflow updated to ${newStatus}${nextResultStatus ? ` (${nextResultStatus})` : ''}`,
      });
      onDatasetUpdated(next);
      showToast(language === 'bn' ? 'যাচাই অবস্থা হালনাগাদ হয়েছে।' : 'Verification status updated.');
    } catch (err: any) {
      showToast(err.message || 'Verification failed', true);
    }
  };

  const handleBulkCsvImport = async () => {
    const lines = csvPayload
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    try {
      const rows = lines.map((line, idx) => {
        const cols = line.split(',').map((c) => c.trim());
        if (csvCollection === 'candidates') {
          return {
            id: cols[0] || `cand-csv-${Date.now()}-${idx}`,
            slug: cols[1] || `cand-csv-${Date.now()}-${idx}`,
            nameBn: cols[2] || 'Unknown',
            nameEn: cols[3] || cols[2] || 'Unknown',
            homeDistrictBn: cols[4] || 'ঢাকা',
            educationBn: cols[5] || 'হলফনামা অনুযায়ী',
            occupationBn: cols[6] || 'তথ্যসূত্র সংযুক্ত',
            biographyBn: 'CSV বাল্ক ইমপোর্টের মাধ্যমে সংযুক্ত।',
            biographyEn: 'Imported via verified CSV batch.',
            verifiedSourceRefs: [{ label: 'ECS Official Import', url: 'https://ecs.gov.bd/' }],
            verificationStatus: 'PENDING_VERIFICATION',
          };
        }
        return {
          id: cols[0] || `elec-csv-${Date.now()}-${idx}`,
          slug: cols[1] || `elec-csv-${Date.now()}-${idx}`,
          typeCode: 'national_parliament',
          year: Number(cols[2]) || 2026,
          titleBn: cols[3] || 'নির্বাচন রেকর্ড',
          titleEn: cols[4] || 'Election Record',
          geographicalScopeBn: 'সমগ্র বাংলাদেশ',
          geographicalScopeEn: 'Nationwide',
          votingDate: cols[5] || '2026-02-12',
          totalSeatsOrOffices: Number(cols[6]) || 1,
          status: 'Scheduled',
          resultStatus: 'provisional',
          summaryBn: 'CSV ব্যাচ থেকে সংযুক্ত।',
          summaryEn: 'Imported via CSV.',
          sourceNameBn: 'নির্বাচন কমিশন',
          sourceUrl: 'https://ecs.gov.bd/',
          verificationStatus: 'PENDING_VERIFICATION',
        };
      });

      const res = await electionsApiService.importCsvRows(csvCollection, rows);
      onDatasetUpdated(res.data);
      showToast(
        language === 'bn'
          ? `${res.importedCount}টি রেকর্ড সফলভাবে ইমপোর্ট হয়েছে।`
          : `Successfully imported ${res.importedCount} records.`
      );
    } catch (err: any) {
      showToast(err.message || 'CSV import failed', true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <Database className="w-4 h-4" />
              <span>{language === 'bn' ? 'অ্যাডমিন কন্ট্রোল ও ভেরিফিকেশন প্যানেল' : 'Admin Control & Verification Workflow'}</span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              {language === 'bn'
                ? 'নির্বাচন, উপনির্বাচন, প্রার্থী ও ফলাফল ব্যবস্থাপনা'
                : 'Manage Elections, By-Elections, Candidates & Verification'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={electionsApiService.getCsvExportUrl('elections')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'নির্বাচন CSV' : 'Export Elections CSV'}</span>
            </a>
            <a
              href={electionsApiService.getCsvExportUrl('by_elections')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'উপনির্বাচন CSV' : 'Export By-Polls CSV'}</span>
            </a>
          </div>
        </div>

        {/* Backend Auth Gate if not authenticated */}
        {sessionState.checked && !sessionState.authenticated ? (
          <form onSubmit={handleBackendLogin} className="mt-5 max-w-md space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
              <Lock className="w-4 h-4 text-[#006A4E]" />
              <span>
                {language === 'bn'
                  ? 'ডাটাবেজে পরিবর্তন ও অনুমোদনের জন্য অ্যাডমিন সেশন লগইন করুন'
                  : 'Sign in with Backend Admin/Editor Session to Edit Records'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'bn'
                ? 'সেশন ভিত্তিক RBAC নিরাপত্তা সক্রিয়। স্ট্যান্ডার্ড এডিটর বা অ্যাডমিন অ্যাকাউন্ট ব্যবহার করুন।'
                : 'Protected by server-side session RBAC. Sign in with admin or editor credentials.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                placeholder="Username (e.g. admin)"
                className="min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Password"
                className="min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            </div>
            {loginError && <p className="text-xs text-rose-600">{loginError}</p>}
            <button
              type="submit"
              disabled={isLoggingIn}
              className="min-h-[40px] px-4 py-2 rounded-lg bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-semibold transition-colors disabled:opacity-60"
            >
              {isLoggingIn
                ? language === 'bn'
                  ? 'যাচাই হচ্ছে...'
                  : 'Signing in...'
                : language === 'bn'
                ? 'অ্যাডমিন সেশন চালু করুন'
                : 'Authenticate Session'}
            </button>
          </form>
        ) : (
          <div className="mt-5 space-y-5">
            {sessionState.authenticated && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-emerald-700 dark:text-emerald-400">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {language === 'bn'
                      ? `সক্রিয় সার্ভার সেশন: ${sessionState.username} (${sessionState.role})`
                      : `Authenticated Session: ${sessionState.username} (${sessionState.role})`}
                  </span>
                </span>
              </div>
            )}

            {statusFeedback && (
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                {statusFeedback}
              </div>
            )}
            {errorFeedback && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-xs font-medium text-rose-800 dark:text-rose-300">
                {errorFeedback}
              </div>
            )}

            {/* Admin Sub-Navigation */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg overflow-x-auto scrollbar-none">
              {[
                { id: 'create', bn: 'নতুন রেকর্ড যুক্ত', en: 'Add Record', icon: Plus },
                { id: 'verify', bn: 'যাচাই ও অনুমোদন', en: 'Verify & Publish', icon: CheckCircle2 },
                { id: 'csv', bn: 'CSV বাল্ক ইমপোর্ট', en: 'CSV Bulk Import', icon: FileSpreadsheet },
                { id: 'audit', bn: `অডিট ট্রেইল (${dataset.auditLogs.length})`, en: `Audit Trail (${dataset.auditLogs.length})`, icon: History },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveAdminTab(tab.id as any)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                      activeAdminTab === tab.id
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? tab.bn : tab.en}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB 1: Create Record */}
            {activeAdminTab === 'create' && (
              <form onSubmit={handleCreateRecord} className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'by_election', bn: 'উপনির্বাচন এন্ট্রি', en: 'By-Election Entry' },
                    { id: 'election', bn: 'জাতীয়/স্থানীয় নির্বাচন', en: 'General / Local Election' },
                    { id: 'candidate', bn: 'কেন্দ্রীয় প্রার্থী প্রোফাইল', en: 'Master Candidate' },
                  ].map((m) => (
                    <button
                      type="button"
                      key={m.id}
                      onClick={() => setEntryMode(m.id as any)}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                        entryMode === m.id
                          ? 'bg-[#006A4E] text-white border-[#006A4E]'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {language === 'bn' ? m.bn : m.en}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                      {language === 'bn' ? 'বাংলা নাম / শিরোনাম *' : 'Bangla Title / Name *'}
                    </label>
                    <input
                      type="text"
                      value={titleBn}
                      onChange={(e) => setTitleBn(e.target.value)}
                      required
                      className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                      {language === 'bn' ? 'ইংরেজি নাম / শিরোনাম' : 'English Title / Name'}
                    </label>
                    <input
                      type="text"
                      value={titleEn}
                      onChange={(e) => setTitleEn(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                      {language === 'bn' ? 'জেলা' : 'District'}
                    </label>
                    <input
                      type="text"
                      value={districtBn}
                      onChange={(e) => setDistrictBn(e.target.value)}
                      placeholder="যেমন: ঠাকুরগাঁও"
                      className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>

                  {entryMode !== 'candidate' && (
                    <>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          {language === 'bn' ? 'ভোটের তারিখ' : 'Voting Date'}
                        </label>
                        <input
                          type="date"
                          value={votingDate}
                          onChange={(e) => setVotingDate(e.target.value)}
                          className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          {language === 'bn' ? 'ফলাফলের ধরন' : 'Result Verification Status'}
                        </label>
                        <select
                          value={resultStatus}
                          onChange={(e) => setResultStatus(e.target.value as ElectionResultStatusLevel)}
                          className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                        >
                          <option value="provisional">Provisional</option>
                          <option value="unofficial_media">Unofficial Media Published</option>
                          <option value="declared">Officially Declared</option>
                          <option value="gazetted">Gazette Published</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                          {language === 'bn' ? 'বর্তমান ধাপ' : 'Lifecycle Stage'}
                        </label>
                        <select
                          value={byStatus}
                          onChange={(e) => setByStatus(e.target.value as ByElectionLifecycleStatus)}
                          className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                        >
                          {['Scheduled', 'Nomination Open', 'Scrutiny', 'Withdrawal', 'Voting', 'Counting', 'Result Published', 'Gazette Published', 'Postponed', 'Cancelled'].map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}

                  {entryMode === 'by_election' && (
                    <div>
                      <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                        {language === 'bn' ? 'আসন ও পূর্ববর্তী সদস্য' : 'Constituency & Vacancy Reason'}
                      </label>
                      <input
                        type="text"
                        value={constituencyBn}
                        onChange={(e) => setConstituencyBn(e.target.value)}
                        placeholder="যেমন: ঠাকুরগাঁও-১"
                        className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                      {language === 'bn' ? 'তথ্যসূত্র URL (ecs.gov.bd)' : 'Official Source URL'}
                    </label>
                    <input
                      type="url"
                      value={sourceUrl}
                      onChange={(e) => setSourceUrl(e.target.value)}
                      className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-600 dark:text-slate-400 mb-1">
                    {language === 'bn' ? 'বিবরণ / শূন্য হওয়ার কারণ / নোট' : 'Official Notes / Summary'}
                  </label>
                  <input
                    type="text"
                    value={vacancyReasonBn}
                    onChange={(e) => setVacancyReasonBn(e.target.value)}
                    className="w-full min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-bold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span>{language === 'bn' ? 'ডাটাবেজে সংরক্ষণ করুন' : 'Save to Database'}</span>
                </button>
              </form>
            )}

            {/* TAB 2: Verify & Approval Workflow */}
            {activeAdminTab === 'verify' && (
              <div className="space-y-3">
                {dataset.byElections.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">{b.electionNameBn}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {b.votingDate} · Result Level: <strong className="text-slate-800 dark:text-slate-200">{b.resultStatus}</strong> · Workflow: {b.verificationStatus}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleVerifyStatus('byElections', b.id, 'VERIFIED', 'declared')}
                        className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/50"
                      >
                        {language === 'bn' ? 'ঘোষিত ফলাফল (Declared)' : 'Mark Declared'}
                      </button>
                      <button
                        onClick={() => handleVerifyStatus('byElections', b.id, 'PUBLISHED', 'gazetted')}
                        className="min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#006A4E] text-white hover:bg-[#00523C]"
                      >
                        {language === 'bn' ? 'গেজেটেড অনুমোদন' : 'Approve & Gazette'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TAB 3: Bulk CSV Import */}
            {activeAdminTab === 'csv' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <select
                    value={csvCollection}
                    onChange={(e) => setCsvCollection(e.target.value as any)}
                    className="min-h-[40px] px-3 py-2 text-base sm:text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800"
                  >
                    <option value="candidates">{language === 'bn' ? 'প্রার্থী তালিকা CSV' : 'Candidates CSV'}</option>
                    <option value="elections">{language === 'bn' ? 'নির্বাচন তালিকা CSV' : 'Elections CSV'}</option>
                  </select>
                  <span className="text-xs text-slate-500">
                    {csvCollection === 'candidates'
                      ? 'Format: id,slug,nameBn,nameEn,districtBn,educationBn,occupationBn'
                      : 'Format: id,slug,year,titleBn,titleEn,votingDate,seatsCount'}
                  </span>
                </div>
                <textarea
                  rows={4}
                  value={csvPayload}
                  onChange={(e) => setCsvPayload(e.target.value)}
                  className="w-full p-3 text-base sm:text-xs font-mono rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                />
                <button
                  onClick={handleBulkCsvImport}
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-lg bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-semibold"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'CSV যাচাই ও ইমপোর্ট করুন' : 'Validate & Import CSV'}</span>
                </button>
              </div>
            )}

            {/* TAB 4: Full Audit Trail */}
            {activeAdminTab === 'audit' && (
              <div className="divide-y divide-slate-100 dark:divide-slate-800 max-h-96 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                {dataset.auditLogs.map((log) => (
                  <div key={log.id} className="p-3 text-xs space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {log.actionType} · {log.targetCollection}/{log.targetRecordId}
                      </span>
                      <span className="text-slate-500 tabular-nums">{log.timestamp.slice(0, 19).replace('T', ' ')}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400">{log.notesBn}</p>
                    <div className="text-[11px] text-slate-500">
                      Actor: {log.actorUsername} ({log.actorRole})
                      {log.newStatus ? ` · Status: ${log.newStatus}` : ''}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
