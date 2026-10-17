import React, { useState } from 'react';
import {
  TrendingUp,
  Database,
  Globe,
  GraduationCap,
  ExternalLink,
  Search,
  Download,
  Volume2,
  FileText,
  Building,
  CheckCircle2,
} from 'lucide-react';
import { extendedPlatformService } from '../../services/extendedPlatformService';
import { Language } from '../../types';

interface TradeAndKnowledgeViewProps {
  language: Language;
  feature: 'tradedesk' | 'opendata' | 'langcards' | 'researchhub';
}

export const TradeAndKnowledgeView: React.FC<TradeAndKnowledgeViewProps> = ({
  language,
  feature,
}) => {
  // Trade desk state
  const [tradeType, setTradeType] = useState('all');
  const tradeResources = extendedPlatformService.getTradeDeskResources(
    tradeType === 'all' ? undefined : tradeType
  );

  // Open data state
  const [dataCat, setDataCat] = useState('all');
  const openDatasets = extendedPlatformService.getOpenDatasets(
    dataCat === 'all' ? undefined : dataCat
  );

  // Lang cards state
  const [langScenario, setLangScenario] = useState('all');
  const langCards = extendedPlatformService.getLanguageCards(
    langScenario === 'all' ? undefined : langScenario
  );
  const [playingId, setPlayingId] = useState<string | null>(null);

  // Research hub state
  const [researchQuery, setResearchQuery] = useState('');
  const researchPapers = extendedPlatformService.getResearchPapers(researchQuery);

  const handleSpeak = (text: string, cardId: string) => {
    setPlayingId(cardId);
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.85;
      utterance.onend = () => setPlayingId(null);
      utterance.onerror = () => setPlayingId(null);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setPlayingId(null), 1500);
    }
  };

  if (feature === 'tradedesk') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'ট্রেড ডেস্ক ও শুল্ক সহায়তা (Trade Desk)' : 'National Trade Desk & Customs Guide'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'আমদানি-রপ্তানি লাইসেন্স (ERC/IRC), এইচএস কোড ও কাস্টমস শুল্ক, বন্ডেড ওয়্যারহাউজ এবং বিডা ওএসএস নির্দেশিকা।'
                  : 'Official guide for ERC, IRC, HS codes, customs duties, and BIDA One-Stop Service.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2 text-xs">
            <select
              value={tradeType}
              onChange={(e) => setTradeType(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="all">সকল বাণিজ্য সেবা (All Services)</option>
              <option value="trade_license_erc_irc">ইআরসি ও আইআরসি (ERC / IRC)</option>
              <option value="export_guide">রপ্তানি নির্দেশিকা (Export Guide)</option>
              <option value="import_regulation">আমদানি বিধান (Import Regulation)</option>
              <option value="hs_code_duty">এইচএস কোড ও শুল্ক (HS Codes)</option>
              <option value="bonded_warehouse">বন্ডেড ওয়্যারহাউজ (Bonded Warehouse)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tradeResources.map((res) => (
            <div
              key={res.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{res.titleBn}</h3>
                  <span className="text-[11px] text-slate-400 font-mono">{res.authorityBn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {res.tradeType}
                </span>
              </div>

              <div className="space-y-1.5 text-slate-600 dark:text-slate-300">
                <div className="p-2.5 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1">
                  <strong>মূল পদক্ষেপসমূহ:</strong>
                  <ul className="list-disc list-inside space-y-0.5 mt-1">
                    {res.keyStepsBn.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong>প্রয়োজনীয় সনদ ও দলিল:</strong>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {res.requiredCertificatesBn.map((cert, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border text-[11px]">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <span className="text-slate-400 text-[11px]">অনলাইন প্রসেসিং</span>
                <a
                  href={res.officialDocUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 hover:text-emerald-700 font-bold inline-flex items-center gap-1"
                >
                  <span>অফিসিয়াল পোর্টাল</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'opendata') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600">
              <Database className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'বাংলাদেশ উন্মুক্ত উপাত্ত ল্যাব (Open Data Lab)' : 'Bangladesh Open Data Lab'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'বাংলাদেশ পরিসংখ্যান ব্যুরো (BBS), জনশুমারি, মূল্যস্ফীতি ও অর্থনৈতিক সূচকের যাচাইকৃত উপাত্ত।'
                  : 'Audited BBS Census 2022, inflation indicators, and socioeconomic datasets.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2 text-xs">
            <select
              value={dataCat}
              onChange={(e) => setDataCat(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="all">সকল উপাত্ত (All Datasets)</option>
              <option value="demographics">জনসংখ্যা ও জনমিতি (BBS Census)</option>
              <option value="economic">অর্থনীতি ও মূল্যস্ফীতি (Economic)</option>
              <option value="agriculture">কৃষি ও উৎপাদন (Agriculture)</option>
              <option value="education">শিক্ষা ও সাক্ষরতা (Education)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {openDatasets.map((ds) => (
            <div
              key={ds.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{ds.datasetTitleBn}</h3>
                  <span className="text-slate-400 text-[11px]">{ds.originAgency} ({ds.dataYear})</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  {ds.format} · {ds.recordCount} রেকর্ড
                </span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1 text-slate-700 dark:text-slate-300">
                <span className="text-[11px] font-bold block text-slate-500 font-sans">নমুনা উপাত্ত প্রিভিউ (Sample Preview):</span>
                <div className="font-mono text-[11px] space-y-0.5">
                  {Object.entries(ds.samplePreview).map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-slate-400">{k}:</span>
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">{String(v)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">উৎস উদ্ধৃতি: {ds.sourceCitation}</span>
                <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950 text-blue-600 font-semibold">
                  উন্মুক্ত পাবলিক ডাটা
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'langcards') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'প্রবাসী ও বৈশ্বিক ভাষা শিক্ষা (Language Cards)' : 'Expat Language Learning Cards'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'সৌদি আরব, সংযুক্ত আরব আমিরাত, কাতার প্রবাসী ভাইদের জন্য আরবি ও কর্মক্ষেত্রের ইংরেজি বাক্য, ফোনেটিক উচ্চারণ ও অডিও সহ।'
                  : 'Practical Arabic and workplace English for Bangladeshi migrant workers with phonetic spelling.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex gap-2 text-xs">
            <select
              value={langScenario}
              onChange={(e) => setLangScenario(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            >
              <option value="all">সকল পরিস্থিতি (All Scenarios)</option>
              <option value="airport_immigration">বিমানবন্দর ও ইমিগ্রেশন (Airport)</option>
              <option value="workplace_safety">কাজের সাইট ও নিরাপত্তা (Workplace)</option>
              <option value="hospital_emergency">হাসপাতাল ও অসুস্থতা (Hospital)</option>
              <option value="consular_office">কনস্যুলার অফিস ও দূতাবাস</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {langCards.map((card) => (
            <div
              key={card.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {card.scenario}
                </span>
                <button
                  onClick={() => handleSpeak(card.phraseAr || card.phraseEn, card.id)}
                  className={`p-1.5 rounded-lg border text-xs flex items-center gap-1 transition ${
                    playingId === card.id
                      ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                  }`}
                  title="উচ্চারণ শুনুন"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>শুনুন</span>
                </button>
              </div>

              <div className="space-y-1">
                <div className="text-xs font-semibold text-slate-500">বাংলা বাক্য:</div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">{card.phraseBn}</div>
              </div>

              <div className="p-3 bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/50 rounded-xl space-y-1">
                <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                  আরবি উচ্চারণ:
                </div>
                <div className="text-lg font-bold font-arabic text-amber-950 dark:text-amber-200" dir="rtl">
                  {card.phraseAr}
                </div>
                <div className="text-xs font-mono text-amber-700 dark:text-amber-400">
                  বাংলা উচ্চারণ: {card.phoneticBangla}
                </div>
              </div>

              <div className="pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                <strong>ইংরেজি:</strong> {card.phraseEn} ({card.phoneticEnglish})
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Feature Research Hub
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'বাংলাদেশ জাতীয় গবেষণা ও আবিষ্কার হাব' : 'Bangladesh National Research Hub'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'ব্রি (ধান), বাড়ি, বিসিএসআইআর, আইসিডিডিআর,বি ও কৃষি উদ্ভাবনের গবেষণাপত্র ও জার্নাল ভাণ্ডার।'
                : 'Scientific research, agro-innovations, and clinical findings from BRRI, BARI, BCSIR, and icddr,b.'}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={researchQuery}
              onChange={(e) => setResearchQuery(e.target.value)}
              placeholder={language === 'bn' ? 'গবেষণা বা জার্নাল অনুসন্ধান (যেমন: ব্রি ধান, কলেরা)...' : 'Search papers (e.g., BRRI, cholera)...'}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {researchPapers.map((paper) => (
          <div
            key={paper.id}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                    {paper.institutionBn}
                  </span>
                  <span className="text-slate-400 text-[11px]">প্রকাশনা সাল: {paper.publishYear}</span>
                </div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                  {paper.titleBn}
                </h3>
              </div>

              <a
                href={paper.doiOrUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold inline-flex items-center gap-1.5 shrink-0 self-start transition"
              >
                <span>মূল গবেষণাপত্র / DOI</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {paper.abstractBn}
            </p>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
              <span>গবেষকবৃন্দ: {paper.authors.join(', ')}</span>
              <span>জার্নাল: {paper.journalNameBn}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
