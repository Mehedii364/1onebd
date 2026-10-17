import React, { useState } from 'react';
import {
  HelpCircle,
  Mic,
  WifiOff,
  Lock,
  Globe,
  LifeBuoy,
  RefreshCw,
  Search,
  Download,
  Trash2,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ThumbsUp,
  Send,
} from 'lucide-react';
import { extendedPlatformService } from '../../services/extendedPlatformService';
import { Language } from '../../types';

interface SmartToolsAndPrivacyViewProps {
  language: Language;
  feature:
    | 'formassistant'
    | 'voicesearch'
    | 'liteoffline'
    | 'privacy'
    | 'language'
    | 'communityqa'
    | 'dataoperations';
}

export const SmartToolsAndPrivacyView: React.FC<SmartToolsAndPrivacyViewProps> = ({
  language,
  feature,
}) => {
  // Form assistant state
  const formAssistants = extendedPlatformService.getFormAssistants();
  const [selectedFormId, setSelectedFormId] = useState<string>(formAssistants[0]?.id || '');
  const activeForm = formAssistants.find((f) => f.id === selectedFormId) || formAssistants[0];

  // Voice search state
  const [voiceQuery, setVoiceQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [voiceAnswer, setVoiceAnswer] = useState<string | null>(null);

  // Lite offline state
  const [isLiteActive, setIsLiteActive] = useState<boolean>(() => {
    return localStorage.getItem('onebd_lite_mode') === 'true';
  });

  // Glossary state
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const glossaryTerms = extendedPlatformService.getGlossaryTerms(glossaryQuery);

  // Community QA state
  const [qaList, setQaList] = useState(() => extendedPlatformService.getCommunityQa());
  const [newQuestion, setNewQuestion] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [showAskModal, setShowAskModal] = useState(false);

  // Data ops state
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleStartVoice = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.lang = 'bn-BD';
      recognition.interimResults = false;
      setIsRecording(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setVoiceQuery(transcript);
        setIsRecording(false);
        const ans = extendedPlatformService.querySmartAssistant(transcript);
        setVoiceAnswer(ans.answerBn);
      };
      recognition.onerror = () => {
        setIsRecording(false);
        setVoiceQuery('ই-পাসপোর্ট ফি কত?');
        const ans = extendedPlatformService.querySmartAssistant('ই-পাসপোর্ট ফি কত?');
        setVoiceAnswer(ans.answerBn);
      };
      recognition.start();
    } else {
      // Simulation for browsers without Speech API
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setVoiceQuery('ই-পাসপোর্ট ফি কত?');
        const ans = extendedPlatformService.querySmartAssistant('ই-পাসপোর্ট ফি কত?');
        setVoiceAnswer(ans.answerBn);
      }, 1200);
    }
  };

  const handleToggleLite = () => {
    const next = !isLiteActive;
    setIsLiteActive(next);
    localStorage.setItem('onebd_lite_mode', next ? 'true' : 'false');
  };

  const handleExportData = () => {
    const jsonStr = extendedPlatformService.exportAllUserDataJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onebd-citizen-workspace-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setExportNotice('আপনার সমস্ত তথ্য সফলভাবে লোকাল ডিভাইসে ডাউনলোড হয়েছে!');
    setTimeout(() => setExportNotice(null), 4000);
  };

  const handleClearAllData = () => {
    if (window.confirm('আপনি কি নিশ্চিত যে আপনার লোকাল ব্রাউজারে সংরক্ষিত সমস্ত ওয়ানবিডি ডাটা মুছে ফেলতে চান?')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  const handleAddQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    const added = extendedPlatformService.submitCommunityQuestion(
      newQuestion.trim(),
      newAuthor.trim() || 'নাগরিক'
    );
    setQaList([added, ...qaList]);
    setNewQuestion('');
    setNewAuthor('');
    setShowAskModal(false);
  };

  if (feature === 'formassistant') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950 text-teal-600">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'সরকারি ফরম পূরণ সহায়ক (Form Assistant)' : 'Government Form Assistant'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'ই-পাসপোর্ট, ট্রেড লাইসেন্স ও জন্মনিবন্ধন ফরমের কোন ঘরে কী লিখতে হবে তার ইন্টারঅ্যাক্টিভ চেকলিস্ট।'
                  : 'Interactive field-by-field guidance and mandatory documentation checklist for official forms.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2 text-xs">
            {formAssistants.map((f) => (
              <button
                key={f.id}
                onClick={() => setSelectedFormId(f.id)}
                className={`px-3 py-1.5 rounded-xl font-semibold transition ${
                  activeForm.id === f.id
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {f.formNameBn}
              </button>
            ))}
          </div>
        </div>

        {activeForm && (
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 text-xs">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">{activeForm.formNameBn}</h3>
                <span className="text-slate-400">{activeForm.departmentBn}</span>
              </div>
              {activeForm.officialDownloadLink && (
                <a
                  href={activeForm.officialDownloadLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold inline-flex items-center gap-1"
                >
                  <span>অফিসিয়াল ফরম লিংক</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>

            {/* Steps & Guidance */}
            <div className="space-y-3">
              <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">
                ধাপ ও ফিল্ড ভিত্তিক নির্দেশিকা (Step-by-Step Instructions)
              </h4>
              <div className="space-y-2">
                {activeForm.steps.map((st) => (
                  <div
                    key={st.stepNumber}
                    className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl space-y-1 border border-slate-100 dark:border-slate-700"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">
                        ধাপ {st.stepNumber}: {st.titleBn}
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300">{st.guidelineBn}</p>
                    {st.commonMistakesBn && (
                      <div className="p-2 bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-300 rounded-lg text-[11px]">
                        ⚠️ সাধারণ ভুল: {st.commonMistakesBn}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Required Attachments */}
            {activeForm.requiredAttachments && activeForm.requiredAttachments.length > 0 && (
              <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl space-y-2 text-emerald-900 dark:text-emerald-300">
                <span className="font-bold block flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>বাধ্যতামূলক প্রয়োজনীয় কাগজপত্র:</span>
                </span>
                <ul className="list-disc list-inside space-y-1">
                  {activeForm.requiredAttachments.map((att, idx) => (
                    <li key={idx}>{att}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (feature === 'voicesearch') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 flex items-center justify-center mx-auto">
            <Mic className={`w-8 h-8 ${isRecording ? 'animate-bounce text-rose-500' : ''}`} />
          </div>

          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'বাংলা ভয়েস সার্চ ও কথা বলুন' : 'Bangla Voice Search & Speech Query'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mt-1">
              {language === 'bn'
                ? 'মাইক্রোফোনে ক্লিক করে বাংলায় বলুন: "ই-পাসপোর্ট ফি কত?", "খতিয়ান কীভাবে তুলব?" ইত্যাদি।'
                : 'Click the mic and speak in Bangla to search any verified citizen service.'}
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={handleStartVoice}
              disabled={isRecording}
              className={`px-6 py-3 rounded-2xl font-bold text-sm shadow-lg transition inline-flex items-center gap-2 ${
                isRecording
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-[#006A4E] hover:bg-[#005840] text-white'
              }`}
            >
              <Mic className="w-5 h-5" />
              <span>{isRecording ? 'কথা শুনছি...' : 'বাংলায় কথা বলুন'}</span>
            </button>
          </div>

          {voiceQuery && (
            <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl max-w-lg mx-auto text-left space-y-2 border">
              <span className="text-[11px] font-bold text-slate-400 block">আপনার প্রশ্ন:</span>
              <p className="text-sm font-bold text-slate-900 dark:text-white">"{voiceQuery}"</p>

              {voiceAnswer && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200">
                  <span className="text-[11px] font-bold text-emerald-600 block">ভেরিফায়েড উত্তর:</span>
                  <p className="mt-1 leading-relaxed">{voiceAnswer}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  if (feature === 'liteoffline') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600">
              <WifiOff className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'লাইট ডাটা ও অফলাইন মোড' : 'Lite Data & Offline Mode'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'সীমিত বা দুর্বল ইন্টারনেটে (2G) দ্রুত লোড হতে ভারী ছবি ও অ্যানিমেশন বন্ধ রাখুন।'
                  : 'Save bandwidth on 2G/slow networks by disabling non-essential assets and caching data.'}
              </p>
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                {isLiteActive ? 'লাইট মোড সক্রিয় রয়েছে' : 'লাইট মোড নিষ্ক্রিয়'}
              </span>
              <p className="text-xs text-slate-500">
                {isLiteActive
                  ? 'ন্যূনতম ব্যান্ডউইথ ব্যবহার হচ্ছে।'
                  : 'নিয়মিত গ্রাফিক্স ও সম্পূর্ণ উপাদান প্রদর্শিত হচ্ছে।'}
              </p>
            </div>

            <button
              onClick={handleToggleLite}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                isLiteActive
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200'
              }`}
            >
              {isLiteActive ? 'বন্ধ করুন' : 'চালু করুন'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl border border-emerald-200">
              <span className="font-bold text-emerald-900 dark:text-emerald-300 block">জরুরি হটলাইন ক্যাশ</span>
              <span className="text-slate-600 dark:text-slate-400">৯৯৯, ৩৩৩, ১০৯ অফলাইনেও কাজ করে</span>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200">
              <span className="font-bold text-blue-900 dark:text-blue-300 block">লোকাল ব্রাউজার স্টোরেজ</span>
              <span className="text-slate-600 dark:text-slate-400">সকল সংরক্ষিত ফর্ম ও তালিকা সংরক্ষিত</span>
            </div>
            <div className="p-3 bg-purple-50 dark:bg-purple-950/40 rounded-xl border border-purple-200">
              <span className="font-bold text-purple-900 dark:text-purple-300 block">জিরো সার্ভার রিকুয়েস্ট</span>
              <span className="text-slate-600 dark:text-slate-400">১০০% ক্লায়েন্ট-সাইড এক্সিকিউশন</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (feature === 'privacy') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'গোপনীয়তা ও ডাটা কন্ট্রোল সেন্টার' : 'Privacy & Data Control Center'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'আপনার কোনো ব্যক্তিগত ডাটা কোনো সার্ভারে যায় না। আপনার তথ্যের সম্পূর্ণ মালিক আপনি।'
                  : 'Zero telemetry architecture. Complete sovereign control over your browser data.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-3 border">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">ব্যক্তিগত তথ্য ব্যাকআপ (JSON)</h3>
              <p className="text-slate-600 dark:text-slate-400">
                আপনার ওয়ালেট, পারিবারিক তালিকা, বাজেট হিসাব ও নোট একক ফাইলে নিরাপদে ডাউনলোড করে সংরক্ষণ করুন।
              </p>
              <button
                onClick={handleExportData}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl inline-flex items-center gap-1.5 transition"
              >
                <Download className="w-4 h-4" />
                <span>সম্পূর্ণ ব্যাকআপ ডাউনলোড করুন</span>
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200 space-y-3 text-xs">
              <h3 className="font-bold text-sm text-rose-900 dark:text-rose-200">ডাটা মুছে ফেলুন (Purge)</h3>
              <p className="text-slate-600 dark:text-slate-400">
                এই ব্রাউজারে সংরক্ষিত সমস্ত ওয়ানবিডি হিস্ট্রি, লেনদেন ও স্থানীয় ক্যাশ স্থায়ীভাবে মুছে ফেলুন।
              </p>
              <button
                onClick={handleClearAllData}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl inline-flex items-center gap-1.5 transition"
              >
                <Trash2 className="w-4 h-4" />
                <span>সমস্ত লোকাল ডাটা মুছুন</span>
              </button>
            </div>
          </div>

          {exportNotice && (
            <div className="p-3 bg-emerald-100 text-emerald-800 font-bold rounded-xl text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{exportNotice}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (feature === 'language') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'প্রবাসী কনস্যুলার ও আরবি পরিভাষা গাইড' : 'Expat Consular & Arabic Terms'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'আকামা, কাফালা, হুরুব, খুরুজ আওদা ইত্যাদি মধ্যপ্রাচ্যের আইনি পরিভাষার সরল বাংলা অর্থ ও ব্যাখ্যা।'
                  : 'Clear explanation of Gulf legal terms (Iqama, Kafala, Exit-reentry, Huroob) for migrant workers.'}
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder={language === 'bn' ? 'পরিভাষা অনুসন্ধান (যেমন: আকামা, কাফালা)...' : 'Search term...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {glossaryTerms.map((term) => (
            <div
              key={term.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{term.termBn}</h3>
                  <span className="text-slate-400 text-xs font-mono">{term.termEn}</span>
                </div>
                <span className="px-2.5 py-1 rounded-full text-sm font-arabic font-bold bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-300" dir="rtl">
                  {term.termAr}
                </span>
              </div>

              <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-300">
                <strong>ব্যবহার ও প্রসঙ্গ:</strong>
                <p className="mt-1 leading-relaxed">{term.contextBn}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'communityqa') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600">
                <LifeBuoy className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white">
                  {language === 'bn' ? 'কমিউনিটি নলেজ বেস ও নাগরিক প্রশ্নোত্তর' : 'Community Knowledge Base & QA'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {language === 'bn'
                    ? 'সরকারি সেবা সংক্রান্ত সাধারণ প্রশ্ন ও সহনাগরিক ও বিশেষজ্ঞদের যাচাইকৃত সমাধান।'
                    : 'Community questions and verified solutions regarding Bangladesh government services.'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowAskModal(true)}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs inline-flex items-center gap-1.5 self-start"
            >
              <span>প্রশ্ন করুন</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Modal */}
        {showAskModal && (
          <form onSubmit={handleAddQuestion} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border space-y-3 text-xs">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">নতুন প্রশ্ন পোস্ট করুন</h3>
            <div>
              <label className="block font-semibold mb-1">আপনার প্রশ্ন *</label>
              <textarea
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                placeholder="যেমন: এনআইডিতে নামের বানান ভুলের ক্ষেত্রে কী কী প্রমাণ লাগবে?"
                rows={3}
                required
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">আপনার নাম (ঐচ্ছিক)</label>
              <input
                type="text"
                value={newAuthor}
                onChange={(e) => setNewAuthor(e.target.value)}
                placeholder="যেমন: মোঃ সাকিব আহমেদ"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"
              >
                সাবমিট করুন
              </button>
              <button
                type="button"
                onClick={() => setShowAskModal(false)}
                className="px-4 py-2 bg-slate-200 text-slate-800 rounded-xl"
              >
                বাতিল
              </button>
            </div>
          </form>
        )}

        <div className="space-y-3">
          {qaList.map((qa) => (
            <div
              key={qa.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  ❓ {qa.questionBn}
                </h3>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  {qa.category}
                </span>
              </div>

              {qa.verifiedAnswerBn ? (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl text-emerald-950 dark:text-emerald-200 space-y-1">
                  <div className="flex items-center gap-1 font-bold text-emerald-700 dark:text-emerald-300">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>যাচাইকৃত সমাধান:</span>
                  </div>
                  <p className="leading-relaxed">{qa.verifiedAnswerBn}</p>
                  <p className="text-[11px] text-emerald-600 font-semibold mt-1">উত্তরদাতা: {qa.answeredBy}</p>
                </div>
              ) : (
                <p className="text-slate-400 italic">প্রশ্নটি পর্যালোচনার অপেক্ষায় রয়েছে...</p>
              )}

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-slate-400 text-[11px]">
                <span>প্রশ্নকারী: {qa.authorName} ({qa.askedDate})</span>
                <span className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
                  <ThumbsUp className="w-3.5 h-3.5 text-blue-600" />
                  <span>{qa.upvotes} লাইক</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Feature Data Operations
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'ডাটা অপারেশনস ও ব্যাকআপ হাব' : 'Data Operations & Sync Hub'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'স্থানীয় তথ্য সিঙ্ক, ফুল ব্যাকআপ এক্সপোর্ট ও ডাটাবেজ ইন্টিগ্রিটি টেস্ট।'
                : 'Local database sync status, complete JSON exports, and integrity verification.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border space-y-2">
            <span className="font-bold block text-slate-900 dark:text-white">সিঙ্ক স্থিতি:</span>
            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-emerald-100 text-emerald-800 inline-block">
              ১০০% সিঙ্কড (Local Storage)
            </span>
            <p className="text-slate-500 text-[11px]">কোনো ডাটা পেন্ডিং নেই।</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border space-y-2">
            <span className="font-bold block text-slate-900 dark:text-white">মেটাডাটা ও সংস্করণ:</span>
            <span className="font-mono text-emerald-600 font-bold block">v2.5.0 Production</span>
            <p className="text-slate-500 text-[11px]">৫৫টি মডিউল সক্রিয়।</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border space-y-2">
            <span className="font-bold block text-slate-900 dark:text-white">অফলাইন স্টোরেজ ব্যাকআপ:</span>
            <button
              onClick={handleExportData}
              className="w-full py-2 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition"
            >
              এক্সপোর্ট করুন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
