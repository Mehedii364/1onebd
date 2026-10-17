import { Language } from './index';

export type AdminType =
  | 'division'
  | 'district'
  | 'upazila'
  | 'thana'
  | 'city_corporation'
  | 'municipality'
  | 'union_parishad'
  | 'ward';

export type VerificationStatus = 'verified' | 'provisional' | 'under_review';

export interface AdministrativeLocation {
  id: string; // e.g. "div-dhaka", "dist-gazipur", "upz-kaliakair", "up-mouchak"
  parentId: string | null; // e.g. "dist-gazipur"
  nameBn: string; // বাংলা নাম, e.g. "মৌচাক"
  nameEn: string; // ইংরেজি নাম, e.g. "Mouchak"
  adminType: AdminType;
  bbsGeocode?: string; // BBS 2-digit / 4-digit / 6-digit / 8-digit geocode
  postalCode?: string; // ডাকঘর পোস্ট কোড (if applicable)
  headquartersBn?: string;
  headquartersEn?: string;
  lat?: number;
  lng?: number;
  areaSqKm?: number;
  population2022?: number;
  officialWebsite?: string;
  chairmanOrAdminBn?: string;
  contactNumber?: string;
  source: string; // e.g. "বাংলাদেশ জাতীয় তথ্য বাতায়ন ও এলজিডি ডাটাবেজ"
  sourceUrl?: string;
  verificationStatus: VerificationStatus;
  isActive: boolean;
  effectiveDate?: string;
  createdAt: string;
  updatedAt: string;
  childCount?: number;
}

export interface LocationBreadcrumb {
  id: string;
  nameBn: string;
  nameEn: string;
  adminType: AdminType;
}

export interface LocationAuditLog {
  id: string;
  locationId: string;
  locationName: string;
  action: 'CREATE' | 'UPDATE' | 'DEACTIVATE' | 'ACTIVATE' | 'IMPORT';
  actorRole: 'admin' | 'editor';
  actorName: string;
  timestamp: string;
  detailsBn: string;
  detailsEn: string;
  changedFields?: Record<string, { before: any; after: any }>;
}

export type AdminRole = 'admin' | 'editor' | 'viewer';
