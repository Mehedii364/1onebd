import React from 'react';
import { Language } from '../../types';
import { ElectionResultStatusLevel } from '../../types/electionEcosystemTypes';

export const ElectionDatasetResultBadge: React.FC<{
  level: ElectionResultStatusLevel;
  language: Language;
}> = ({ level, language }) => {
  const labels: Record<ElectionResultStatusLevel, { bn: string; en: string; cls: string }> = {
    provisional: {
      bn: 'সাময়িক (Provisional)',
      en: 'Provisional',
      cls: 'text-slate-600 dark:text-slate-400',
    },
    unofficial_media: {
      bn: 'অনানুষ্ঠানিক সংবাদ প্রতিবেদন (গেজেট অপেক্ষমাণ)',
      en: 'Unofficial Media (Pending Gazette)',
      cls: 'text-amber-700 dark:text-amber-400 font-semibold',
    },
    declared: {
      bn: 'ঘোষিত ফলাফল (Declared)',
      en: 'Officially Declared',
      cls: 'text-sky-700 dark:text-sky-400 font-semibold',
    },
    gazetted: {
      bn: 'সরকারি গেজেট প্রকাশিত',
      en: 'Official Gazette Published',
      cls: 'text-[#006A4E] dark:text-emerald-400 font-semibold',
    },
  };

  const info = labels[level] || labels.provisional;
  return <span className={`text-[11px] ${info.cls}`}>{language === 'bn' ? info.bn : info.en}</span>;
};
