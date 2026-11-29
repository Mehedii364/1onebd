import { useState, useEffect } from 'react';
import { UserRole, UserRoleInfo } from '../types';

export const USER_ROLES: Record<UserRole, UserRoleInfo> = {
  user: {
    id: 'user',
    labelBn: 'সাধারণ নাগরিক (ইউজার)',
    labelEn: 'Citizen (General User)',
    badgeBn: 'নাগরিক',
    badgeEn: 'Citizen',
    color: 'bg-emerald-600 text-white',
    descriptionBn: 'সকল নাগরিক সেবা অনুসন্ধান, সরকারি ফি ক্যালকুলেটর, জিডি ও দরখাস্ত ড্রাফটিং এবং সরাসরি মতামত প্রদানের পূর্ণ সুবিধা।',
    descriptionEn: 'Full access to citizen service guides, official fee calculators, GD draft generator, and feedback submissions.',
    permissionsBn: [
      'নাগরিক সেবা ও নির্দেশিকা অনুসন্ধান',
      'ফি ক্যালকুলেটর ও অনলাইন ড্রাফটার ব্যবহার',
      'জরুরি ৯৯৯ ও পুলিশ ওসির সাথে সরাসরি যোগাযোগ',
      'অনুপস্থিত তথ্যের রিপোর্ট ও নাগরিক মতামত প্রদান',
      'আবহাওয়া ও জেলাভিত্তিক হাসপাতাল/ফায়ার সন্ধান',
    ],
    permissionsEn: [
      'Search citizen services and official directories',
      'Use official fee calculators & legal drafter',
      'Direct dial 999 and police station duty officers',
      'Submit community feedback & report missing data',
      'Check live divisional weather & local facilities',
    ],
  },
  editor: {
    id: 'editor',
    labelBn: 'তথ্য সম্পাদক (এডিটর)',
    labelEn: 'Content Editor',
    badgeBn: 'সম্পাদক',
    badgeEn: 'Editor',
    color: 'bg-blue-600 text-white',
    descriptionBn: 'সরকারি সার্কুলার ও সেবার নির্দেশিকা যাচাই, সংশোধনী নোট তৈরি, চেকলিস্ট হালনাগাদ ও উপাত্ত রিপোর্ট ডাউনলোড করার অনুমতি।',
    descriptionEn: 'Review official gazettes, draft service update notes, update document checklists, and export verified analytics.',
    permissionsBn: [
      'নাগরিক সেবার বিবরণী ও চেকলিস্ট পর্যালোচনা',
      'নতুন সরকারি প্রজ্ঞাপন ও সার্কুলার ড্রাফট প্রস্তুত',
      'প্রশাসনিক ডাটাবেজের তথ্যের শুদ্ধতা নিরীক্ষা',
      'অ্যানালিটিক্স ও ট্রাফিক উপাত্ত CSV ফরম্যাটে ডাউনলোড',
    ],
    permissionsEn: [
      'Review service procedures and checklist accuracy',
      'Draft new public circulars & recruitment notices',
      'Verify administrative geocode database records',
      'Download comprehensive analytics reports in CSV',
    ],
  },
  moderator: {
    id: 'moderator',
    labelBn: 'কমিউনিটি মডারেটর (মডারেটর)',
    labelEn: 'Community Moderator',
    badgeBn: 'মডারেটর',
    badgeEn: 'Moderator',
    color: 'bg-purple-600 text-white',
    descriptionBn: 'নাগরিকদের মতামত ও অনুপস্থিত তথ্যের রিপোর্ট যাচাই, অসঙ্গতি অনুমোদন/বাতিল এবং তথ্যের গুণগত মান নিশ্চিতকরণ।',
    descriptionEn: 'Review citizen feedbacks, moderate missing info reports, approve/reject correction requests, and maintain quality.',
    permissionsBn: [
      'নাগরিক মতামত ও নতুন ক্যাটাগরি প্রস্তাব যাচাই ও অনুমোদন',
      'তথ্যের অসঙ্গতি সংশোধন (Correction Reports) রিভিউ',
      'অনুপযুক্ত বা ভুল মন্তব্য ফিল্টারিং ও স্প্যাম প্রতিরোধ',
      'নাগরিকদের প্রশ্নের অফিশিয়াল দিকনির্দেশনা ও নোট সংযোজন',
    ],
    permissionsEn: [
      'Review and approve citizen feedback & category suggestions',
      'Process correction reports & audit field discrepancies',
      'Filter inappropriate inquiries and prevent spam',
      'Attach official resolution notes to community requests',
    ],
  },
  admin: {
    id: 'admin',
    labelBn: 'সিস্টেম অ্যাডমিনিস্ট্রেটর (সুপার অ্যাডমিন)',
    labelEn: 'System Administrator (Admin)',
    badgeBn: 'অ্যাডমিন',
    badgeEn: 'Admin',
    color: 'bg-rose-600 text-white',
    descriptionBn: 'প্ল্যাটফর্মের পূর্ণ নিয়ন্ত্রণ, অডিট লগ সংরক্ষণ, ডাটাবেজ স্বাস্থ্য নিরীক্ষণ ও নিরাপত্তা ব্যবস্থাপনা।',
    descriptionEn: 'Complete administrative control, audit logs, system telemetry, security audit, and portal governance.',
    permissionsBn: [
      'প্ল্যাটফর্মের সকল সেটিংস ও অডিট লগে পূর্ণ প্রবেশাধিকার',
      'লাইভ ট্রাফিক, ভিজিটর কাউন্টার ও ক্লিক অ্যানালিটিক্স তদারকি',
      'সার্ভার কনফিগারেশন ও ক্লাউড রান ডিপ্লয়মেন্ট তদারকি',
      'নতুন অডিট এন্ট্রি ও রিভিশন হিস্ট্রি সংরক্ষণ',
    ],
    permissionsEn: [
      'Full administrative access to all portal modules',
      'Monitor visitor counters, clicker metrics & live traffic',
      'Inspect production telemetry & deployment health',
      'Record permanent audit logs & publish official updates',
    ],
  },
};

const STORAGE_ROLE_KEY = 'onebd_active_role';

export function useUserRole() {
  const [role, setRoleState] = useState<UserRole>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_ROLE_KEY) as UserRole;
      if (stored && USER_ROLES[stored]) return stored;
      return 'user';
    } catch {
      return 'user';
    }
  });

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    try {
      localStorage.setItem(STORAGE_ROLE_KEY, newRole);
      // Synchronize with existing auth role in session storage for compatibility
      if (newRole === 'admin' || newRole === 'editor') {
        sessionStorage.setItem('onebd_auth_role', newRole);
      } else {
        sessionStorage.removeItem('onebd_auth_role');
      }
    } catch {}
  };

  return {
    role,
    setRole,
    roleInfo: USER_ROLES[role],
    allRoles: USER_ROLES,
  };
}
