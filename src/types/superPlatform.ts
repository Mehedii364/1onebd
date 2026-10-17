// ====================================================================
// ONEBD: Super Platform TypeScript Definitions
// Covers 15 Production Modules + Legacy Core Hub Features
// Developer: Mehedi364 | InfinityFree & Modern Web Compatible
// ====================================================================

// --- Module 1: ONEBD Citizen Wallet ---
export type WalletDocumentType =
  | 'nid_smart'
  | 'nid_regular'
  | 'passport'
  | 'driving_license'
  | 'birth_certificate'
  | 'tin_certificate'
  | 'academic_certificate'
  | 'covid_health_card'
  | 'trade_license';

export interface CitizenWalletDocument {
  id: string;
  docType: WalletDocumentType;
  titleBn: string;
  titleEn: string;
  holderNameBn: string;
  holderNameEn: string;
  documentNumber: string; // Stored masked or client-encrypted
  issueDate?: string;
  expiryDate?: string;
  issuingAuthorityBn: string;
  issuingAuthorityEn: string;
  isVerifiedFormat: boolean;
  notes?: string;
  tags?: string[];
  createdAt: string;
  updatedAt: string;
}

// --- Module 2: ONEBD Application Tracker ---
export type ApplicationCategory =
  | 'e_passport'
  | 'nid_correction'
  | 'land_mutation'
  | 'driving_license'
  | 'police_clearance'
  | 'trade_license'
  | 'birth_registration'
  | 'visa_consular';

export type ApplicationStatus =
  | 'draft'
  | 'submitted'
  | 'under_scrutiny'
  | 'biometric_done'
  | 'police_investigation'
  | 'approved'
  | 'ready_for_delivery'
  | 'delivered'
  | 'rejected'
  | 'needs_correction';

export interface ApplicationMilestone {
  stageNameBn: string;
  stageNameEn: string;
  dateCompleted?: string;
  isCompleted: boolean;
  notesBn?: string;
  notesEn?: string;
}

export interface ApplicationTrackingItem {
  id: string;
  trackingNumber: string;
  serviceCategory: ApplicationCategory;
  serviceNameBn: string;
  serviceNameEn: string;
  applicantName: string;
  submissionDate: string;
  expectedDeliveryDate?: string;
  officialPortalUrl: string;
  currentStatus: ApplicationStatus;
  statusNotesBn: string;
  statusNotesEn: string;
  milestones: ApplicationMilestone[];
  lastCheckedDate: string;
  helpline: string;
  createdAt: string;
}

// --- Module 3: ONEBD Civic Report ---
export type CivicCategory =
  | 'damaged_road'
  | 'broken_streetlight'
  | 'drainage_waterlogging'
  | 'garbage_dump'
  | 'water_leakage'
  | 'illegal_construction'
  | 'noise_pollution'
  | 'public_nuisance';

export type CivicReportStatus =
  | 'submitted'
  | 'forwarded_to_authority'
  | 'investigating'
  | 'in_progress'
  | 'resolved'
  | 'rejected';

export interface CivicReportItem {
  id: string;
  trackingToken: string; // e.g. BD-CR-2026-7842
  titleBn: string;
  titleEn: string;
  category: CivicCategory;
  categoryBn: string;
  categoryEn: string;
  divisionId: string;
  districtId: string;
  districtNameBn: string;
  upazilaNameBn: string;
  wardOrUnionBn: string;
  specificLocationBn: string;
  descriptionBn: string;
  severity: 'low' | 'medium' | 'high' | 'urgent';
  photoDataUrl?: string; // Client preview
  responsibleAuthorityBn: string;
  responsibleAuthorityEn: string;
  status: CivicReportStatus;
  statusUpdateBn: string;
  upvotes: number;
  reporterName?: string;
  reporterContact?: string;
  reportedAt: string;
  resolvedAt?: string;
}

// --- Module 4: ONEBD Smart Route ---
export type TransitMode = 'train' | 'bus' | 'launch' | 'metro' | 'ferry' | 'auto_rickshaw';

export interface RouteLeg {
  mode: TransitMode;
  modeNameBn: string;
  modeNameEn: string;
  fromLocationBn: string;
  toLocationBn: string;
  durationBn: string;
  approxFareBn: string;
  serviceOperatorBn: string;
  bookingPortalUrl?: string;
  tipsBn: string;
}

export interface SmartRouteItem {
  id: string;
  fromCityBn: string;
  fromCityEn: string;
  toCityBn: string;
  toCityEn: string;
  distanceKm: number;
  totalDurationBn: string;
  totalEstimatedFareBn: string;
  routeHighlightsBn: string;
  routeHighlightsEn: string;
  legs: RouteLeg[];
  recommendedSeasonBn?: string;
  safetyAdvisoryBn: string;
  lastVerifiedDate: string;
}

// --- Module 5: ONEBD Smart Reminder ---
export type ReminderCategory =
  | 'income_tax'
  | 'trade_license'
  | 'driving_license_renewal'
  | 'fitness_token'
  | 'passport_expiry'
  | 'utility_bill'
  | 'exam_admission'
  | 'custom';

export interface SmartReminderItem {
  id: string;
  titleBn: string;
  titleEn: string;
  category: ReminderCategory;
  dueDate: string; // YYYY-MM-DD
  reminderDaysBefore: number; // e.g., 7, 15, 30
  penaltyRiskBn?: string;
  penaltyRiskEn?: string;
  officialRenewUrl?: string;
  isCompleted: boolean;
  isDefaultCitizenRule: boolean;
  notesBn?: string;
  createdAt: string;
}

// --- Module 6: ONEBD Price Compare ---
export interface PriceCompareItem {
  id: string;
  itemBn: string;
  itemEn: string;
  category: 'rice' | 'oil' | 'lentils' | 'vegetable' | 'spices' | 'protein' | 'dairy';
  categoryBn: string;
  unitBn: string; // কেজি, লিটার, হালি
  tcbRetailMin: number;
  tcbRetailMax: number;
  openMarketAverage: number;
  priceTrend: 'stable' | 'rising' | 'falling';
  priceChangePercent: number;
  sourceOrgBn: string;
  sourceOrgEn: string;
  sourceUrl: string;
  asOfDate: string; // YYYY-MM-DD
  marketNotesBn: string;
  verificationStatus: 'verified';
}

// --- Module 7: ONEBD Skills & Training Directory ---
export interface SkillsTrainingItem {
  id: string;
  courseTitleBn: string;
  courseTitleEn: string;
  instituteBn: string;
  instituteEn: string;
  category: 'it_software' | 'vocational_technical' | 'agriculture' | 'freelancing' | 'textile_garments' | 'driving' | 'healthcare';
  categoryBn: string;
  durationBn: string; // ৩ মাস, ৬ মাস, ১ বছর
  feeType: 'free' | 'stipend_provided' | 'subsidized' | 'paid';
  feeDetailsBn: string;
  eligibilityBn: string;
  admissionStatus: 'open' | 'upcoming' | 'closed';
  applicationDeadline?: string;
  circularUrl: string;
  contactPhone: string;
  districtBn: string;
  lastVerifiedDate: string;
}

// --- Module 8: ONEBD Legal Aid Directory ---
export interface LegalAidCenter {
  id: string;
  officeNameBn: string;
  officeNameEn: string;
  divisionId: string;
  districtId: string;
  districtNameBn: string;
  districtNameEn: string;
  locationDetailsBn: string;
  helpline: string; // 16430 (Toll free)
  officePhone: string;
  focalPersonBn: string;
  servicesOfferedBn: string[];
  eligibilityCriteriaBn: string[];
  officialPortalUrl: string;
  lastVerifiedDate: string;
}

// --- Module 9: ONEBD Utility Hub ---
export type UtilityType = 'electricity' | 'water' | 'gas' | 'telecom_internet';

export interface UtilityProviderItem {
  id: string;
  providerNameBn: string;
  providerNameEn: string;
  type: UtilityType;
  typeBn: string;
  coverageAreaBn: string;
  coverageAreaEn: string;
  billCheckUrl: string;
  onlinePaymentUrl: string;
  emergencyCallCenter: string;
  whatsappHelpline?: string;
  outageNoticePortal?: string;
  recentNoticeBn?: string;
  lastVerifiedDate: string;
}

// --- Module 10: ONEBD Tender & Procurement Directory ---
export interface TenderProcurementItem {
  id: string;
  tenderId: string; // e-GP Tender ID
  titleBn: string;
  titleEn: string;
  procuringEntityBn: string;
  procuringEntityEn: string;
  ministryBn: string;
  category: 'civil_works' | 'goods' | 'services' | 'consultancy';
  categoryBn: string;
  publishDate: string;
  closingDate: string;
  districtBn: string;
  estimatedBudgetRangeBn: string;
  egpUrl: string;
  eligibilityCriteriaBn: string;
  lastVerifiedDate: string;
}

// --- Module 11: ONEBD Accessibility Map ---
export interface AccessibilityFacilityItem {
  id: string;
  facilityNameBn: string;
  facilityNameEn: string;
  facilityType: 'hospital' | 'railway_station' | 'metro_station' | 'government_office' | 'court' | 'educational';
  facilityTypeBn: string;
  divisionId: string;
  districtId: string;
  districtNameBn: string;
  addressBn: string;
  wheelchairRamp: boolean;
  elevatorAvailable: boolean;
  brailleSignage: boolean;
  tactilePaving: boolean;
  accessibleRestroom: boolean;
  dedicatedParking: boolean;
  accessibilityRating: 1 | 2 | 3 | 4 | 5;
  auditNotesBn: string;
  lastAuditDate: string;
  verificationSource: string;
}

// --- Module 12: ONEBD SME Business Desk ---
export interface SmeBusinessGuide {
  id: string;
  titleBn: string;
  titleEn: string;
  category: 'trade_license' | 'tin_bin' | 'rjsc_incorporation' | 'fire_license' | 'sme_loan' | 'export_import';
  categoryBn: string;
  summaryBn: string;
  summaryEn: string;
  stepsBn: string[];
  requiredDocumentsBn: string[];
  estimatedCostBn: string;
  estimatedTimelineBn: string;
  officialPortalUrl: string;
  downloadableFormsUrl?: string;
  contactHelpDeskBn: string;
  lastVerifiedDate: string;
}

// --- Module 13: ONEBD Lost & Found ---
export type LostItemType =
  | 'nid_card'
  | 'passport'
  | 'driving_license'
  | 'academic_certificate'
  | 'vehicle_documents'
  | 'electronics'
  | 'important_papers';

export interface LostAndFoundItem {
  id: string;
  tokenNumber: string;
  reportType: 'lost' | 'found';
  itemType: LostItemType;
  itemTypeBn: string;
  titleBn: string;
  titleEn: string;
  maskedIdentifier: string; // e.g. "NID ***4829"
  districtId: string;
  districtNameBn: string;
  upazilaNameBn: string;
  incidentLocationBn: string;
  incidentDate: string;
  descriptionBn: string;
  gdNumber?: string;
  thanaNameBn?: string;
  contactPhoneMasked: string;
  status: 'active' | 'matched' | 'resolved';
  reportedAt: string;
}

// --- Module 14: ONEBD Document Tools Preset ---
export interface DocumentToolPreset {
  id: string;
  nameBn: string;
  nameEn: string;
  purposeBn: string;
  targetWidthPx: number;
  targetHeightPx: number;
  maxSizeBytes: number;
  format: 'jpg' | 'png' | 'pdf';
  targetOfficialPortalBn: string;
  aspectRatioLabel: string;
}

// --- Module 15: ONEBD Data Intelligence Rule ---
export interface DataIntelligenceRule {
  id: string;
  documentTypeBn: string;
  documentTypeEn: string;
  formatDescriptionBn: string;
  regexPattern: string;
  sampleValid: string;
  officialIssuingBodyBn: string;
  checksumRulesBn: string;
  verificationPortalUrl: string;
  securityWatermarkFeaturesBn: string[];
}

// --- Legacy / Core Hub Interfaces (Maintained for full backward compatibility) ---
export interface JobPosting {
  id: string;
  titleBn: string;
  titleEn: string;
  employerBn: string;
  employerEn: string;
  category: 'government' | 'private' | 'ngo' | 'internship' | 'remote';
  locationBn: string;
  locationEn: string;
  employmentType: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  qualificationsBn: string;
  qualificationsEn: string;
  vacancyCount?: string;
  applicationDeadline: string;
  publicationDate: string;
  officialAnnouncementUrl: string;
  sourceOrg: string;
  verificationStatus: 'verified' | 'needs_rechecking' | 'expired';
  lastVerifiedDate: string;
  status: 'active' | 'expired';
}

export interface EducationItem {
  id: string;
  titleBn: string;
  titleEn: string;
  institutionBn: string;
  institutionEn: string;
  category: 'admission' | 'board_result' | 'scholarship' | 'vocational' | 'exam_routine';
  level: 'HSC/SSC' | 'Undergraduate' | 'Postgraduate' | 'Vocational' | 'General';
  descriptionBn: string;
  descriptionEn: string;
  officialUrl: string;
  applicationDeadline?: string;
  sourceOrg: string;
  verificationStatus: 'verified' | 'needs_rechecking';
  lastVerifiedDate: string;
}

export interface HealthEmergencyFacility {
  id: string;
  nameBn: string;
  nameEn: string;
  category: 'government_hospital' | 'private_hospital' | 'emergency_hotline' | 'blood_bank' | 'community_clinic';
  divisionId: string;
  districtId: string;
  addressBn: string;
  addressEn: string;
  contactNumber: string;
  emergencyHotline?: string;
  ambulanceAvailable: boolean;
  servicesOfferedBn: string[];
  servicesOfferedEn: string[];
  sourceUrl: string;
  verificationStatus: 'verified' | 'under_review';
  lastVerifiedDate: string;
}

export interface LocalBusinessItem {
  id: string;
  nameBn: string;
  nameEn: string;
  category: 'retail' | 'restaurant' | 'repair' | 'hotel' | 'service' | 'agriculture_supply';
  districtId: string;
  upazilaNameBn: string;
  addressBn: string;
  addressEn: string;
  contactNumber: string;
  website?: string;
  operatingHoursBn: string;
  verificationStatus: 'verified' | 'community_submitted';
  lastVerifiedDate: string;
}

export interface TouristSpot {
  id: string;
  nameBn: string;
  nameEn: string;
  districtId: string;
  districtNameBn: string;
  category: 'historical' | 'beach' | 'forest' | 'hill' | 'museum' | 'park';
  descriptionBn: string;
  descriptionEn: string;
  howToReachBn: string;
  entryFeeBn: string;
  bestTimeToVisitBn: string;
  officialSourceUrl: string;
  verificationStatus: 'verified';
  lastVerifiedDate: string;
}

export interface AgricultureResource {
  id: string;
  cropOrTopicBn: string;
  cropOrTopicEn: string;
  category: 'seasonal_calendar' | 'pest_control' | 'fertilizer' | 'seed' | 'advisory_office';
  season: 'রবি (Rabi)' | 'খরিপ-১ (Kharif-1)' | 'খরিপ-২ (Kharif-2)' | 'সারাবছর';
  guidelineBn: string;
  guidelineEn: string;
  advisoryContact: string;
  sourceUrl: string;
  sourceOrg: string;
  verificationStatus: 'verified';
  lastVerifiedDate: string;
}

export interface SupportTicketRecord {
  id: string;
  userId?: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  subject: string;
  category: 'general_inquiry' | 'report_broken_link' | 'data_correction' | 'service_guide';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  message: string;
  status: 'open' | 'in_progress' | 'pending_user' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
}
