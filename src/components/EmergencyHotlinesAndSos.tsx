import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldAlert,
  Phone,
  PhoneCall,
  MessageSquare,
  Copy,
  Check,
  MapPin,
  Send,
  Share2,
  Heart,
  Activity,
  AlertTriangle,
  Building,
  Flame,
  Search,
  Crosshair,
  UserCheck,
  Stethoscope,
  Info,
  Clock,
  Sparkles,
  Printer,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import {
  NATIONAL_HOTLINES,
  SOS_TEMPLATES,
  EMERGENCY_HOSPITALS,
  BLOOD_BANKS,
  FIRST_AID_GUIDES,
  NationalHotline,
  SosTemplate,
} from '../data/emergencyAndToolsData';
import { Language } from '../types';

interface EmergencyHotlinesAndSosProps {
  language: Language;
  onNavigateToPolice?: (query?: string) => void;
  onNavigateToCalculators?: () => void;
}

export const EmergencyHotlinesAndSos: React.FC<EmergencyHotlinesAndSosProps> = ({
  language,
  onNavigateToPolice,
  onNavigateToCalculators,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'hotlines' | 'sos' | 'blood' | 'hospitals' | 'firstaid'>('hotlines');

  // Search & Filter state for Hotlines
  const [hotlineSearch, setHotlineSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  // SOS Broadcaster state
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>('general_danger');
  const [customRecipient, setCustomRecipient] = useState<string>(() => {
    return localStorage.getItem('onebd_emergency_guardian_phone') || '999';
  });
  const [gpsLocation, setGpsLocation] = useState<{
    lat: number;
    lng: number;
    accuracy?: number;
    mapsUrl: string;
    text: string;
  } | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [sosCopied, setSosCopied] = useState(false);

  // Blood Request Generator state
  const [bloodPatientName, setBloodPatientName] = useState('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [bloodUnits, setBloodUnits] = useState('১');
  const [bloodHospital, setBloodHospital] = useState('');
  const [bloodLocation, setBloodLocation] = useState('');
  const [bloodDate, setBloodDate] = useState('');
  const [bloodContact, setBloodContact] = useState('');
  const [bloodNote, setBloodNote] = useState('');
  const [bloodCopied, setBloodCopied] = useState(false);

  // Handle GPS detection
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setGpsError(language === 'bn' ? 'আপনার ব্রাউজার বা ডিভাইসে জিপিএস লোকেশন সমর্থিত নয়।' : 'Geolocation not supported by device.');
      return;
    }
    setGpsLoading(true);
    setGpsError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = parseFloat(pos.coords.latitude.toFixed(6));
        const lng = parseFloat(pos.coords.longitude.toFixed(6));
        const accuracy = Math.round(pos.coords.accuracy);
        const mapsUrl = `https://maps.google.com/?q=${lat},${lng}`;
        const text = `${lat}, ${lng} (Google Maps: ${mapsUrl})`;
        setGpsLocation({ lat, lng, accuracy, mapsUrl, text });
        setGpsLoading(false);
      },
      (err) => {
        setGpsLoading(false);
        setGpsError(
          language === 'bn'
            ? `লোকেশন পেতে ব্যর্থ: ${err.message || 'অনুমতি দিন'}`
            : `Failed to acquire location: ${err.message}`
        );
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 60000 }
    );
  };

  // Save guardian phone
  const handleRecipientChange = (phone: string) => {
    setCustomRecipient(phone);
    localStorage.setItem('onebd_emergency_guardian_phone', phone);
  };

  // Selected Template
  const activeTemplate = useMemo(() => {
    return SOS_TEMPLATES.find((t) => t.id === selectedTemplateId) || SOS_TEMPLATES[0];
  }, [selectedTemplateId]);

  // Compiled SOS message
  const compiledSosMessage = useMemo(() => {
    const raw = language === 'bn' ? activeTemplate.messageBn : activeTemplate.messageEn;
    const locText = gpsLocation
      ? `${gpsLocation.lat}, ${gpsLocation.lng} (${gpsLocation.mapsUrl})`
      : language === 'bn'
      ? '[আমার বর্তমান লোকেশন / ঠিকানা লিখুন]'
      : '[My Current Location / Address]';
    return raw.replace('{LOCATION}', locText);
  }, [activeTemplate, gpsLocation, language]);

  // Copy number handler
  const handleCopy = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  // Copy SOS handler
  const handleCopySos = () => {
    navigator.clipboard.writeText(compiledSosMessage);
    setSosCopied(true);
    setTimeout(() => setSosCopied(false), 2000);
  };

  // Filtered Hotlines
  const filteredHotlines = useMemo(() => {
    return NATIONAL_HOTLINES.filter((h) => {
      const matchCat = categoryFilter === 'all' || h.category === categoryFilter;
      const q = hotlineSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        h.number.includes(q) ||
        h.nameBn.toLowerCase().includes(q) ||
        h.nameEn.toLowerCase().includes(q) ||
        h.departmentBn.toLowerCase().includes(q) ||
        h.descriptionBn.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [hotlineSearch, categoryFilter]);

  // Blood Request Post Text
  const compiledBloodPost = useMemo(() => {
    return `🚨 জরুরি রক্তের আবেদন (Urgent Blood Request) 🚨
----------------------------------------
🩸 রক্তের গ্রুপ: ${bloodGroup || 'O+'}
👤 রোগীর নাম / বিবরণ: ${bloodPatientName || 'নাম অপ্রকাশিত'}
🏥 হাসপাতাল: ${bloodHospital || 'হাসপাতালের নাম ও বিভাগ'}
📍 এলাকা/শহর: ${bloodLocation || 'শহর / জেলা'}
📦 রক্তের পরিমাণ: ${bloodUnits || '১'} ব্যাগ
📅 প্রয়োজন: ${bloodDate || 'জরুরি যত দ্রুত সম্ভব'}
📞 যোগাযোগের নম্বর: ${bloodContact || '০১৭১১-xxxxxx'}
${bloodNote ? `ℹ️ অতিরিক্ত তথ্য: ${bloodNote}\n` : ''}----------------------------------------
(ওয়ানবিডি বাংলাদেশ নাগরিক প্ল্যাটফর্মের মাধ্যমে প্রেরিত। দয়া করে শেয়ার করে রোগীর জীবন বাঁচাতে সহায়তা করুন।)`;
  }, [bloodGroup, bloodPatientName, bloodHospital, bloodLocation, bloodUnits, bloodDate, bloodContact, bloodNote]);

  const handleCopyBlood = () => {
    navigator.clipboard.writeText(compiledBloodPost);
    setBloodCopied(true);
    setTimeout(() => setBloodCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-700 p-6 sm:p-8 text-white shadow-xl overflow-hidden">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold text-red-100 mb-3 border border-white/20">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <span>{language === 'bn' ? 'জাতীয় জরুরি সমন্বয় উইং' : 'National Emergency Coordination Wing'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-snug">
            {language === 'bn'
              ? 'জরুরি সেবা হটলাইন, লাইভ এসওএস ও ব্লাড নেটওয়ার্ক'
              : 'Emergency Hotlines, Live SOS SMS & Blood Network'}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-red-100 leading-relaxed max-w-2xl">
            {language === 'bn'
              ? 'যেকোনো বিপদে ৯৯৯ সহ ১৬টি জাতীয় হটলাইনে এক-ক্লিকে ফ্রি কল ও এসএমএস, জিপিএস লোকেশনসহ জরুরি বিপদের বার্তা প্রেরণ, এবং জেলাভিত্তিক ব্লাড ব্যাংক ও ট্রমা হাসপাতাল।'
              : 'One-touch emergency calling and SMS to 999 and 16 statutory hotlines, live GPS SOS broadcaster, blood request generator, and acute trauma referral directory.'}
          </p>

          {/* Quick SOS Trigger Buttons */}
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href="tel:999"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-red-700 font-extrabold text-sm shadow-lg hover:bg-red-50 transition transform active:scale-95"
            >
              <PhoneCall className="w-4 h-4 animate-bounce text-red-600" />
              <span>{language === 'bn' ? 'সরাসরি ৯৯৯ ডায়াল' : 'Call 999 Direct'}</span>
            </a>
            <button
              onClick={() => setActiveSubTab('sos')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-900/60 hover:bg-red-900/80 border border-white/30 text-white font-bold text-sm backdrop-blur-md transition"
            >
              <Send className="w-4 h-4 text-amber-300" />
              <span>{language === 'bn' ? 'এসওএস জরুরি এসএমএস তৈরি' : 'Create SOS SMS'}</span>
            </button>
            <button
              onClick={() => setActiveSubTab('blood')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-semibold text-sm backdrop-blur-md transition"
            >
              <Heart className="w-4 h-4 text-rose-300" />
              <span>{language === 'bn' ? 'জরুরি রক্তের আবেদন' : 'Emergency Blood Request'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sub Tab Navigation */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-200 dark:border-slate-800">
        {[
          { id: 'hotlines', labelBn: '📞 জাতীয় হটলাইন (১৬টি)', labelEn: '📞 National Hotlines (16)' },
          { id: 'sos', labelBn: '🚨 লাইভ এসওএস ও এসএমএস টেমপ্লেট', labelEn: '🚨 Live SOS & SMS Templates' },
          { id: 'blood', labelBn: '🩸 জরুরি ব্লাড ব্যাংক ও রিকোয়েস্ট', labelEn: '🩸 Blood Bank & Request Maker' },
          { id: 'hospitals', labelBn: '🏥 প্রধান জরুরি ট্রমা হাসপাতাল', labelEn: '🏥 Emergency Trauma Hospitals' },
          { id: 'firstaid', labelBn: '⚡ জরুরি প্রাথমিক চিকিৎসা গাইড', labelEn: '⚡ First Aid Emergency Protocols' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeSubTab === tab.id
                ? 'bg-red-600 text-white shadow-md'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {language === 'bn' ? tab.labelBn : tab.labelEn}
          </button>
        ))}
      </div>

      {/* TAB 1: HOTLINES */}
      {activeSubTab === 'hotlines' && (
        <div className="space-y-5">
          {/* Controls: Search and Categories */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={language === 'bn' ? 'হটলাইন নম্বর, সংস্থা বা বিষয় দিয়ে খুঁজুন...' : 'Search hotlines by number or ministry...'}
                value={hotlineSearch}
                onChange={(e) => setHotlineSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {[
                { id: 'all', labelBn: 'সব হটলাইন', labelEn: 'All' },
                { id: 'emergency', labelBn: 'জরুরি ও নিরাপত্তা', labelEn: 'Emergency' },
                { id: 'safety', labelBn: 'নারী ও শিশু', labelEn: 'Women & Child' },
                { id: 'health', labelBn: 'স্বাস্থ্যসেবা', labelEn: 'Health' },
                { id: 'civic', labelBn: 'নাগরিক ও ভূমি', labelEn: 'Civic & Land' },
                { id: 'legal', labelBn: 'আইন ও দুদক', labelEn: 'Legal & ACC' },
              ].map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategoryFilter(c.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                    categoryFilter === c.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {language === 'bn' ? c.labelBn : c.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Hotline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredHotlines.map((hotline) => {
              const isCopied = copiedNumber === hotline.number;
              return (
                <div
                  key={hotline.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-red-600 dark:text-red-400 font-mono tracking-tight bg-red-50 dark:bg-red-950/50 px-3 py-1 rounded-xl border border-red-200 dark:border-red-900">
                          {hotline.number}
                        </span>
                        {hotline.isTollFree && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300">
                            {language === 'bn' ? 'টোল-ফ্রি' : 'Toll Free'}
                          </span>
                        )}
                        {hotline.is24_7 && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300">
                            ২৪/৭
                          </span>
                        )}
                      </div>

                      <button
                        onClick={() => handleCopy(hotline.number)}
                        title={language === 'bn' ? 'নম্বর কপি করুন' : 'Copy Number'}
                        className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                      >
                        {isCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>

                    <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100 leading-snug">
                      {language === 'bn' ? hotline.nameBn : hotline.nameEn}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {language === 'bn' ? hotline.departmentBn : hotline.departmentEn}
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-2.5 leading-relaxed">
                      {language === 'bn' ? hotline.descriptionBn : hotline.descriptionEn}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
                    <a
                      href={`tel:${hotline.number}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition active:scale-95"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'সরাসরি কল' : 'Call'}</span>
                    </a>

                    {hotline.supportsSms && (
                      <a
                        href={`sms:${hotline.number}`}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-xs transition"
                        title={language === 'bn' ? 'এসএমএস পাঠান' : 'Send SMS'}
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-blue-600" />
                        <span>SMS</span>
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: LIVE SOS & SMS BROADCASTER */}
      {activeSubTab === 'sos' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Form & Settings (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Step 1: GPS Coordinates */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-red-100 dark:bg-red-950/60 flex items-center justify-center text-red-600">
                    <Crosshair className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                      {language === 'bn' ? '১. বর্তমান জিপিএস অবস্থান সনাক্তকরণ' : '1. Acquire Live GPS Coordinates'}
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      {language === 'bn' ? 'বার্তায় স্বয়ংক্রিয়ভাবে আপনার গুগল ম্যাপস লিঙ্ক যুক্ত হবে।' : 'Embeds exact Google Maps link into the SMS body.'}
                    </p>
                  </div>
                </div>

                <button
                  onClick={handleDetectLocation}
                  disabled={gpsLoading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold text-xs shadow-sm transition"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{gpsLoading ? (language === 'bn' ? 'সনাক্ত হচ্ছে...' : 'Locating...') : (language === 'bn' ? 'জিপিএস নিন' : 'Get GPS')}</span>
                </button>
              </div>

              {gpsLocation ? (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300">
                      <Check className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'অবস্থান নিশ্চিত হয়েছে' : 'Coordinates acquired'}</span>
                      <span className="text-[10px] text-emerald-600">({gpsLocation.accuracy}m এক্যুরেসি)</span>
                    </div>
                    <p className="font-mono text-[11px] text-slate-700 dark:text-slate-300">
                      {gpsLocation.lat}, {gpsLocation.lng}
                    </p>
                  </div>
                  <a
                    href={gpsLocation.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-600 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <span>{language === 'bn' ? 'ম্যাপে দেখুন' : 'View Map'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ) : gpsError ? (
                <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300">
                  {gpsError}
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">
                  {language === 'bn'
                    ? 'টিপস: "জিপিএস নিন" বাটনে চাপ দিলে আপনার ডিভাইসের লাইভ অক্ষাংশ ও দ্রাঘিমাংশ বার্তায় যোগ হবে।'
                    : 'Click "Get GPS" to embed your exact location link in the message.'}
                </p>
              )}
            </div>

            {/* Step 2: Emergency Situation Templates */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {language === 'bn' ? '২. জরুরি পরিস্থিতির ধরন নির্বাচন করুন' : '2. Select Emergency Situation'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SOS_TEMPLATES.map((tmpl) => {
                  const isSelected = selectedTemplateId === tmpl.id;
                  return (
                    <button
                      key={tmpl.id}
                      onClick={() => setSelectedTemplateId(tmpl.id)}
                      className={`text-left p-3 rounded-xl border text-xs font-semibold transition ${
                        isSelected
                          ? 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 ring-2 ring-red-400/30'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {language === 'bn' ? tmpl.titleBn : tmpl.titleEn}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Recipient Phone */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {language === 'bn' ? '৩. প্রাপক নম্বর নির্ধারণ' : '3. Destination Recipient Number'}
                </h3>
                <span className="text-[11px] text-slate-400">
                  {language === 'bn' ? 'ডিভাইসে সংরক্ষিত থাকবে' : 'Saved in device'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="tel"
                  value={customRecipient}
                  onChange={(e) => handleRecipientChange(e.target.value)}
                  placeholder="999 অথবা অভিভাবকের ফোন নম্বর (০১৭xxxxxxxx)"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-red-500"
                />
                <button
                  type="button"
                  onClick={() => handleRecipientChange('999')}
                  className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  999
                </button>
                <button
                  type="button"
                  onClick={() => handleRecipientChange('109')}
                  className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs"
                >
                  109
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Live Message Preview & 1-Click Launch (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-red-200 dark:border-red-900/60 bg-gradient-to-br from-white to-red-50/40 dark:from-slate-900 dark:to-red-950/20 p-5 sm:p-6 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">
                  {language === 'bn' ? 'এসওএস প্রিভিউ' : 'SOS Message Preview'}
                </span>
                <span className="text-[11px] text-slate-500">
                  {language === 'bn' ? `প্রাপক: ${customRecipient}` : `To: ${customRecipient}`}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-sans shadow-inner whitespace-pre-wrap">
                {compiledSosMessage}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 space-y-2.5">
                {/* 1. Direct SMS app trigger */}
                <a
                  href={`sms:${customRecipient}?body=${encodeURIComponent(compiledSosMessage)}`}
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm shadow-lg shadow-red-600/30 transition transform active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>{language === 'bn' ? 'মেসেজিং অ্যাপে পাঠান (SMS)' : 'Launch Default SMS App'}</span>
                </a>

                {/* 2. WhatsApp Share */}
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(compiledSosMessage)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2.5 px-4 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition active:scale-95"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{language === 'bn' ? 'হোয়াটসঅ্যাপে এসওএস পাঠান' : 'Share SOS via WhatsApp'}</span>
                </a>

                {/* 3. Copy to clipboard */}
                <button
                  onClick={handleCopySos}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs transition"
                >
                  {sosCopied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span>{language === 'bn' ? 'টেক্সট কপি হয়েছে!' : 'Copied to clipboard!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{language === 'bn' ? 'বার্তা কপি করুন' : 'Copy Message Text'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-[11px] text-slate-500 leading-normal">
                {language === 'bn'
                  ? '💡 পরামর্শ: বাটন চাপলে আপনার ফোনের নিজস্ব মেসেজিং অ্যাপ সরাসরি প্রাপক নম্বর ও বার্তাটি লিখে খুলে যাবে। কোনো ইন্টারনেটের প্রয়োজন নেই।'
                  : '💡 Tip: Clicking the SMS button opens your phone native messaging app pre-filled. Works completely offline!'}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: EMERGENCY BLOOD BANK & REQUEST MAKER */}
      {activeSubTab === 'blood' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Blood Request Generator (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                <Heart className="w-5 h-5 text-rose-600" />
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                    {language === 'bn' ? 'জরুরি রক্তের আবেদন পোস্ট মেকার' : 'Emergency Blood Request Post Maker'}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {language === 'bn' ? 'সোশ্যাল মিডিয়া, ফেসবুক ও মেসেঞ্জারে সহজে রক্তদাতার সন্ধান পেতে এক ক্লিকে গোছানো ফরম্যাট তৈরি করুন।' : 'Generate formatted social media & SMS blood appeals instant.'}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'রক্তের গ্রুপ *' : 'Blood Group *'}
                  </label>
                  <select
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-bold text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500"
                  >
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                      <option key={bg} value={bg}>
                        {bg} {language === 'bn' ? 'পজিটিভ/নেগেটিভ' : ''}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'ব্যাগ সংখ্যা *' : 'Bag / Units *'}
                  </label>
                  <input
                    type="text"
                    value={bloodUnits}
                    onChange={(e) => setBloodUnits(e.target.value)}
                    placeholder="১ ব্যাগ / ২ ব্যাগ"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'রোগীর বিবরণ / সমস্যা' : 'Patient Name / Condition'}
                  </label>
                  <input
                    type="text"
                    value={bloodPatientName}
                    onChange={(e) => setBloodPatientName(e.target.value)}
                    placeholder="যেমন: সন্তান প্রসব / হার্ট সার্জারি / থেলাসেমিয়া"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'হাসপাতালের নাম *' : 'Hospital Name *'}
                  </label>
                  <input
                    type="text"
                    value={bloodHospital}
                    onChange={(e) => setBloodHospital(e.target.value)}
                    placeholder="যেমন: ঢাকা মেডিকেল কলেজ হাসপাতাল"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'এলাকা / জেলা *' : 'District / Area *'}
                  </label>
                  <input
                    type="text"
                    value={bloodLocation}
                    onChange={(e) => setBloodLocation(e.target.value)}
                    placeholder="যেমন: ধানমন্ডি, ঢাকা"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'কখন রক্ত লাগবে *' : 'Time / Date *'}
                  </label>
                  <input
                    type="text"
                    value={bloodDate}
                    onChange={(e) => setBloodDate(e.target.value)}
                    placeholder="আজ সন্ধ্যায় / আগামীকাল সকাল ৯টায়"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'bn' ? 'যোগাযোগের মোবাইল নম্বর *' : 'Contact Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    value={bloodContact}
                    onChange={(e) => setBloodContact(e.target.value)}
                    placeholder="০১৭১১-xxxxxx"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-rose-500"
                  />
                </div>
              </div>
            </div>

            {/* Blood Bank Directory */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Building className="w-4 h-4 text-slate-500" />
                <span>{language === 'bn' ? 'শীর্ষ ব্লাড ব্যাংক ও রেড ক্রিসেন্ট সেন্টারের তালিকা' : 'Major Blood Banks & Red Crescent Centers'}</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {BLOOD_BANKS.map((bb) => (
                  <div
                    key={bb.id}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm text-xs space-y-1.5"
                  >
                    <div className="flex items-start justify-between">
                      <span className="font-bold text-slate-900 dark:text-slate-100 leading-tight">
                        {language === 'bn' ? bb.nameBn : bb.nameEn}
                      </span>
                      <span className="text-[10px] bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold px-1.5 py-0.5 rounded">
                        {bb.cityBn}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500">{bb.addressBn}</p>
                    <p className="text-[10px] text-emerald-600 font-semibold">{bb.availableHours}</p>
                    <div className="pt-2 flex items-center gap-2">
                      <a
                        href={`tel:${bb.hotline || bb.phone}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] transition"
                      >
                        <PhoneCall className="w-3 h-3" />
                        <span>{bb.hotline || bb.phone}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Blood Preview & Share (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl border border-rose-200 dark:border-rose-900/50 bg-gradient-to-br from-white to-rose-50/50 dark:from-slate-900 dark:to-rose-950/20 p-5 sm:p-6 shadow-md">
              <span className="text-xs font-bold text-rose-600 dark:text-rose-400 uppercase tracking-wider block mb-3">
                {language === 'bn' ? 'পোস্ট প্রিভিউ (ফেসবুক / হোয়াটসঅ্যাপ / এসএমএস)' : 'Post Text Preview'}
              </span>

              <div className="p-4 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200 font-mono whitespace-pre-wrap leading-relaxed shadow-inner">
                {compiledBloodPost}
              </div>

              <div className="mt-4 space-y-2">
                <button
                  onClick={handleCopyBlood}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow-md transition transform active:scale-95"
                >
                  {bloodCopied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>{language === 'bn' ? 'পোস্ট কপি হয়েছে!' : 'Post Copied!'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>{language === 'bn' ? 'সম্পূর্ণ পোস্ট কপি করুন' : 'Copy Full Post'}</span>
                    </>
                  )}
                </button>

                <a
                  href={`https://wa.me/?text=${encodeURIComponent(compiledBloodPost)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition active:scale-95"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{language === 'bn' ? 'হোয়াটসঅ্যাপ গ্রুপে শেয়ার করুন' : 'Share to WhatsApp Groups'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HOSPITALS & TRAUMA */}
      {activeSubTab === 'hospitals' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 text-xs sm:text-sm text-blue-900 dark:text-blue-200 flex items-center gap-3">
            <Info className="w-5 h-5 text-blue-600 shrink-0" />
            <span>
              {language === 'bn'
                ? 'বাংলাদেশের প্রধান সরকারি টারশিয়ারি মেডিকেল কলেজ ও বিশেষায়িত ট্রমা/বার্ন হাসপাতালগুলো ২৪ ঘণ্টা সার্বক্ষণিক জরুরি সেবা ও অ্যাম্বুলেন্স প্রদান করে।'
                : 'Apex government tertiary medical college hospitals and specialized trauma centers with 24/7 emergency dispatch.'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EMERGENCY_HOSPITALS.map((hosp) => (
              <div
                key={hosp.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                      {language === 'bn' ? hosp.nameBn : hosp.nameEn}
                    </h3>
                    <p className="text-xs text-rose-600 dark:text-rose-400 font-semibold mt-0.5">
                      {language === 'bn' ? hosp.specialtyBn : hosp.specialtyEn}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    {hosp.divisionBn} বিভাগ
                  </span>
                </div>

                <p className="text-xs text-slate-500">{hosp.addressBn}</p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-2">
                  <a
                    href={`tel:${hosp.phone}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    <span>{hosp.phone}</span>
                  </a>

                  <a
                    href={`tel:${hosp.ambulancePhone}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-sm transition"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-amber-300" />
                    <span>{language === 'bn' ? `অ্যাম্বুলেন্স: ${hosp.ambulancePhone}` : `Ambulance: ${hosp.ambulancePhone}`}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: FIRST AID EMERGENCY PROTOCOLS */}
      {activeSubTab === 'firstaid' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {FIRST_AID_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
                  <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-100">
                    {language === 'bn' ? guide.titleBn : guide.titleEn}
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300">
                    {language === 'bn' ? 'জরুরি প্রোটোকল' : 'Protocol'}
                  </span>
                </div>

                {/* Steps */}
                <div>
                  <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mb-2">
                    {language === 'bn' ? 'ধাপে ধাপে তাৎক্ষণিক করণীয়:' : 'Immediate Action Steps:'}
                  </h4>
                  <ol className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-decimal pl-4 leading-relaxed">
                    {(language === 'bn' ? guide.stepsBn : guide.stepsEn).map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>

                {/* Warnings */}
                {guide.warningsBn && guide.warningsBn.length > 0 && (
                  <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs space-y-1">
                    <h5 className="font-bold text-amber-900 dark:text-amber-200 flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                      <span>{language === 'bn' ? 'যা কখনই করবেন না (কঠোর নিষেধ):' : 'Never Do (Strict Warnings):'}</span>
                    </h5>
                    <ul className="list-disc pl-4 space-y-1 text-amber-800 dark:text-amber-300 text-[11px]">
                      {guide.warningsBn.map((warn, wIdx) => (
                        <li key={wIdx}>{warn}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
