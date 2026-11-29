import React from 'react';
import {
  Bell,
  FileCheck2,
  Home,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { Language } from '../types';

interface MobileBottomNavProps {
  language: Language;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onOpenNotifications: () => void;
  onOpenSearch: () => void;
  unreadNotificationsCount: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  language,
  activeTab,
  onTabChange,
  onOpenNotifications,
  onOpenSearch,
  unreadNotificationsCount,
}) => {
  const navItems = [
    {
      id: 'home',
      icon: Home,
      labelBn: 'হোম',
      labelEn: 'Home',
      isActive: activeTab === 'home',
      onClick: () => {
        onTabChange('home');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      id: 'services',
      icon: FileCheck2,
      labelBn: 'নাগরিক সেবা',
      labelEn: 'Services',
      isActive: activeTab === 'services',
      onClick: () => onTabChange('services'),
    },
    {
      id: 'emergency',
      icon: ShieldAlert,
      labelBn: 'জরুরি ৯৯৯',
      labelEn: 'SOS 999',
      isActive: activeTab === 'emergency',
      isUrgent: true,
      onClick: () => onTabChange('emergency'),
    },
    {
      id: 'notifications',
      icon: Bell,
      labelBn: 'বিজ্ঞপ্তি',
      labelEn: 'Alerts',
      isActive: activeTab === 'notifications',
      badge: unreadNotificationsCount,
      onClick: onOpenNotifications,
    },
    {
      id: 'search',
      icon: Search,
      labelBn: 'খুঁজুন',
      labelEn: 'Search',
      isActive: false,
      onClick: onOpenSearch,
    },
  ];

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 pb-[env(safe-area-inset-bottom)] shadow-lg"
      aria-label={language === 'bn' ? 'মোবাইল দ্রুত নেভিগেশন' : 'Mobile quick navigation'}
    >
      <div className="grid grid-cols-5 max-w-xl mx-auto">
        {navItems.map((item) => {
          const IconComp = item.icon;
          return (
            <button
              key={item.id}
              onClick={item.onClick}
              className={`relative flex flex-col items-center justify-center min-h-[54px] py-1.5 px-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#006A4E] ${
                item.isActive
                  ? 'text-[#006A4E] dark:text-emerald-400 font-bold'
                  : item.isUrgent
                  ? 'text-rose-600 dark:text-rose-400 hover:bg-rose-50/50 dark:hover:bg-rose-950/30'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <div className="relative">
                <IconComp className="w-5 h-5" />
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#F42A41] text-white text-[9px] font-bold flex items-center justify-center leading-none tabular-nums">
                    {item.badge > 99 ? '99+' : item.badge}
                  </span>
                )}
              </div>
              <span className="mt-1 truncate max-w-full leading-none">
                {language === 'bn' ? item.labelBn : item.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
