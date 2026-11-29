import React, { useState, useMemo, useEffect } from 'react';
import {
  Search,
  ExternalLink,
  BookOpen,
  Star,
  Globe,
  Share2,
  Check,
  Sparkles,
  Bookmark,
  Calendar,
  Layers,
  ArrowUpRight,
  TrendingUp,
  Radio,
  FileText,
  Filter,
  X,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { Language, NewspaperCategory, NewspaperItem } from '../types';
import { NEWSPAPER_CATEGORIES, NEWSPAPERS_DATA } from '../data/newspaperData';
import { trackClick } from '../services/analyticsService';

interface NewspaperEpaperPortalProps {
  language: Language;
}

const STORAGE_FAVORITES_KEY = 'onebd_favorite_newspapers';

export const NewspaperEpaperPortal: React.FC<NewspaperEpaperPortalProps> = ({ language }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<NewspaperCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Favorite / Pinned Newspapers State
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_FAVORITES_KEY);
      return saved ? JSON.parse(saved) : ['samakal', 'ittefaq', 'jugantor', 'financialexpress'];
    } catch {
      return ['samakal', 'ittefaq', 'jugantor', 'financialexpress'];
    }
  });

  const toggleFavorite = (paperId: string) => {
    setFavorites((prev) => {
      const next = prev.includes(paperId) ? prev.filter((id) => id !== paperId) : [...prev, paperId];
      try {
        localStorage.setItem(STORAGE_FAVORITES_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleCopyLink = (paper: NewspaperItem) => {
    navigator.clipboard.writeText(paper.epaperUrl || paper.portalUrl);
    setCopiedId(paper.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleOpenEpaper = (paper: NewspaperItem) => {
    trackClick(`epaper.${paper.id}`, 'epaper_read', '/newspapers');
    window.open(paper.epaperUrl, '_blank', 'noopener,noreferrer');
  };

  const handleOpenPortal = (paper: NewspaperItem) => {
    trackClick(`news_portal.${paper.id}`, 'news_portal', '/newspapers');
    window.open(paper.portalUrl, '_blank', 'noopener,noreferrer');
  };

  // Filtered List
  const filteredNewspapers = useMemo(() => {
    return NEWSPAPERS_DATA.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchesCategory;

      const matchesSearch =
        item.nameBn.toLowerCase().includes(query) ||
        item.nameEn.toLowerCase().includes(query) ||
        item.taglineBn.toLowerCase().includes(query) ||
        item.taglineEn.toLowerCase().includes(query) ||
        (item.country && item.country.toLowerCase().includes(query)) ||
        item.categoryBn.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Favorite Items List
  const favoriteNewspapers = useMemo(() => {
    return NEWSPAPERS_DATA.filter((p) => favorites.includes(p.id));
  }, [favorites]);

  // Current Date in Bengali & English
  const todayFormatted = useMemo(() => {
    const now = new Date();
    const enDate = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const bnDate = now.toLocaleDateString('bn-BD', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return { enDate, bnDate };
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Hero Header Section */}
      <div className="relative rounded-3xl bg-gradient-to-br from-[#004D38] via-[#006A4E] to-[#0A261C] p-6 sm:p-10 text-white overflow-hidden shadow-xl border border-emerald-800">
        <div className="absolute -right-12 -top-12 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />
        <div className="absolute right-20 bottom-0 w-60 h-60 rounded-full bg-amber-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-emerald-200">
            <Radio className="w-3.5 h-3.5 text-red-400 animate-pulse" />
            <span>{language === 'bn' ? 'জাতীয় ও আন্তর্জাতিক সংবাদপত্র হাব' : 'National & International Press Portal'}</span>
            <span className="text-emerald-300">·</span>
            <span className="text-[11px] font-normal">{todayFormatted.bnDate}</span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
            {language === 'bn'
              ? 'বাংলাদেশের জনপ্রিয় ফ্রি ই-পেপার ও সংবাদপত্র পোর্টাল'
              : 'Free Online e-Papers & National Newspapers Portal'}
          </h1>

          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed max-w-3xl">
            {language === 'bn'
              ? 'সমকাল, যুগান্তর, ইত্তেফাক, কালের কণ্ঠ, বাংলাদেশ প্রতিদিন, ঢাকা ট্রিবিউন, দ্য ফাইন্যান্সিয়াল এক্সপ্রেস ও আন্তর্জাতিক শীর্ষ মিডিয়ার মূল মুদ্রণ সংস্করণ অনলাইনে বিনামূল্যে সরাসরি পাঠ করুন।'
              : 'Direct verified links to live electronic papers (e-Papers), print replica editions, and online news portals for Bangladesh and global journalism.'}
          </p>

          {/* Quick Stats Strip */}
          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs">
            <div className="px-3 py-1.5 rounded-xl bg-black/20 border border-white/10 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-bold">{NEWSPAPERS_DATA.length}+</span>
              <span className="text-emerald-200">{language === 'bn' ? 'টি বিশ্বস্ত পত্রিকা' : 'Verified Newspapers'}</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-black/20 border border-white/10 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-bold">১০০% ফ্রি</span>
              <span className="text-emerald-200">{language === 'bn' ? 'অনলাইন ই-পেপার' : 'Free e-Paper Editions'}</span>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-black/20 border border-white/10 flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-sky-300" />
              <span className="font-bold">৮ বিভাগ ও বিশ্ব</span>
              <span className="text-emerald-200">{language === 'bn' ? 'আঞ্চলিক কভারেজ' : 'Regional & Global'}</span>
            </div>
          </div>

          {/* Search Box */}
          <div className="pt-2 max-w-2xl">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'bn'
                    ? 'পত্রিকার নাম, ক্যাটাগরি বা ভাষা দিয়ে খুঁজুন (যেমন: সমকাল, ইত্তেফাক, BBC)...'
                    : 'Search newspaper by title or category (e.g. Samakal, Dhaka Tribune, BBC)...'
                }
                className="w-full pl-12 pr-10 py-3.5 rounded-2xl bg-white text-slate-800 text-sm font-medium shadow-lg placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-emerald-400/40 transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Category Pills Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {NEWSPAPER_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition shadow-xs ${
                isSelected
                  ? 'bg-[#006A4E] text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{language === 'bn' ? cat.labelBn : cat.labelEn}</span>
              {cat.id === 'all' && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                  {NEWSPAPERS_DATA.length}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Pinned / Favorite Newspapers Ribbon (If any) */}
      {favoriteNewspapers.length > 0 && !searchQuery && selectedCategory === 'all' && (
        <div className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-2xl p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <h3 className="text-sm font-extrabold text-amber-900 dark:text-amber-200">
                {language === 'bn' ? 'আপনার পিন করা প্রিয় পত্রিকা (Favorites)' : 'Your Pinned Favorite Newspapers'}
              </h3>
            </div>
            <span className="text-[11px] text-amber-800 dark:text-amber-400 font-medium">
              {language === 'bn' ? 'দ্রুত ই-পেপার পড়তে ক্লিক করুন' : 'Click to launch e-Paper directly'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {favoriteNewspapers.map((paper) => (
              <div
                key={paper.id}
                className="bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/60 rounded-xl p-3 flex flex-col justify-between hover:shadow-md transition group relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      ই-পেপার
                    </span>
                    <button
                      onClick={() => toggleFavorite(paper.id)}
                      className="text-amber-500 hover:text-slate-400"
                      title="Remove from favorites"
                    >
                      <Star className="w-3.5 h-3.5 fill-amber-500" />
                    </button>
                  </div>
                  <div className="font-black text-sm text-slate-900 dark:text-white truncate">
                    {language === 'bn' ? paper.nameBn : paper.nameEn}
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEpaper(paper)}
                    className="flex-1 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold flex items-center justify-center gap-1 transition"
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>{language === 'bn' ? 'পড়ুন' : 'Read'}</span>
                  </button>
                  <button
                    onClick={() => handleOpenPortal(paper)}
                    className="p-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-600 dark:text-slate-300 rounded-lg text-xs"
                    title="Website Portal"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Main Newspapers Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div>
            <span>{language === 'bn' ? 'মোট ফলাফল:' : 'Total Results:'} </span>
            <strong className="text-slate-900 dark:text-white">{filteredNewspapers.length}</strong>
            <span> {language === 'bn' ? 'টি সংবাদপত্র' : 'newspapers'}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>{language === 'bn' ? 'সরাসরি ডিজিটাল প্রিন্ট কপি' : 'Official digital print copies'}</span>
          </div>
        </div>

        {filteredNewspapers.length === 0 ? (
          <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {language === 'bn' ? 'কোনো সংবাদপত্র খুঁজে পাওয়া যায়নি' : 'No newspapers found'}
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              {language === 'bn'
                ? 'বানান পরীক্ষা করুন অথবা অন্য কোনো ক্যাটাগরি নির্বাচন করুন।'
                : 'Try adjusting your search terms or select a different category filter.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 bg-[#006A4E] text-white text-xs font-bold rounded-xl"
            >
              {language === 'bn' ? 'সকল পত্রিকা দেখুন' : 'Show All'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredNewspapers.map((paper) => {
              const isFav = favorites.includes(paper.id);
              const isCopied = copiedId === paper.id;

              return (
                <div
                  key={paper.id}
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs hover:shadow-lg hover:border-emerald-500/40 dark:hover:border-emerald-600/40 transition-all flex flex-col justify-between group"
                >
                  {/* Top Card Row */}
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      {/* Name Badge */}
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 rounded-xl ${paper.accentColor} text-white font-black text-sm flex items-center justify-center shadow-xs shrink-0 select-none`}
                        >
                          {paper.logoText.slice(0, 2)}
                        </div>
                        <div>
                          <h4 className="font-black text-base text-slate-900 dark:text-white group-hover:text-[#006A4E] dark:group-hover:text-emerald-400 transition">
                            {language === 'bn' ? paper.nameBn : paper.nameEn}
                          </h4>
                          <span className="text-[11px] text-slate-500 dark:text-slate-400 block truncate">
                            {language === 'bn' ? paper.taglineBn : paper.taglineEn}
                          </span>
                        </div>
                      </div>

                      {/* Favorite Pin Button */}
                      <button
                        onClick={() => toggleFavorite(paper.id)}
                        className={`p-1.5 rounded-lg transition shrink-0 ${
                          isFav
                            ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/60'
                            : 'text-slate-400 hover:text-amber-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                        }`}
                        title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'fill-amber-500' : ''}`} />
                      </button>
                    </div>

                    {/* Metadata Pills */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-3">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                        <Sparkles className="w-2.5 h-2.5 text-emerald-500" />
                        <span>{language === 'bn' ? 'ফ্রি ই-পেপার' : 'Free e-Paper'}</span>
                      </span>

                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {language === 'bn' ? paper.categoryBn : paper.categoryEn}
                      </span>

                      {paper.country && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                          {paper.country}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                      {language === 'bn' ? paper.descriptionBn : paper.descriptionEn}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
                    {/* Primary Button: Launch e-Paper */}
                    <button
                      onClick={() => handleOpenEpaper(paper)}
                      className="flex-1 py-2 px-3 bg-[#006A4E] hover:bg-[#00543E] active:scale-[0.98] text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'ই-পেপার পড়ুন' : 'Read e-Paper'}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-80" />
                    </button>

                    {/* Secondary: Online News Portal */}
                    <button
                      onClick={() => handleOpenPortal(paper)}
                      className="py-2 px-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold text-xs rounded-xl transition flex items-center gap-1"
                      title={language === 'bn' ? 'অনলাইন নিউজ পোর্টাল দেখুন' : 'Visit Web Portal'}
                    >
                      <Globe className="w-3.5 h-3.5 text-slate-500" />
                      <span className="hidden sm:inline">{language === 'bn' ? 'ওয়েব' : 'Web'}</span>
                    </button>

                    {/* Copy Link Button */}
                    <button
                      onClick={() => handleCopyLink(paper)}
                      className={`py-2 px-2.5 rounded-xl transition text-xs font-semibold ${
                        isCopied
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                      title={language === 'bn' ? 'ই-পেপার লিংক কপি করুন' : 'Copy link'}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Helpful Tips for Reading e-Paper */}
      <div className="bg-gradient-to-r from-emerald-50 via-teal-50 to-blue-50 dark:from-emerald-950/20 dark:via-teal-950/20 dark:to-blue-950/20 border border-emerald-200/80 dark:border-emerald-900/40 rounded-2xl p-5 text-xs text-slate-700 dark:text-slate-300 space-y-2">
        <div className="flex items-center gap-2 font-bold text-emerald-900 dark:text-emerald-300 text-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>{language === 'bn' ? 'ই-পেপার পাঠকদের জন্য সহায়ক টিপস:' : 'Helpful e-Paper Reading Tips:'}</span>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          <li className="flex items-start gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
            <span>
              {language === 'bn'
                ? 'যেকোনো পত্রিকার ওপরের তারা (Star) আইকনে ক্লিক করে প্রিয় তালিকায় পিন করে রাখুন।'
                : 'Click the star icon to pin your most read papers to your top Favorites bar.'}
            </span>
          </li>
          <li className="flex items-start gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
            <span>
              {language === 'bn'
                ? 'ই-পেপার পেজে ডাবল ক্লিক করে যেকোনো খবর জুম করে সুবিধাজনকভাবে পড়া যায়।'
                : 'Double click on any page in the e-Paper to zoom into individual columns or articles.'}
            </span>
          </li>
          <li className="flex items-start gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0" />
            <span>
              {language === 'bn'
                ? 'সকল ই-পেপার সরাসরি অফিসিয়াল পত্রিকা কর্তৃপক্ষের নিজস্ব ক্লাউড সার্ভার থেকে প্রদর্শিত হয়।'
                : 'All e-Papers are securely served directly from the official publishers verified domains.'}
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
};
