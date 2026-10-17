export type TicketCategoryType =
  | 'bus'
  | 'train'
  | 'flight'
  | 'launch'
  | 'ferry'
  | 'international_transport'
  | 'metro_urban'
  | 'cruise_ship'
  | 'helicopter'
  | 'cinema'
  | 'concert_event'
  | 'sports'
  | 'theatre'
  | 'theme_park'
  | 'museum_fair'
  | 'tourist_attraction'
  | 'travel_marketplace'
  | 'other_ticket';

export type ProviderClassification =
  | 'official'
  | 'authorized_reseller'
  | 'marketplace'
  | 'unverified';

export type VerificationState =
  | 'verified'
  | 'partially_verified'
  | 'requires_manual_review'
  | 'not_found';

export type BookingMethod = 'website' | 'app' | 'counter_or_web' | 'online_marketplace';

export type ServiceScope = 'domestic' | 'international' | 'both';

export interface TicketCategory {
  id: TicketCategoryType;
  group: 'transportation' | 'entertainment_events';
  nameBn: string;
  nameEn: string;
  descriptionBn: string;
  descriptionEn: string;
  iconName: string;
  badgeCount?: number;
}

export interface TicketProvider {
  id: string;
  nameBn: string;
  nameEn: string;
  category: TicketCategoryType;
  subcategoryBn: string;
  subcategoryEn: string;
  officialWebsiteUrl: string;
  directBookingUrl: string;
  descriptionBn: string;
  descriptionEn: string;
  classification: ProviderClassification;
  verificationStatus: VerificationState;
  lastVerificationDate: string;
  sourceUrl: string;
  evidenceNotes: string;
  serviceScope: ServiceScope;
  country: string;
  routesOrCoverageBn: string;
  routesOrCoverageEn: string;
  bookingMethod: BookingMethod;
  supportedCurrencies: string[];
  supportedLanguages: string[];
  isFeatured?: boolean;
  isActive: boolean;
  helpline?: string;
  officialAppAndroidUrl?: string;
  officialAppIosUrl?: string;
  adminNotes?: string;
}

export interface TicketProviderAuditLog {
  id: string;
  providerId: string;
  providerName: string;
  action: 'create' | 'edit' | 'verify' | 'toggle_status' | 'deactivate';
  performedBy: string;
  timestamp: string;
  details: string;
}
