// ====================================================================
// ONEBD: Daily Citizen Platform Extended Types (25 Features + 5 Advanced)
// Developer: Mehedi364 | InfinityFree & Modern Browser Standard
// ====================================================================

// --- Feature 1: ONEBD Verify ---
export interface DocumentVerificationRecord {
  id: string;
  referenceNumber: string;
  documentType: 'trade_license' | 'tin' | 'mutation_khatian' | 'gazette' | 'birth_cert' | 'passport';
  titleBn: string;
  titleEn: string;
  issuedToBn: string;
  issuedToEn: string;
  issuingAuthorityBn: string;
  issuingAuthorityEn: string;
  issuingDate: string;
  expiryDate?: string;
  verificationStatus: 'verified' | 'pending' | 'revoked';
  officialSourceUrl: string;
  digitalSignatureHash: string;
  verifiedAt: string;
}

// --- Feature 2: ONEBD Notice Feed ---
export interface OfficialNoticeFeedItem {
  id: string;
  titleBn: string;
  titleEn: string;
  sourceOrgBn: string;
  sourceOrgEn: string;
  category: 'gazette' | 'education' | 'recruitment' | 'procurement' | 'public_order' | 'health';
  categoryBn: string;
  publishDate: string;
  referenceNo: string;
  summaryBn: string;
  summaryEn: string;
  attachmentUrl?: string;
  officialSourceUrl: string;
  isUrgent?: boolean;
}

// --- Feature 3: ONEBD Result Center ---
export interface ExamResultPortalItem {
  id: string;
  examNameBn: string;
  examNameEn: string;
  category: 'ssc_hsc' | 'university_admission' | 'medical_admission' | 'bcs_recruitment' | 'primary_teacher' | 'ntrca';
  categoryBn: string;
  governingBodyBn: string;
  governingBodyEn: string;
  resultPublishedDate: string;
  instructionsBn: string[];
  requiredFieldsBn: string[];
  officialResultUrl: string;
  smsInstructionsBn?: string;
  status: 'published' | 'upcoming' | 'archived';
}

// --- Feature 4: ONEBD Queue Guide ---
export interface OfficeQueueGuideItem {
  id: string;
  officeTypeBn: string;
  officeTypeEn: string;
  category: 'passport_office' | 'brta' | 'land_office' | 'hospital_opd' | 'nid_office' | 'sub_registry';
  appointmentSystem: 'online_token_required' | 'physical_first_come' | 'hybrid';
  tokenBookingPortalUrl?: string;
  counterOpeningTime: string;
  peakHoursBn: string;
  requiredDocumentsChecklistBn: string[];
  averageWaitTimeBn: string;
  priorityCounterInfoBn: string;
  tipsBn: string;
}

// --- Feature 5: ONEBD Fee Calculator ---
export interface GovernmentServiceFeeRule {
  id: string;
  serviceId: string;
  serviceNameBn: string;
  serviceNameEn: string;
  category: 'land_registry' | 'passport' | 'driving_license' | 'trade_license' | 'marriage_registry';
  baseFee: number;
  vatRatePercent: number;
  stampDutyPercent?: number;
  gainTaxPercent?: number;
  sourceGazetteBn: string;
  lastUpdatedDate: string;
}

// --- Feature 6: ONEBD Vehicle Desk ---
export interface VehicleDeskItem {
  id: string;
  titleBn: string;
  titleEn: string;
  serviceType: 'learner_license' | 'smart_card_driving' | 'ownership_transfer' | 'fitness_renewal' | 'tax_token';
  serviceTypeBn: string;
  stepsBn: string[];
  requiredDocumentsBn: string[];
  feeStructureBn: string;
  officialBspPortalUrl: string;
  estimatedTimelineBn: string;
}

// --- Feature 7: ONEBD Social Benefits ---
export interface SocialBenefitItem {
  id: string;
  schemeNameBn: string;
  schemeNameEn: string;
  ministryBn: string;
  benefitAmountBn: string; // e.g., '৳ ৬০০ / প্রতি মাসে'
  targetGroupBn: string;
  eligibilityConditionsBn: string[];
  requiredDocumentsBn: string[];
  applicationChannelBn: string;
  officialCircularUrl: string;
  helpline: string;
}

// --- Feature 8: ONEBD Blood Connect ---
export interface BloodDonorRecord {
  id: string;
  fullName: string;
  bloodGroup: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';
  divisionId: string;
  districtId: string;
  districtNameBn: string;
  upazilaNameBn: string;
  contactNumber: string;
  lastDonationDate?: string;
  isAvailable: boolean;
  registeredAt: string;
}

// --- Feature 9: ONEBD Relief & Charity ---
export interface VerifiedCharityItem {
  id: string;
  orgNameBn: string;
  orgNameEn: string;
  ngoabRegNumber: string; // NGO Affairs Bureau Registration
  establishedYear: number;
  focusAreasBn: string[];
  operatingDistrictsBn: string[];
  officialWebsiteUrl: string;
  transparencyAuditReportUrl?: string;
  verifiedStatus: 'ngoab_verified' | 'government_endorsed';
  contactPhone: string;
}

// --- Feature 10: ONEBD Digital Library ---
export interface DigitalLibraryBookItem {
  id: string;
  titleBn: string;
  titleEn: string;
  authorBn: string;
  category: 'nctb_textbook' | 'history_heritage' | 'science_agriculture' | 'law_constitution' | 'open_literature';
  categoryBn: string;
  publisherBn: string;
  language: 'bn' | 'en';
  format: 'PDF' | 'EPUB';
  fileSizeLabel: string;
  downloadUrl: string;
  licenseType: 'NCTB Free Educational' | 'Public Domain' | 'Creative Commons';
}

// --- Feature 11: ONEBD Events Calendar ---
export interface CommunityEventItem {
  id: string;
  titleBn: string;
  titleEn: string;
  category: 'book_fair' | 'cultural' | 'tech_expo' | 'sports' | 'agriculture_fair';
  startDate: string;
  endDate: string;
  venueBn: string;
  districtNameBn: string;
  organizerBn: string;
  entryFeeBn: string;
  officialEventUrl?: string;
}

// --- Feature 12: ONEBD Visitor Guide ---
export interface NationalVisitorSpotItem {
  id: string;
  spotNameBn: string;
  spotNameEn: string;
  category: 'national_museum' | 'heritage_ruins' | 'eco_park' | 'sea_beach' | 'architectural';
  districtNameBn: string;
  visitingHoursBn: string;
  entryTicketPriceBn: string;
  closedDayBn: string; // e.g., 'বৃহস্পতিবার বন্ধ'
  howToReachBn: string;
  dosAndDontsBn: string[];
  officialSourceUrl: string;
}

// --- Feature 13: ONEBD Institution Finder ---
export interface EducationalInstitutionItem {
  id: string;
  eiinNumber: string;
  nameBn: string;
  nameEn: string;
  type: 'school' | 'college' | 'university' | 'madrasah' | 'technical_institute';
  typeBn: string;
  educationBoard: string;
  districtNameBn: string;
  upazilaNameBn: string;
  phone: string;
  website?: string;
  establishedYear: number;
}

// --- Feature 14: ONEBD Scholarship Finder ---
export interface ScholarshipProgramItem {
  id: string;
  programTitleBn: string;
  programTitleEn: string;
  providerOrgBn: string;
  providerOrgEn: string;
  targetLevel: 'hsc' | 'undergraduate' | 'masters' | 'phd';
  coverageType: 'fully_funded' | 'tuition_waiver' | 'monthly_stipend';
  coverageTypeBn: string;
  applicationDeadline: string;
  eligibilityBn: string[];
  requiredDocumentsBn: string[];
  officialPortalUrl: string;
}

// --- Feature 15: ONEBD Consumer Help ---
export interface ConsumerProtectionGuideItem {
  id: string;
  topicBn: string;
  topicEn: string;
  dncrpHelpline: string; // 16121
  rulesSummaryBn: string;
  stepsToComplainBn: string[];
  monetaryRewardPolicyBn: string; // ২৫% জরিমানা আদায়কৃত অর্থ অভিযোগকারীকে প্রদান
  officialComplaintPortalUrl: string;
}

// --- Feature 16: ONEBD CV Studio ---
export interface ResumeProfile {
  fullName: string;
  contactEmail: string;
  contactPhone: string;
  address: string;
  careerObjective: string;
  educations: Array<{
    degree: string;
    institution: string;
    passingYear: string;
    result: string;
  }>;
  experiences: Array<{
    role: string;
    company: string;
    duration: string;
    description: string;
  }>;
  skills: string[];
  languages: string[];
  references: string;
}

// --- Feature 17: ONEBD Personal Finance ---
export interface PersonalFinanceTransaction {
  id: string;
  type: 'income' | 'expense';
  category: 'salary' | 'business' | 'food' | 'housing' | 'utility' | 'transport' | 'medical' | 'education' | 'other';
  categoryBn: string;
  amount: number;
  date: string;
  description: string;
}

// --- Feature 18: ONEBD Form Assistant ---
export interface FormAssistantGuide {
  id: string;
  formNameBn: string;
  formNameEn: string;
  departmentBn: string;
  steps: Array<{
    stepNumber: number;
    titleBn: string;
    guidelineBn: string;
    commonMistakesBn: string;
  }>;
  requiredAttachments: string[];
  officialDownloadLink?: string;
}

// --- Feature 19: ONEBD Voice Search State ---
export interface VoiceSearchStatus {
  isListening: boolean;
  transcript: string;
  confidence: number;
  isSupported: boolean;
}

// --- Feature 20: ONEBD Lite & Offline ---
export interface OfflineSavedPage {
  id: string;
  pageTitle: string;
  pagePath: string;
  savedAt: string;
  contentSnippet: string;
}

// --- Feature 21: ONEBD Privacy Center ---
export interface PrivacySessionInfo {
  storageUsedBytes: number;
  storedDocumentsCount: number;
  lastBackupDate?: string;
  analyticsOptOut: boolean;
}

// --- Feature 22: ONEBD Language Assist ---
export interface ConsularGlossaryTerm {
  id: string;
  termBn: string;
  termEn: string;
  termAr: string;
  contextBn: string;
}

// --- Feature 23: ONEBD Link Health Monitor ---
export interface GovPortalHealthStatus {
  id: string;
  portalNameBn: string;
  domainUrl: string;
  httpStatus: 200 | 301 | 403 | 500 | 503;
  responseTimeMs: number;
  lastCheckedAt: string;
  isOperational: boolean;
}

// --- Feature 24: ONEBD Community Knowledge Base ---
export interface CommunityQaItem {
  id: string;
  questionBn: string;
  category: string;
  authorName: string;
  askedDate: string;
  verifiedAnswerBn: string;
  answeredBy: string; // e.g. "ONEBD মডারেটর বোর্ড"
  upvotes: number;
  officialReferenceLink?: string;
}

// --- Feature 25: ONEBD Data Operations Center ---
export interface DataOperationLog {
  id: string;
  operationType: 'csv_export' | 'json_backup' | 'integrity_check' | 'duplicate_scan';
  timestamp: string;
  recordCount: number;
  status: 'completed' | 'warning' | 'failed';
  details: string;
}

// --- Top 5 Power Features ---
// 1. ONEBD Smart Assistant Query & Response
export interface SmartAssistantResponse {
  query: string;
  answerBn: string;
  answerEn: string;
  matchedServices: Array<{ titleBn: string; url: string }>;
  verifiedSources: string[];
  confidenceScore: number;
}

// 2. ONEBD Opportunity Match Profile
export interface OpportunityMatchProfile {
  educationLevel: 'hsc' | 'graduate' | 'postgraduate' | 'diploma';
  preferredDistrict: string;
  careerInterest: 'it_coding' | 'banking_finance' | 'civil_service' | 'freelancing' | 'agriculture';
}

// 3. ONEBD Family Organizer Item
export interface FamilyOrganizerItem {
  id: string;
  memberName: string;
  relationBn: string;
  nidOrBrn: string;
  bloodGroup: string;
  upcomingRenewals: string[];
}

// 4. ONEBD Public Data API Endpoint Spec
export interface PublicApiEndpointSpec {
  endpoint: string;
  method: 'GET' | 'POST';
  descriptionBn: string;
  exampleResponse: string;
  rateLimit: string;
}

// 5. ONEBD Trust Score Metric
export interface TrustScoreRecord {
  entityId: string;
  entityName: string;
  sourceAuthorityWeight: number; // max 40
  recentVerificationWeight: number; // max 30
  urlHealthWeight: number; // max 20
  dataCompletenessWeight: number; // max 10
  totalScore: number; // max 100
  trustGrade: 'A+' | 'A' | 'B' | 'Review Needed';
}

// ====================================================================
// New Modules 26 - 50: The 4 Grand Systems
// ====================================================================

// System Category
export type GrandSystemId = 'citizen_os' | 'opportunity_network' | 'bangladesh_atlas' | 'trust_intelligence';

// Module 26: ONEBD Land & Property Guide
export interface LandPropertyGuideItem {
  id: string;
  topicBn: string;
  topicEn: string;
  category: 'mutation' | 'khatian_record' | 'mouza_map' | 'land_tax' | 'registration';
  stepsBn: string[];
  requiredDocsBn: string[];
  officialPortalUrl: string;
  portalNameBn: string;
  tipsBn: string;
}

// Module 27: ONEBD Life Events Guide
export interface LifeEventsGuideItem {
  id: string;
  eventTitleBn: string;
  eventTitleEn: string;
  eventType: 'birth_registration' | 'death_registration' | 'marriage_registration' | 'succession_warish' | 'divorce_legal';
  authorityBn: string;
  timeframeLimitBn: string;
  feesBn: string;
  stepsBn: string[];
  requiredDocsBn: string[];
  portalUrl?: string;
}

// Module 28: ONEBD Passport & Visa Guide
export interface PassportVisaGuideItem {
  id: string;
  titleBn: string;
  titleEn: string;
  category: 'epassport_new' | 'epassport_renewal' | 'lost_passport' | 'mrv_visa' | 'nvr_dual_citizen';
  pagesOption: '48_pages_5_years' | '48_pages_10_years' | '64_pages_5_years' | '64_pages_10_years';
  feeBn: string;
  emergencyFeeBn: string;
  requiredDocumentsBn: string[];
  officialApplyUrl: string;
}

// Module 29: ONEBD Service Outage Map
export interface ServiceOutageReport {
  id: string;
  serviceType: 'electricity' | 'water' | 'internet' | 'gas';
  providerNameBn: string;
  districtId: string;
  districtNameBn: string;
  areaBn: string;
  status: 'active_outage' | 'scheduled_maintenance' | 'restored';
  startTime: string;
  expectedRestoreTime?: string;
  impactScale: 'ward' | 'upazila' | 'district' | 'city';
  officialNoticeUrl?: string;
  userConfirmationCount: number;
}

// Module 30: ONEBD Public Facilities Finder
export interface PublicFacilityItem {
  id: string;
  facilityType: 'public_toilet' | 'safe_water_atm' | 'charging_station' | 'shelter_rest' | 'lactation_room';
  facilityTypeBn: string;
  nameBn: string;
  nameEn: string;
  districtNameBn: string;
  addressBn: string;
  operatorBn: string;
  hasWomenFacility: boolean;
  hasDisabledAccess: boolean;
  operatingHoursBn: string;
  feeBn: string;
}

// Module 31: ONEBD Freelance Directory
export interface FreelanceResourceItem {
  id: string;
  platformName: string;
  category: 'global_marketplace' | 'remote_jobs' | 'skill_development' | 'payment_gateway' | 'community';
  categoryBn: string;
  descriptionBn: string;
  acceptedPaymentInBD: string[];
  skillSetsRecommendedBn: string[];
  officialUrl: string;
  freelancerIdCardSupported: boolean;
}

// Module 32: ONEBD Supplier Connect
export interface SupplierBusinessItem {
  id: string;
  companyNameBn: string;
  companyNameEn: string;
  category: 'textiles_garments' | 'electronics_parts' | 'agro_supplies' | 'packaging_paper' | 'stationery' | 'wholesale_groceries';
  hubLocationBn: string;
  districtNameBn: string;
  productsSuppliedBn: string[];
  contactPersonBn: string;
  phone: string;
  tradeLicenseVerified: boolean;
  minimumOrderQtyBn: string;
}

// Module 33: ONEBD Startup & Grants
export interface StartupGrantItem {
  id: string;
  programTitleBn: string;
  programTitleEn: string;
  offeringAgencyBn: string;
  fundType: 'equity_free_grant' | 'low_interest_seed_loan' | 'incubation_accelerator';
  amountRangeBn: string;
  targetSectorsBn: string[];
  applicationDeadline: string;
  eligibilityConditionsBn: string[];
  applyUrl: string;
}

// Module 34: ONEBD Quotation Exchange
export interface QuotationRequestItem {
  id: string;
  rfqNumber: string;
  titleBn: string;
  category: 'it_software' | 'printing_publishing' | 'office_supplies' | 'catering_events' | 'logistics_transport';
  requestedByDistrictBn: string;
  quantityOrScopeBn: string;
  deadlineDate: string;
  status: 'open_for_bids' | 'evaluating' | 'awarded';
  budgetEstimateBn: string;
  verificationBadge: boolean;
}

// Module 35: ONEBD Trade Desk
export interface TradeDeskResource {
  id: string;
  titleBn: string;
  titleEn: string;
  tradeType: 'export_guide' | 'import_regulation' | 'hs_code_duty' | 'bonded_warehouse' | 'trade_license_erc_irc';
  authorityBn: string;
  keyStepsBn: string[];
  requiredCertificatesBn: string[];
  officialDocUrl: string;
}

// Module 36: ONEBD Study Planner
export interface StudyPlanItem {
  id: string;
  examTarget: 'bcs_preliminary' | 'hsc_exam' | 'medical_admission' | 'primary_recruitment';
  subjectBn: string;
  topicNameBn: string;
  estimatedHours: number;
  isCompleted: boolean;
  revisionNotesBn?: string;
  targetDate: string;
}

// Module 37: ONEBD Practice Lab
export interface PracticeLabQuestion {
  id: string;
  category: 'bangla_typing' | 'english_typing' | 'bangladesh_gk' | 'international_gk' | 'basic_math';
  promptBn: string;
  optionsBn?: string[];
  correctOptionIndex?: number;
  explanationBn?: string;
  typingText?: string;
}

// Module 38: ONEBD Open Data Lab
export interface OpenDatasetRecord {
  id: string;
  datasetTitleBn: string;
  datasetTitleEn: string;
  originAgency: string;
  dataYear: string;
  category: 'demographics' | 'economic' | 'agriculture' | 'education';
  format: 'CSV' | 'JSON' | 'EXCEL';
  recordCount: number;
  samplePreview: Record<string, string | number>;
  sourceCitation: string;
}

// Module 39: ONEBD Language Learning
export interface LanguageLearningCard {
  id: string;
  phraseBn: string;
  phraseEn: string;
  phraseAr: string;
  phoneticEnglish: string;
  phoneticBangla: string;
  scenario: 'consular_office' | 'airport_immigration' | 'workplace_safety' | 'hospital_emergency';
}

// Module 40: ONEBD Research Hub
export interface ResearchPaperRecord {
  id: string;
  titleBn: string;
  titleEn: string;
  authors: string[];
  institutionBn: string;
  journalNameBn: string;
  publishYear: number;
  abstractBn: string;
  keywords: string[];
  doiOrUrl: string;
}

// Module 41: ONEBD Diagnostic Finder
export interface DiagnosticTestItem {
  id: string;
  testNameBn: string;
  testNameEn: string;
  category: 'blood_pathology' | 'imaging_xray' | 'ecg_cardio' | 'mri_ct_scan' | 'ultrasound';
  approxCostRangeBn: string;
  standardPreparationBn: string;
  availableHospitalTypesBn: string;
  reportDeliveryTimeBn: string;
}

// Module 42: ONEBD Wellbeing Directory
export interface MentalWellbeingResource {
  id: string;
  centerNameBn: string;
  centerNameEn: string;
  serviceType: 'free_helpline' | 'government_psychiatry' | 'nonprofit_counseling' | 'addiction_rehab';
  helpline: string;
  hoursBn: string;
  addressBn: string;
  confidentialityPolicyBn: string;
  isGovernmentEndorsed: boolean;
}

// Module 43: ONEBD Disaster Ready
export interface DisasterReadinessItem {
  id: string;
  disasterType: 'cyclone' | 'flood' | 'earthquake' | 'river_erosion' | 'heatwave';
  titleBn: string;
  warningSignalsExplainedBn: Array<{ signalNumber: string; meaningBn: string }>;
  goBagChecklistBn: string[];
  hotline: string;
  shelterCountNationwideBn: string;
}

// Module 44: ONEBD Environment Watch
export interface EnvironmentWatchMetric {
  id: string;
  stationNameBn: string;
  districtId: string;
  aqiValue: number;
  airQualityStatus: 'good' | 'moderate' | 'unhealthy_sensitive' | 'unhealthy' | 'very_unhealthy' | 'hazardous';
  airQualityStatusBn: string;
  dominantPollutant: 'PM2.5' | 'PM10' | 'NO2';
  healthRecommendationBn: string;
  lastUpdatedTime: string;
}

// Module 45: ONEBD Animal Care
export interface VeterinaryCareClinic {
  id: string;
  hospitalNameBn: string;
  districtNameBn: string;
  upazilaNameBn: string;
  category: 'upazila_livestock_hospital' | 'pet_clinic' | 'rabies_vaccination_center';
  servicesOfferedBn: string[];
  doctorContact: string;
  visitingHoursBn: string;
  emergencyCare: boolean;
}

// Module 46: ONEBD My Workspace
export interface UserWorkspaceConfig {
  pinnedToolIds: string[];
  quickNote: string;
  activeTargetExam?: string;
  preferredTheme: 'system' | 'light' | 'dark';
  compactMode: boolean;
}

// Module 47: ONEBD Workflow Builder
export interface WorkflowAutomationRule {
  id: string;
  ruleTitleBn: string;
  triggerEvent: 'on_new_notice' | 'on_tax_deadline_approaching' | 'on_outage_reported' | 'on_blood_request';
  actionTaken: 'add_to_calendar' | 'show_toast_alert' | 'highlight_service' | 'log_workspace';
  isActive: boolean;
}

// Module 48: ONEBD Developer Portal Sandbox
export interface DeveloperApiSandboxRequest {
  endpoint: string;
  method: 'GET' | 'POST';
  queryParams: Record<string, string>;
  headers: Record<string, string>;
}

// Module 49: ONEBD Quality Lab
export interface QualityLabAuditResult {
  metricName: string;
  score: number;
  status: 'excellent' | 'good' | 'needs_improvement';
  detailsBn: string;
}

// Module 50: ONEBD Data Portability
export interface DataPortabilityManifest {
  manifestVersion: string;
  exportedTimestamp: string;
  userWorkspaceIncluded: boolean;
  walletCount: number;
  financeTransactionsCount: number;
  activeRemindersCount: number;
  gdprCompliant: boolean;
}

// Module 51: ONEBD Citizen Rights & Legal Hotline
export interface CitizenLegalRightsItem {
  id: string;
  category: 'fundamental_rights' | 'women_children_safety' | 'cyber_crime' | 'tenant_rights' | 'consumer_rights';
  titleBn: string;
  titleEn: string;
  legalActBn: string;
  remedyStepsBn: string[];
  hotline: string;
  officialSourceUrl: string;
}

// Module 52: ONEBD Hajj & Umrah Portal
export interface HajjUmrahPortalItem {
  id: string;
  titleBn: string;
  serviceType: 'pre_registration' | 'verified_agencies' | 'flight_schedule' | 'health_guidelines' | 'umrah_rules';
  authorityBn: string;
  requiredDocumentsBn: string[];
  officialPortalUrl: string;
  keyInstructionsBn: string[];
  helpline: string;
}

// Module 53: ONEBD Overseas Remittance Desk
export interface RemittanceChannelItem {
  id: string;
  channelNameBn: string;
  channelType: 'commercial_bank' | 'mfs_partner' | 'exchange_house';
  incentivePercent: number; // e.g. 2.5
  processingTimeBn: string;
  transferGuideBn: string[];
  antiHundiWarningBn: string;
  officialPortalUrl: string;
}

// Module 54: ONEBD Krishi & Agro Call Center
export interface KrishiAdvisoryItem {
  id: string;
  cropNameBn: string;
  seasonType: 'rabi' | 'kharif_1' | 'kharif_2';
  commonDiseasesBn: string[];
  organicRemediesBn: string[];
  fertilizerDoseGuidelineBn: string;
  krishiCallCenterNo: string; // 16123
  sourceAuthorityBn: string;
}

// Module 55: ONEBD Senior Citizen & Universal Pension
export interface PensionDeskItem {
  id: string;
  schemeNameBn: string;
  schemeNameEn: string;
  targetBeneficiariesBn: string;
  monthlyDepositTiers: number[];
  eligibleAgeRangeBn: string;
  benefitsSummaryBn: string;
  officialEnrollmentUrl: string;
}

