import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Flag, X } from 'lucide-react';
import { CorrectionReport, Language } from '../types';

interface CorrectionModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  entityType: string;
  entityTitle: string;
}

export const CorrectionModal: React.FC<CorrectionModalProps> = ({
  language,
  isOpen,
  onClose,
  entityType,
  entityTitle,
}) => {
  const [reportedError, setReportedError] = useState('');
  const [suggestedCorrection, setSuggestedCorrection] = useState('');
  const [reporterContact, setReporterContact] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportedError.trim() || !suggestedCorrection.trim()) return;

    const report: CorrectionReport = {
      id: `rep-${Date.now()}`,
      entityType,
      entityTitle,
      reportedError: reportedError.trim(),
      suggestedCorrection: suggestedCorrection.trim(),
      reporterContact: reporterContact.trim() || undefined,
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    try {
      const existing = localStorage.getItem('onebd_correction_reports');
      const list = existing ? JSON.parse(existing) : [];
      list.unshift(report);
      localStorage.setItem('onebd_correction_reports', JSON.stringify(list));
    } catch {}

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setReportedError('');
      setSuggestedCorrection('');
      setReporterContact('');
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-lg rounded-2xl shadow-2xl p-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Flag className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              {language === 'bn' ? 'তথ্য সংশোধন বা ত্রুটি রিপোর্ট' : 'Report Error or Suggest Correction'}
            </h3>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 dark:hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              {language === 'bn' ? 'ধন্যবাদ! আপনার রিপোর্ট সংরক্ষিত হয়েছে।' : 'Thank you! Report received.'}
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn' ? 'আমাদের অডিটর টিম যাচাই করে তথ্য আপডেট করবে।' : 'Our audit team will review and update the dataset.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'সংশ্লিষ্ট বিষয়' : 'Target Entity'}
              </label>
              <input
                type="text"
                disabled
                value={`${entityTitle} (${entityType})`}
                className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 font-medium"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'চিহ্নিত তথ্যের ভুল' : 'Observed Discrepancy / Error *'}
              </label>
              <textarea
                required
                rows={3}
                value={reportedError}
                onChange={(e) => setReportedError(e.target.value)}
                placeholder={
                  language === 'bn'
                    ? 'ফি, সময়সীমা বা লিংকে কী ধরনের অসঙ্গতি দেখেছেন তা লিখুন...'
                    : 'Describe the incorrect fee, outdated timeline, or invalid link...'
                }
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'প্রস্তাবিত সঠিক তথ্য ও অফিশিয়াল সূত্র' : 'Proposed Accurate Value / Official Source *'}
              </label>
              <input
                type="text"
                required
                value={suggestedCorrection}
                onChange={(e) => setSuggestedCorrection(e.target.value)}
                placeholder={
                  language === 'bn'
                    ? 'সঠিক তথ্য এবং সম্ভব হলে গেজেট/ওয়েব লিংক দিন'
                    : 'Accurate value with official gazette/URL reference'
                }
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'আপনার মোবাইল/ইমেইল (ঐচ্ছিক)' : 'Your Contact (Optional)'}
              </label>
              <input
                type="text"
                value={reporterContact}
                onChange={(e) => setReporterContact(e.target.value)}
                placeholder="email@example.com / 017..."
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {language === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white font-semibold"
              >
                {language === 'bn' ? 'রিপোর্ট দাখিল করুন' : 'Submit Report'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
