export type Language = 'bn' | 'en';

export interface CitizenService {
  id: string;
  slug: string;
  nameBn: string;
  nameEn: string;
  category: ServiceCategory;
  categoryBn: string;
  categoryEn: string;
  agencyBn: string;
  agencyEn: string;
  ministryBn: string;
  ministryEn: string;
  descriptionBn: string;
  descriptionEn: string;
  eligibilityBn: string[];
  eligibilityEn: string[];
  documentsBn: string[];
  documentsEn: string[];
  procedureStepsBn: string[];
  procedureStepsEn: string[];
  officialFeeBn: string;
  officialFeeEn: string;
  officialTimelineBn: string;
  officialTimelineEn: string;
  officialPortalUrl: string;
  whereObtainedBn: string;
  whereObtainedEn: string;
  physicalOfficeBn: string;
  physicalOfficeEn: string;
  paymentMethodsBn: string;
  paymentMethodsEn: string;
  documentTipsBn?: string[];
  documentTipsEn?: string[];
  helpline: string;
  sourceUrl: string;
  sourceName: string;
  lastVerifiedDate: string;
  verificationStatus: 'verified' | 'updated' | 'under_review';
  isPopular?: boolean;
}

export type ServiceCategory =
  | 'nid'
  | 'passport'
  | 'birth_death'
  | 'land'
  | 'tax_revenue'
  | 'education'
  | 'healthcare'
  | 'transport'
  | 'recruitment'
  | 'tenders'
  | 'utility'
  | 'agriculture'
  | 'business'
  | 'police_security'
  | 'social_welfare'
  | 'pension'
  | 'power_energy'
  | 'overseas_employment'
  | 'legal_aid'
  | 'freedom_fighter'
  | 'postal_financial'
  | 'telecom_cyber';

export interface GovAgency {
  id: string;
  nameBn: string;
  nameEn: string;
  shortCode: string;
  parentMinistryBn: string;
  parentMinistryEn: string;
  typeBn: string;
  typeEn: string;
  website: string;
  addressBn: string;
  addressEn: string;
  hotline: string;
  email: string;
  servicesOfferedBn: string[];
  servicesOfferedEn: string[];
  citizenCharterUrl?: string;
}

export interface Division {
  id: string;
  nameBn: string;
  nameEn: string;
  headquartersBn: string;
  headquartersEn: string;
  areaSqKm: number;
  population2022: number;
  lat: number;
  lng: number;
  districtsCount: number;
  upazilasCount: number;
}

export interface District {
  id: string;
  divisionId: string;
  nameBn: string;
  nameEn: string;
  headquartersBn: string;
  headquartersEn: string;
  lat: number;
  lng: number;
  areaSqKm: number;
  population2022: number;
  upazilas: string[];
  website: string;
}

export interface WeatherData {
  divisionId: string;
  divisionNameBn: string;
  divisionNameEn: string;
  temperature: number;
  apparentTemperature: number;
  weatherCode: number;
  humidity: number;
  windSpeed: number;
  precipitation: number;
  updatedAt: string;
  forecast: {
    time: string;
    tempMax: number;
    tempMin: number;
    weatherCode: number;
  }[];
}

export interface PublicNotice {
  id: string;
  titleBn: string;
  titleEn: string;
  publisherBn: string;
  publisherEn: string;
  category: 'circular' | 'recruitment' | 'tender' | 'gazette' | 'holiday';
  publishDate: string;
  deadline?: string;
  referenceNo: string;
  officialDocUrl: string;
  sourceUrl: string;
  summaryBn: string;
  summaryEn: string;
}

export interface StatisticMetric {
  id: string;
  indicatorBn: string;
  indicatorEn: string;
  category: 'demographic' | 'economic' | 'education' | 'agriculture' | 'health';
  value: string;
  unitBn: string;
  unitEn: string;
  referenceYear: string;
  source: string;
  sourceUrl: string;
  detailsBn: string;
  detailsEn: string;
}

export interface RevisionLog {
  id: string;
  targetEntity: string;
  entityName: string;
  action: 'verified' | 'updated' | 'audited';
  auditor: string;
  timestamp: string;
  notes: string;
}

export interface CorrectionReport {
  id: string;
  entityType: string;
  entityTitle: string;
  reportedError: string;
  suggestedCorrection: string;
  submittedAt: string;
  reporterContact?: string;
  status?: 'pending' | 'approved' | 'rejected';
}

export type CitizenFeedbackType = 'missing_info' | 'suggest_category' | 'general_feedback';

export interface CitizenFeedbackItem {
  id: string;
  type: CitizenFeedbackType;
  title: string;
  category: string;
  division?: string;
  district?: string;
  description: string;
  suggestedSolutionOrSource?: string;
  contactName?: string;
  contactInfo?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_review' | 'approved' | 'implemented';
  submittedAt: string;
  adminNote?: string;
}

export interface ClickEventRecord {
  id: string;
  featureId: string;
  featureNameBn: string;
  featureNameEn: string;
  category: string;
  route: string;
  timestamp: string;
  sessionToken?: string;
  device?: 'mobile' | 'desktop' | 'tablet';
  browser?: string;
}

export interface VisitRecord {
  token: string;
  ipHash: string;
  route: string;
  device: 'mobile' | 'desktop' | 'tablet';
  browser: string;
  timestamp: string;
  lastActiveAt: number;
}

export interface AnalyticsTrendPoint {
  date: string;
  visits: number;
  unique: number;
  clicks: number;
}

export interface AnalyticsDataOverview {
  totalVisits: number;
  totalPageViews: number;
  totalClicks: number;
  uniqueVisitorsCount: number;
  activeVisitorsWindow: number;
  todayVisits: number;
  todayClicks: number;
  engagementRate: number;
  routeVisits: Record<string, number>;
  featureClicks: Record<string, { count: number; nameBn: string; nameEn: string; category: string }>;
  categoryClicks: Record<string, number>;
  deviceBreakdown: { mobile: number; desktop: number; tablet: number };
  browserBreakdown: Record<string, number>;
  dailyTrends: AnalyticsTrendPoint[];
  recentClicks: ClickEventRecord[];
  dateRange: {
    preset: 'today' | '7d' | '30d' | '90d' | 'all' | 'custom';
    startDate?: string;
    endDate?: string;
  };
}

export type UserRole = 'user' | 'editor' | 'moderator' | 'admin';

export interface UserRoleInfo {
  id: UserRole;
  labelBn: string;
  labelEn: string;
  badgeBn: string;
  badgeEn: string;
  color: string;
  descriptionBn: string;
  descriptionEn: string;
  permissionsBn: string[];
  permissionsEn: string[];
}

export type NewspaperCategory =
  | 'all'
  | 'bangla_epaper'
  | 'english_daily'
  | 'international'
  | 'business_finance'
  | 'regional_divisional'
  | 'state_news_agency';

export interface NewspaperItem {
  id: string;
  nameBn: string;
  nameEn: string;
  category: NewspaperCategory;
  categoryBn: string;
  categoryEn: string;
  epaperUrl: string;
  portalUrl: string;
  taglineBn: string;
  taglineEn: string;
  editorOrOwnerBn?: string;
  isPopular?: boolean;
  isFreeEpaper?: boolean;
  languageType: 'bn' | 'en' | 'intl';
  logoText: string;
  accentColor: string;
  descriptionBn: string;
  descriptionEn: string;
  country?: string;
}

