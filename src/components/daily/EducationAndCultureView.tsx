import React, { useState } from 'react';
import {
  Building,
  Award,
  HardDrive,
  Compass,
  Calendar,
  Search,
  ExternalLink,
  MapPin,
  Download,
} from 'lucide-react';
import { extendedPlatformService } from '../../services/extendedPlatformService';
import { Language } from '../../types';

interface EducationAndCultureViewProps {
  language: Language;
  feature: 'institution' | 'scholarship' | 'library' | 'visitor' | 'events';
}

export const EducationAndCultureView: React.FC<EducationAndCultureViewProps> = ({
  language,
  feature,
}) => {
  // Institution state
  const [instQuery, setInstQuery] = useState('');
  const [instDistrict, setInstDistrict] = useState('all');
  const institutions = extendedPlatformService.searchInstitutions(
    instQuery,
    instDistrict === 'all' ? undefined : instDistrict
  );

  // Scholarship state
  const [scholLevel, setScholLevel] = useState('all');
  const [scholQuery, setScholQuery] = useState('');
  const scholarships = extendedPlatformService.getScholarships(
    scholLevel === 'all' ? undefined : scholLevel,
    scholQuery
  );

  // Library state
  const [libCat, setLibCat] = useState('all');
  const [libQuery, setLibQuery] = useState('');
  const books = extendedPlatformService.getDigitalLibrary(
    libCat === 'all' ? undefined : libCat,
    libQuery
  );

  // Visitor spots state
  const [spotDistrict, setSpotDistrict] = useState('all');
  const [spotQuery, setSpotQuery] = useState('');
  const spots = extendedPlatformService.getVisitorSpots(
    spotDistrict === 'all' ? undefined : spotDistrict,
    spotQuery
  );

  // Events state
  const [eventQuery, setEventQuery] = useState('');
  const events = extendedPlatformService.getCommunityEvents(eventQuery);

  if (feature === 'institution') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-purple-600">
              <Building className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'শিক্ষা প্রতিষ্ঠান সন্ধান ও EIIN ডিরেক্টরি' : 'Educational Institution Finder (EIIN)'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'ইআইআইএন (EIIN) কোড, শিক্ষা বোর্ড, জেলা ও উপজেলার অনুমোদিত স্কুল, কলেজ, মাদ্রাসা ও বিশ্ববিদ্যালয়।'
                  : 'Search verified schools, colleges, madrasahs, and universities with EIIN codes and boards.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={instQuery}
                onChange={(e) => setInstQuery(e.target.value)}
                placeholder={language === 'bn' ? 'প্রতিষ্ঠান বা EIIN কোড (যেমন: 121045, নটর ডেম)...' : 'Search school, college, or EIIN...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div>
              <select
                value={instDistrict}
                onChange={(e) => setInstDistrict(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="all">সকল জেলা (All Districts)</option>
                <option value="ঢাকা">ঢাকা</option>
                <option value="গাইবান্ধা">গাইবান্ধা</option>
                <option value="রংপুর">রংপুর</option>
                <option value="চট্টগ্রাম">চট্টগ্রাম</option>
                <option value="রাজশাহী">রাজশাহী</option>
                <option value="সিলেট">সিলেট</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {institutions.map((inst) => (
            <div
              key={inst.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{inst.nameBn}</h3>
                  <span className="text-slate-400 text-[11px] flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {inst.districtNameBn}, {inst.upazilaNameBn}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300">
                  EIIN: {inst.eiinNumber}
                </span>
              </div>

              <div className="space-y-1 text-slate-600 dark:text-slate-300">
                <p><strong>শিক্ষা বোর্ড:</strong> {inst.educationBoard}</p>
                <p><strong>ধরন:</strong> {inst.typeBn}</p>
                {inst.phone && <p><strong>ফোন:</strong> <span className="font-mono">{inst.phone}</span></p>}
              </div>

              {inst.website && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <a
                    href={inst.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-700 font-bold inline-flex items-center gap-1"
                  >
                    <span>ওয়েবসাইটে যান</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'scholarship') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-600">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'দেশি-বিদেশি স্কলারশিপ ও ফেলোশিপ হাব' : 'Scholarship & Fellowship Directory'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'বঙ্গবন্ধু ফেলোশিপ, প্রধানমন্ত্রী ফেলোশিপ, শেভেনিং ও ইরাসমাস মুন্ডুস ফুল ফান্ডেড স্কলারশিপের নির্দেশিকা।'
                  : 'Bangabandhu Fellowship, PM Fellowship, Chevening, and global scholarships for Bangladeshis.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={scholQuery}
                onChange={(e) => setScholQuery(e.target.value)}
                placeholder={language === 'bn' ? 'স্কলারশিপ বা দেশ খুঁজুন...' : 'Search scholarship or country...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div>
              <select
                value={scholLevel}
                onChange={(e) => setScholLevel(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="all">সকল স্তর (All Levels)</option>
                <option value="undergraduate">স্নাতক (Undergraduate)</option>
                <option value="masters">মাস্টার্স (Masters)</option>
                <option value="phd">পিএইচডি (PhD)</option>
                <option value="hsc">এইচএসসি (HSC)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scholarships.map((s) => (
            <div
              key={s.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{s.programTitleBn}</h3>
                  <span className="text-slate-400 text-[11px]">{s.providerOrgBn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                  {s.coverageTypeBn}
                </span>
              </div>

              <div className="space-y-1 text-slate-600 dark:text-slate-300">
                <p><strong>যোগ্যতা:</strong> {s.eligibilityBn.join(', ')}</p>
                <p className="text-rose-600 dark:text-rose-400 font-semibold">
                  আবেদনের শেষ তারিখ: {s.applicationDeadline}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <a
                  href={s.officialPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold inline-flex items-center gap-1.5 transition"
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

  if (feature === 'library') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600">
              <HardDrive className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'এনসিটিবি ও জাতীয় ডিজিটাল লাইব্রেরি' : 'NCTB & National Digital Library'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'প্রথম থেকে দ্বাদশ শ্রেণির জাতীয় পাঠ্যবই (NCTB), গণপ্রজাতন্ত্রী বাংলাদেশের সংবিধান ও আইন ভাণ্ডার।'
                  : 'Official NCTB textbooks (Class 1-12), Bangladesh Constitution, and statutory acts in PDF.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={libQuery}
                onChange={(e) => setLibQuery(e.target.value)}
                placeholder={language === 'bn' ? 'বই বা পাঠ্যসূচি খুঁজুন...' : 'Search book or curriculum...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div>
              <select
                value={libCat}
                onChange={(e) => setLibCat(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="all">সকল ক্যাটাগরি (All Resources)</option>
                <option value="nctb_textbook">এনসিটিবি পাঠ্যবই (NCTB)</option>
                <option value="law_constitution">সংবিধান ও আইন</option>
                <option value="history_heritage">ইতিহাস ও ঐতিহ্য</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((b) => (
            <div
              key={b.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{b.titleBn}</h3>
                  <span className="text-slate-400 text-[11px]">{b.authorBn}</span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                  {b.format} · {b.fileSizeLabel}
                </span>
              </div>

              <div className="space-y-1 text-slate-600 dark:text-slate-300">
                <p><strong>প্রকাশক:</strong> {b.publisherBn}</p>
                <p><strong>লাইসেন্স:</strong> {b.licenseType}</p>
              </div>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <a
                  href={b.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-600 hover:text-emerald-700 font-bold inline-flex items-center gap-1"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>বিনামূল্যে ডাউনলোড</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (feature === 'visitor') {
    return (
      <div className="space-y-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950 text-amber-600">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">
                {language === 'bn' ? 'জাতীয় দর্শনীয় স্থান ও ঐতিহ্য গাইড' : 'National Tourism & Heritage Spots'}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'সুন্দরবন, কক্সবাজার, সাজেক ভ্যালি, শ্রীমঙ্গল ও প্রত্নতাত্ত্বিক স্থানের টিকিট, ভ্রমণ রুট ও তথ্য।'
                  : 'Official guide to Sundarbans, Cox\'s Bazar, Sajek, historical landmarks and entry fees.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={spotQuery}
                onChange={(e) => setSpotQuery(e.target.value)}
                placeholder={language === 'bn' ? 'দর্শনীয় স্থান খুঁজুন...' : 'Search tourist spot...'}
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
            </div>

            <div>
              <select
                value={spotDistrict}
                onChange={(e) => setSpotDistrict(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              >
                <option value="all">সকল জেলা (All Districts)</option>
                <option value="কক্সবাজার">কক্সবাজার</option>
                <option value="খুলনা">খুলনা (সুন্দরবন)</option>
                <option value="রাঙ্গামাটি">রাঙ্গামাটি / সাজেক</option>
                <option value="মৌলভীবাজার">মৌলভীবাজার (শ্রীমঙ্গল)</option>
                <option value="নওগাঁ">নওগাঁ (সোমপুর মহাবিহার)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {spots.map((spot) => (
            <div
              key={spot.id}
              className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{spot.spotNameBn}</h3>
                  <span className="text-slate-400 text-[11px] flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {spot.districtNameBn}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                  {spot.category}
                </span>
              </div>

              <div className="space-y-1 text-slate-600 dark:text-slate-300">
                <p><strong>প্রবেশ টিকেট:</strong> {spot.entryTicketPriceBn}</p>
                <p><strong>পরিদর্শনের সময়:</strong> {spot.visitingHoursBn} ({spot.closedDayBn})</p>
                <p><strong>কীভাবে যাবেন:</strong> {spot.howToReachBn}</p>
              </div>

              {spot.officialSourceUrl && (
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                  <a
                    href={spot.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-600 hover:text-amber-700 font-bold inline-flex items-center gap-1"
                  >
                    <span>পর্যটন তথ্য</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Feature Events Calendar
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950 text-rose-600">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'জাতীয় মেলা ও ইভেন্ট ক্যালেন্ডার' : 'National Events & Fair Calendar'}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'অমর একুশে বইমেলা, ঢাকা আন্তর্জাতিক বাণিজ্য মেলা, জাতীয় বৃক্ষমেলা ও জাতীয় উৎসবের সময়সূচি।'
                : 'National fairs including Ekushey Boi Mela, DITF, Tree Fair, and cultural celebrations.'}
            </p>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={eventQuery}
              onChange={(e) => setEventQuery(e.target.value)}
              placeholder={language === 'bn' ? 'মেলা বা ইভেন্ট অনুসন্ধান...' : 'Search event...'}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{ev.titleBn}</h3>
                <span className="text-slate-400 text-[11px] flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {ev.venueBn}, {ev.districtNameBn}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                {ev.category}
              </span>
            </div>

            <div className="space-y-1 text-slate-600 dark:text-slate-300">
              <p className="font-semibold text-rose-600 dark:text-rose-400">
                সময়সূচি: {ev.startDate} থেকে {ev.endDate}
              </p>
              <p><strong>আয়োজক:</strong> {ev.organizerBn}</p>
              <p><strong>প্রবেশ ফি:</strong> {ev.entryFeeBn}</p>
            </div>

            {ev.officialEventUrl && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <a
                  href={ev.officialEventUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-rose-600 hover:text-rose-700 font-bold inline-flex items-center gap-1"
                >
                  <span>অফিসিয়াল তথ্য</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
