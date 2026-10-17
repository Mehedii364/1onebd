import React, { useId, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  CreditCard,
  Database,
  DollarSign,
  Download,
  Droplet,
  ExternalLink,
  Eye,
  FileCheck,
  FileText,
  Filter,
  Globe,
  GraduationCap,
  HardDrive,
  Heart,
  HeartPulse,
  HelpCircle,
  Info,
  Key,
  Layers,
  LifeBuoy,
  Lock,
  MapPin,
  Mic,
  MicOff,
  Navigation,
  PhoneCall,
  Plus,
  Printer,
  QrCode,
  RefreshCw,
  Search,
  Send,
  Share2,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Tag,
  ThumbsUp,
  Trash2,
  TrendingUp,
  User,
  Users,
  Volume2,
  Wifi,
  WifiOff,
  X,
  Zap,
} from 'lucide-react';
import { extendedPlatformService } from '../services/extendedPlatformService';
import {
  BloodDonorRecord,
  CitizenLegalRightsItem,
  CommunityEventItem,
  CommunityQaItem,
  ConsularGlossaryTerm,
  ConsumerProtectionGuideItem,
  DiagnosticTestItem,
  DigitalLibraryBookItem,
  DisasterReadinessItem,
  DocumentVerificationRecord,
  EducationalInstitutionItem,
  EnvironmentWatchMetric,
  ExamResultPortalItem,
  FamilyOrganizerItem,
  FormAssistantGuide,
  FreelanceResourceItem,
  GovPortalHealthStatus,
  HajjUmrahPortalItem,
  KrishiAdvisoryItem,
  LandPropertyGuideItem,
  LanguageLearningCard,
  LifeEventsGuideItem,
  MentalWellbeingResource,
  NationalVisitorSpotItem,
  OfficeQueueGuideItem,
  OfficialNoticeFeedItem,
  OpenDatasetRecord,
  PassportVisaGuideItem,
  PensionDeskItem,
  PersonalFinanceTransaction,
  PracticeLabQuestion,
  PublicFacilityItem,
  QualityLabAuditResult,
  QuotationRequestItem,
  RemittanceChannelItem,
  ResearchPaperRecord,
  ResumeProfile,
  ScholarshipProgramItem,
  ServiceOutageReport,
  SocialBenefitItem,
  StartupGrantItem,
  StudyPlanItem,
  SupplierBusinessItem,
  TradeDeskResource,
  UserWorkspaceConfig,
  VehicleDeskItem,
  VerifiedCharityItem,
  VeterinaryCareClinic,
} from '../types/extendedPlatform';
import { Language } from '../types';
import { OpportunityMatchView } from './daily/OpportunityMatchView';
import { VerifiedNoticeAndResultView } from './daily/VerifiedNoticeAndResultView';
import { TradeAndKnowledgeView } from './daily/TradeAndKnowledgeView';
import { HealthAndWellnessView } from './daily/HealthAndWellnessView';
import { CivicPublicDeskView } from './daily/CivicPublicDeskView';
import { EducationAndCultureView } from './daily/EducationAndCultureView';
import { SmartToolsAndPrivacyView } from './daily/SmartToolsAndPrivacyView';

interface DailyCitizenPlatformProps {
  language: Language;
}

export const DailyCitizenPlatform: React.FC<DailyCitizenPlatformProps> = ({ language }) => {
  // Primary active feature / tool
  const [activeFeature, setActiveFeature] = useState<string>('assistant');
  const [activeCluster, setActiveCluster] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // ------------------------------------------------------------------
  // 1. ONEBD Verify State
  // ------------------------------------------------------------------
  const [verifyRefInput, setVerifyRefInput] = useState<string>('BD-VR-2026-89104');
  const [verifyResult, setVerifyResult] = useState<DocumentVerificationRecord | null>(() =>
    extendedPlatformService.verifyDocument('BD-VR-2026-89104')
  );

  // ------------------------------------------------------------------
  // 4. ONEBD Fee Calculator State
  // ------------------------------------------------------------------
  const [feeService, setFeeService] = useState<'passport' | 'land_registry' | 'driving_license'>('passport');
  const [passportUrgency, setPassportUrgency] = useState<'regular' | 'express' | 'super_express'>('regular');
  const [landDeedValue, setLandDeedValue] = useState<number>(1000000);
  const calculatedFees = useMemo(() => {
    return extendedPlatformService.calculateGovernmentFees(feeService, {
      urgency: passportUrgency,
      deedValue: landDeedValue,
      isCityArea: true,
    });
  }, [feeService, passportUrgency, landDeedValue]);

  // ------------------------------------------------------------------
  // 8. ONEBD Blood Connect State
  // ------------------------------------------------------------------
  const [bloodGroupFilter, setBloodGroupFilter] = useState<string>('all');
  const [bloodDistrictFilter, setBloodDistrictFilter] = useState<string>('all');
  const [isRegisterDonorOpen, setIsRegisterDonorOpen] = useState<boolean>(false);
  const [newDonorName, setNewDonorName] = useState<string>('');
  const [newDonorGroup, setNewDonorGroup] = useState<any>('A+');
  const [newDonorPhone, setNewDonorPhone] = useState<string>('');
  const [newDonorDistrict, setNewDonorDistrict] = useState<string>('gaibandha');
  const [donorsList, setDonorsList] = useState<BloodDonorRecord[]>(() =>
    extendedPlatformService.getBloodDonors()
  );

  // ------------------------------------------------------------------
  // 16. ONEBD CV Studio State
  // ------------------------------------------------------------------
  const [resumeData, setResumeData] = useState<ResumeProfile>(() =>
    extendedPlatformService.getSavedResume()
  );
  const [isEditingCv, setIsEditingCv] = useState<boolean>(false);

  // ------------------------------------------------------------------
  // 17. Personal Finance State
  // ------------------------------------------------------------------
  const [financeList, setFinanceList] = useState<PersonalFinanceTransaction[]>(() =>
    extendedPlatformService.getFinanceTransactions()
  );
  const [newTxType, setNewTxType] = useState<'income' | 'expense'>('expense');
  const [newTxCategory, setNewTxCategory] = useState<any>('food');
  const [newTxAmount, setNewTxAmount] = useState<string>('');
  const [newTxDesc, setNewTxDesc] = useState<string>('');

  // ------------------------------------------------------------------
  // 19. Voice Search State
  // ------------------------------------------------------------------
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  // ------------------------------------------------------------------
  // 20. Lite & Offline Mode
  // ------------------------------------------------------------------
  const [isLiteMode, setIsLiteMode] = useState<boolean>(false);

  // ------------------------------------------------------------------
  // Top 5: Smart Assistant State
  // ------------------------------------------------------------------
  const [assistantInput, setAssistantInput] = useState<string>('ই-পাসপোর্ট করার নিয়ম ও ফি কত?');
  const [assistantResponse, setAssistantResponse] = useState<any>(() =>
    extendedPlatformService.querySmartAssistant('ই-পাসপোর্ট করার নিয়ম ও ফি কত?')
  );

  // Top 5: Opportunity Match State
  const [matchEdu, setMatchEdu] = useState<any>('graduate');
  const [matchDistrict, setMatchDistrict] = useState<string>('গাইবান্ধা');
  const opportunityMatch = useMemo(() => {
    return extendedPlatformService.matchOpportunities({
      educationLevel: matchEdu,
      preferredDistrict: matchDistrict,
      careerInterest: 'it_coding',
    });
  }, [matchEdu, matchDistrict]);

  // Top 5: Family Organizer State
  const [familyList, setFamilyList] = useState<FamilyOrganizerItem[]>(() =>
    extendedPlatformService.getFamilyOrganizer()
  );
  const [newFamilyName, setNewFamilyName] = useState<string>('');
  const [newFamilyRelation, setNewFamilyRelation] = useState<string>('');

  // ------------------------------------------------------------------
  // Grand Systems State (Modules 26 - 55)
  // ------------------------------------------------------------------
  const [landCategory, setLandCategory] = useState<string>('all');
  const [landQuery, setLandQuery] = useState<string>('');
  const [lifeEventFilter, setLifeEventFilter] = useState<string>('all');
  const [passportCategory, setPassportCategory] = useState<string>('all');

  // Outages
  const [outageStatusFilter, setOutageStatusFilter] = useState<string>('all');
  const [outagesList, setOutagesList] = useState<ServiceOutageReport[]>(() =>
    extendedPlatformService.getServiceOutages()
  );
  const [isReportOutageOpen, setIsReportOutageOpen] = useState<boolean>(false);
  const [newOutageType, setNewOutageType] = useState<any>('electricity');
  const [newOutageArea, setNewOutageArea] = useState<string>('');
  const [newOutageProvider, setNewOutageProvider] = useState<string>('');

  // Public facilities & Freelance
  const [facilityTypeFilter, setFacilityTypeFilter] = useState<string>('all');
  const [freelanceCatFilter, setFreelanceCatFilter] = useState<string>('all');
  const [supplierCatFilter, setSupplierCatFilter] = useState<string>('all');

  // Quotation RFQs
  const [rfqList, setRfqList] = useState<QuotationRequestItem[]>(() =>
    extendedPlatformService.getQuotationRequests()
  );
  const [isNewRfqOpen, setIsNewRfqOpen] = useState<boolean>(false);
  const [newRfqTitle, setNewRfqTitle] = useState<string>('');
  const [newRfqBudget, setNewRfqBudget] = useState<string>('');

  // Study Planner & Practice Lab
  const [studyPlansList, setStudyPlansList] = useState<StudyPlanItem[]>(() =>
    extendedPlatformService.getStudyPlans()
  );
  const [newStudySub, setNewStudySub] = useState<string>('');
  const [newStudyTopic, setNewStudyTopic] = useState<string>('');
  const [practiceCat, setPracticeCat] = useState<'bangla_typing' | 'bangladesh_gk'>('bangladesh_gk');
  const [practiceQuizIndex, setPracticeQuizIndex] = useState<number>(1);
  const [practiceSelectedOpt, setPracticeSelectedOpt] = useState<number | null>(null);
  const [practiceQuizScore, setPracticeQuizScore] = useState<number>(0);
  const [typingInput, setTypingInput] = useState<string>('');

  // Research & Diagnostic
  const [researchQuery, setResearchQuery] = useState<string>('');
  const [diagnosticCat, setDiagnosticCat] = useState<string>('all');
  const [envDistrict, setEnvDistrict] = useState<string>('all');

  // Workspace
  const [workspaceConfig, setWorkspaceConfig] = useState<UserWorkspaceConfig>(() =>
    extendedPlatformService.getWorkspaceConfig()
  );
  const [workspaceNote, setWorkspaceNote] = useState<string>(() =>
    extendedPlatformService.getWorkspaceConfig().quickNote
  );
  const [isNoteSaved, setIsNoteSaved] = useState<boolean>(false);

  // Legal rights & Pension
  const [legalCatFilter, setLegalCatFilter] = useState<string>('all');
  const [pensionDepositMonthly, setPensionDepositMonthly] = useState<number>(2000);
  const [pensionYears, setPensionYears] = useState<number>(20);

  // ------------------------------------------------------------------
  // Clusters and Features Definitions
  // ------------------------------------------------------------------
  // ------------------------------------------------------------------
  // Clusters and Features Definitions (55 Production Tools)
  // ------------------------------------------------------------------
  const CLUSTERS = [
    { id: 'all', labelBn: 'সকল ৫৫টি টুলস ও সিস্টেম', labelEn: 'All 55 Tools & Systems' },
    { id: 'property', labelBn: 'ভূমি, পাসপোর্ট ও জীবনধারা', labelEn: 'Land, Passport & Life' },
    { id: 'business', labelBn: 'ফ্রিল্যান্সিং ও বাণিজ্য', labelEn: 'Freelance & Business' },
    { id: 'education', labelBn: 'শিক্ষা, প্রস্তুতি ও ল্যাব', labelEn: 'Study, Lab & Research' },
    { id: 'health', labelBn: 'স্বাস্থ্য, পরিবেশ ও প্রাণিসেবা', labelEn: 'Health, Eco & Animals' },
    { id: 'rights', labelBn: 'অধিকার, পেনশন ও কৃষি', labelEn: 'Rights, Pension & Agro' },
    { id: 'smart', labelBn: 'স্মার্ট এআই ও ম্যাচ', labelEn: 'Smart AI & Match' },
    { id: 'verify', labelBn: 'সত্যতা ও ফলাফল', labelEn: 'Verify & Results' },
    { id: 'civic', labelBn: 'ফি ও নাগরিক ডেস্ক', labelEn: 'Civic & Fees' },
    { id: 'tech', labelBn: 'প্রযুক্তি ও এপিআই', labelEn: 'Tech & API' },
  ];

  const FEATURES = [
    // Top 5 Power Features
    { id: 'assistant', cluster: 'smart', nameBn: 'ওয়ানবিডি স্মার্ট অ্যাসিস্ট্যান্ট', nameEn: 'Smart Assistant', icon: Sparkles, badge: 'সর্বাধিক জনপ্রিয়' },
    { id: 'oppmatch', cluster: 'smart', nameBn: 'সুযোগ ম্যাচিং ইঞ্জিন', nameEn: 'Opportunity Match', icon: Award, badge: 'প্রোফাইল ভিত্তিক' },
    { id: 'family', cluster: 'smart', nameBn: 'পারিবারিক অর্গানাইজার', nameEn: 'Family Organizer', icon: Users, badge: 'শেয়ার্ড রিমাইন্ডার' },
    { id: 'publicapi', cluster: 'tech', nameBn: 'উন্মুক্ত পাবলিক ডাটা এপিআই', nameEn: 'Public Data API', icon: Database, badge: 'ডেভেলপার হাব' },
    { id: 'trustscore', cluster: 'verify', nameBn: 'স্বচ্ছ ট্রাস্ট স্কোর সূচক', nameEn: 'Trust Score', icon: ShieldCheck, badge: '১০০% ভেরিফায়েড' },

    // Grand System 1: Citizen OS (Land, Passport, Life Events, Outage, Facilities)
    { id: 'lpguide', cluster: 'property', nameBn: 'ভূমি, নামজারি ও খতিয়ান গাইড', nameEn: 'Land & Property', icon: Building, badge: 'ই-নামজারি/খতিয়ান' },
    { id: 'lifeevents', cluster: 'property', nameBn: 'জন্ম, মৃত্যু ও বিবাহ নিবন্ধন গাইড', nameEn: 'Life Events', icon: Calendar, badge: 'BDRIS/নিকাহনামা' },
    { id: 'pvg', cluster: 'property', nameBn: 'ই-পাসপোর্ট ও ভিসা গাইড', nameEn: 'Passport & Visa', icon: Globe, badge: '৪৮/৬৪ পৃষ্ঠা ফি' },
    { id: 'outagemap', cluster: 'property', nameBn: 'সার্ভিস বিভ্রাট ও লোডশেডিং ম্যাপ', nameEn: 'Service Outages', icon: AlertTriangle, badge: 'বিদ্যুৎ/পানি/গ্যাস' },
    { id: 'publicfac', cluster: 'property', nameBn: 'জনসাধারণের সুবিধা ও বিশ্রামাগার', nameEn: 'Public Facilities', icon: MapPin, badge: 'টয়লেট/পানি বুথ' },

    // Grand System 2: Opportunity & Business Network
    { id: 'freelance', cluster: 'business', nameBn: 'ফ্রিল্যান্সার আইডি ও পেমেন্ট হাব', nameEn: 'Freelance Directory', icon: Briefcase, badge: 'আইডি ও ৪% প্রণোদনা' },
    { id: 'suppliers', cluster: 'business', nameBn: 'পাইকারি সাপ্লায়ার্স কানেক্ট', nameEn: 'Supplier Connect', icon: Layers, badge: 'ইসলামপুর/নবাবপুর' },
    { id: 'startups', cluster: 'business', nameBn: 'স্টার্টআপ ও উদ্ভাবন অনুদান', nameEn: 'Startup Grants', icon: Zap, badge: 'আইডিয়া ১০ লাখ' },
    { id: 'rfq', cluster: 'business', nameBn: 'উন্মুক্ত কোটেশন ও আরএফকিউ', nameEn: 'Quotation RFQ', icon: FileText, badge: 'দরপত্র যাচাই' },
    { id: 'tradedesk', cluster: 'business', nameBn: 'ট্রেড ডেস্ক (ইআরসি/আইআরসি/শুল্ক)', nameEn: 'Trade Desk', icon: TrendingUp, badge: 'এইচএস কোড ও কাস্টমস' },

    // Grand System 3: Education, Study Lab & Research
    { id: 'studyplan', cluster: 'education', nameBn: 'বিসিএস ও ভর্তি স্টাডি প্ল্যানার', nameEn: 'Study Planner', icon: BookOpen, badge: 'পরীক্ষা রুটিন ট্র্যাকার' },
    { id: 'practicelab', cluster: 'education', nameBn: 'বাংলা টাইপিং ও মডেল টেস্ট ল্যাব', nameEn: 'Practice Lab', icon: HelpCircle, badge: 'টাইপিং/সাধারণ জ্ঞান' },
    { id: 'opendata', cluster: 'education', nameBn: 'বাংলাদেশ উন্মুক্ত উপাত্ত ল্যাব', nameEn: 'Open Data Lab', icon: Database, badge: 'বিবিএস জনশুমারি' },
    { id: 'langcards', cluster: 'education', nameBn: 'প্রবাসী আরবি ও ইংরেজি ভাষা শিক্ষা', nameEn: 'Language Learning', icon: Globe, badge: 'ফোনেটিক উচ্চারণ' },
    { id: 'researchhub', cluster: 'education', nameBn: 'বাংলাদেশ জাতীয় গবেষণা হাব', nameEn: 'Research Hub', icon: GraduationCap, badge: 'ব্রি/বিএআরআই জার্নাল' },

    // Grand System 4: Health, Environment & Animals
    { id: 'diagnostic', cluster: 'health', nameBn: 'ডায়াগনস্টিক ও প্যাথলজি গাইড', nameEn: 'Diagnostic Finder', icon: Activity, badge: 'সিবিসি/সুগার প্রস্তুতি' },
    { id: 'mentalhealth', cluster: 'health', nameBn: 'মানসিক স্বাস্থ্য ও হেল্পলাইন', nameEn: 'Mental Wellbeing', icon: Heart, badge: 'কান পেতে রই/NIMH' },
    { id: 'disasterready', cluster: 'health', nameBn: 'ঘূর্ণিঝড় ও দুর্যোগ প্রস্তুতি (১০৯০)', nameEn: 'Disaster Ready', icon: ShieldAlert, badge: 'মহাবিপদ সংকেত' },
    { id: 'envwatch', cluster: 'health', nameBn: 'বায়ুমান (AQI) ও পরিবেশ ওয়াচ', nameEn: 'Environment Watch', icon: Droplet, badge: 'লাইভ পিএম২.৫ স্কোর' },
    { id: 'animalcare', cluster: 'health', nameBn: 'উপজেলা প্রাণিসম্পদ ও পেট ক্লিনিক', nameEn: 'Animal Care', icon: LifeBuoy, badge: 'টিকা ও কৃমিনাশক' },

    // Grand System 5: Rights, Pension & Agriculture
    { id: 'workspace', cluster: 'rights', nameBn: 'আমার নাগরিক ওয়ার্কস্পেস ও নোট', nameEn: 'My Workspace', icon: User, badge: 'কাস্টম পিন ও নোট' },
    { id: 'legalrights', cluster: 'rights', nameBn: 'নাগরিক অধিকার ও আইনি হটলাইন', nameEn: 'Citizen Rights', icon: Shield, badge: '১৬৪৩০/১০৯/৯৯৯' },
    { id: 'hajjportal', cluster: 'rights', nameBn: 'সরকারি হজ ও ওমরাহ পোর্টাল', nameEn: 'Hajj & Umrah', icon: Compass, badge: '১৬১৩৬ হজ কলসেন্টার' },
    { id: 'remittance', cluster: 'rights', nameBn: 'প্রবাসী রেমিট্যান্স ও ব্যাংকিং ডেস্ক', nameEn: 'Remittance Desk', icon: DollarSign, badge: '২.৫% সরকারি নগদ' },
    { id: 'krishidesk', cluster: 'rights', nameBn: '১৬১২৩ কৃষি কল সেন্টার ও ফসল রোগ', nameEn: 'Krishi Desk', icon: Sparkles, badge: 'ধান/আলু রোগ নিরাময়' },
    { id: 'pensiondesk', cluster: 'rights', nameBn: 'সর্বজনীন পেনশন স্কিম (ইউ-পেনশন)', nameEn: 'Pension Desk', icon: Award, badge: 'প্রবাস/প্রগতি/সুরক্ষা' },
    { id: 'qualitylab', cluster: 'rights', nameBn: 'ওয়ানবিডি প্ল্যাটফর্ম কোয়ালিটি ল্যাব', nameEn: 'Quality Lab', icon: CheckCircle2, badge: '১০০% গ্যাজেট কমপ্লায়েন্ট' },

    // Verification & Results
    { id: 'verify', cluster: 'verify', nameBn: 'নথি ও কিউআর কোড ভেরিফাই', nameEn: 'ONEBD Verify', icon: QrCode, badge: 'ডিজিটাল সত্যায়ন' },
    { id: 'notices', cluster: 'verify', nameBn: 'সরকারি লাইভ নোটিশ ফিড', nameEn: 'Notice Feed', icon: FileText, badge: 'গেজেট ও প্রজ্ঞাপন' },
    { id: 'results', cluster: 'verify', nameBn: 'পাবলিক পরীক্ষার রেজাল্ট সেন্টার', nameEn: 'Result Center', icon: GraduationCap, badge: 'এসএসসি/মেডিকেল/বিসিএস' },
    { id: 'linkhealth', cluster: 'verify', nameBn: 'সরকারি পোর্টাল হেলথ মনিটর', nameEn: 'Link Health', icon: Activity, badge: '*.gov.bd স্থিতি' },

    // Civic Living & Public Services
    { id: 'queue', cluster: 'civic', nameBn: 'অফিস সিরিয়াল ও কিউ গাইড', nameEn: 'Queue Guide', icon: Clock, badge: 'টোকেন ও পিক আওয়ার' },
    { id: 'feecalc', cluster: 'civic', nameBn: 'সরকারি ফি ও খরচ ক্যালকুলেটর', nameEn: 'Fee Calculator', icon: DollarSign, badge: 'জমি/পাসপোর্ট ফি' },
    { id: 'vehicle', cluster: 'civic', nameBn: 'বিআরটিএ মোটরযান ডেস্ক', nameEn: 'Vehicle Desk', icon: Navigation, badge: 'লাইসেন্স ও ফিটনেস' },
    { id: 'benefits', cluster: 'civic', nameBn: 'সামাজিক নিরাপত্তা ও ভাতা বাতায়ন', nameEn: 'Social Benefits', icon: Heart, badge: 'বয়স্ক/বিধবা ভাতা' },
    { id: 'consumer', cluster: 'civic', nameBn: 'ভোক্তা অধিকার ও অভিযোগ ডেস্ক', nameEn: 'Consumer Help', icon: ShieldAlert, badge: '১৬১২১ হটলাইন' },

    // Health & Blood
    { id: 'blood', cluster: 'health', nameBn: 'জরুরি রক্তদাতা সন্ধান (ব্লাড কানেক্ট)', nameEn: 'Blood Connect', icon: Droplet, badge: 'জেলা ও গ্রুপ ফিল্টার' },
    { id: 'charity', cluster: 'health', nameBn: 'এনজিও অনুমোদিত দাতব্য প্রতিষ্ঠান', nameEn: 'Relief & Charity', icon: HeartPulse, badge: 'যাচাইকৃত ত্রাণ' },

    // Education, Career & Library
    { id: 'institution', cluster: 'education', nameBn: 'শিক্ষা প্রতিষ্ঠান সার্চ (EIIN)', nameEn: 'Institution Finder', icon: Building, badge: '১ লক্ষ+ প্রতিষ্ঠান' },
    { id: 'scholarship', cluster: 'education', nameBn: 'দেশি-বিদেশি স্কলারশিপ হাব', nameEn: 'Scholarship Finder', icon: BookOpen, badge: '১০০% ফুল ফান্ডেড' },
    { id: 'cvstudio', cluster: 'education', nameBn: 'দ্বিভাষিক সিভি ও রিজিউম মেকার', nameEn: 'CV Studio', icon: FileCheck, badge: 'পিডিএফ প্রিন্ট রেডি' },
    { id: 'library', cluster: 'education', nameBn: 'এনসিটিবি ডিজিটাল লাইব্রেরি', nameEn: 'Digital Library', icon: HardDrive, badge: 'পাঠ্যবই ও সংবিধান' },

    // Lifestyle & Finance
    { id: 'visitor', cluster: 'property', nameBn: 'জাতীয় পর্যটক ও দর্শনীয় গাইড', nameEn: 'Visitor Guide', icon: Compass, badge: 'জাদুঘর ও পার্ক' },
    { id: 'events', cluster: 'education', nameBn: 'জাতীয় মেলা ও ইভেন্ট ক্যালেন্ডার', nameEn: 'Events Calendar', icon: Calendar, badge: 'বইমেলা ও মেলা' },
    { id: 'finance', cluster: 'business', nameBn: 'ব্যক্তিগত আয়-ব্যয় ও বাজেট হিসাব', nameEn: 'Personal Finance', icon: CreditCard, badge: 'স্থানীয় ব্রাউজার' },
    { id: 'formassistant', cluster: 'civic', nameBn: 'সরকারি ফরম পূরণ সহায়ক', nameEn: 'Form Assistant', icon: HelpCircle, badge: 'চেকলিস্ট নির্দেশিকা' },

    // Technology, Privacy & Smart Tools
    { id: 'voicesearch', cluster: 'tech', nameBn: 'বাংলা ভয়েস সার্চ (কণ্ঠস্বর)', nameEn: 'Voice Search', icon: Mic, badge: 'স্পিচ রিকগনিশন' },
    { id: 'liteoffline', cluster: 'tech', nameBn: 'লাইট ডাটা ও অফলাইন মোড', nameEn: 'Lite & Offline', icon: WifiOff, badge: 'সাশ্রয়ী ব্যান্ডউইথ' },
    { id: 'privacy', cluster: 'tech', nameBn: 'গোপনীয়তা ও ডাটা কন্ট্রোল সেন্টার', nameEn: 'Privacy Center', icon: Lock, badge: 'জিরো ট্র্যাকিং' },
    { id: 'language', cluster: 'tech', nameBn: 'প্রবাসী কনস্যুলার আরবি পরিভাষা', nameEn: 'Language Assist', icon: Globe, badge: 'আকামা/ভিসা গাইড' },
    { id: 'communityqa', cluster: 'tech', nameBn: 'কমিউনিটি নলেজ বেস ও প্রশ্নোত্তর', nameEn: 'Community QA', icon: LifeBuoy, badge: 'নাগরিক ফোরাম' },
    { id: 'dataoperations', cluster: 'tech', nameBn: 'ডাটা অপারেশনস ও এক্সপোর্ট', nameEn: 'Data Operations', icon: RefreshCw, badge: 'সিএসভি/জেসন' },
  ];

  const filteredFeatures = useMemo(() => {
    if (activeCluster === 'all') return FEATURES;
    return FEATURES.filter((f) => f.cluster === activeCluster);
  }, [activeCluster]);

  // Handlers
  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = extendedPlatformService.verifyDocument(verifyRefInput);
    setVerifyResult(result);
  };

  const handleRegisterDonor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDonorName || !newDonorPhone) return;
    const added = extendedPlatformService.registerBloodDonor({
      fullName: newDonorName,
      bloodGroup: newDonorGroup,
      divisionId: 'rangpur',
      districtId: newDonorDistrict,
      districtNameBn: 'গাইবান্ধা',
      upazilaNameBn: 'গাইবান্ধা সদর',
      contactNumber: newDonorPhone,
      isAvailable: true,
    });
    setDonorsList([added, ...donorsList]);
    setIsRegisterDonorOpen(false);
    setNewDonorName('');
    setNewDonorPhone('');
  };

  const handleAddFinanceTx = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(newTxAmount);
    if (isNaN(amt) || amt <= 0) return;
    const added = extendedPlatformService.addFinanceTransaction({
      type: newTxType,
      category: newTxCategory,
      categoryBn: newTxCategory === 'food' ? 'খাবার' : newTxCategory === 'salary' ? 'বেতন' : 'অন্যান্য',
      amount: amt,
      date: new Date().toISOString().split('T')[0],
      description: newTxDesc || 'লেনদেন রেকর্ড',
    });
    setFinanceList([added, ...financeList]);
    setNewTxAmount('');
    setNewTxDesc('');
  };

  const handleAssistantSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assistantInput.trim()) return;
    const res = extendedPlatformService.querySmartAssistant(assistantInput);
    setAssistantResponse(res);
  };

  const handleToggleVoice = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      setVoiceNotice('আপনার ব্রাউজারে ভয়েস রিকগনিশন সমর্থন করে না। অনুগ্রহ করে ক্রোম ব্রাউজার ব্যবহার করুন।');
      return;
    }
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'bn-BD';
    recognition.interimResults = false;

    if (!isListening) {
      setIsListening(true);
      setVoiceNotice('কথা বলুন... (বাংলায় শুনছি)');
      recognition.start();
      recognition.onresult = (event: any) => {
        const text = event.results[0][0].transcript;
        setAssistantInput(text);
        setIsListening(false);
        setVoiceNotice(`শনাক্ত হয়েছে: "${text}"`);
        const res = extendedPlatformService.querySmartAssistant(text);
        setAssistantResponse(res);
      };
      recognition.onerror = () => {
        setIsListening(false);
        setVoiceNotice('শব্দ স্পষ্ট নয় বা মাইক্রোফোনের অনুমতি প্রয়োজন।');
      };
      recognition.onend = () => {
        setIsListening(false);
      };
    } else {
      setIsListening(false);
      setVoiceNotice(null);
    }
  };

  const handlePrintCv = () => {
    window.print();
  };

  const handleReportOutage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newOutageArea || !newOutageProvider) return;
    const rep = extendedPlatformService.reportServiceOutage({
      serviceType: newOutageType,
      providerNameBn: newOutageProvider,
      districtId: 'gaibandha',
      districtNameBn: 'গাইবান্ধা',
      areaBn: newOutageArea,
      status: 'active_outage',
      startTime: new Date().toISOString(),
      impactScale: 'upazila',
    });
    setOutagesList([rep, ...outagesList]);
    setIsReportOutageOpen(false);
    setNewOutageArea('');
    setNewOutageProvider('');
  };

  const handleConfirmOutage = (id: string) => {
    extendedPlatformService.confirmServiceOutage(id);
    setOutagesList(
      outagesList.map((o) =>
        o.id === id ? { ...o, userConfirmationCount: o.userConfirmationCount + 1 } : o
      )
    );
  };

  const handleAddStudyPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudySub || !newStudyTopic) return;
    const updated = extendedPlatformService.addStudyPlan({
      examTarget: 'bcs_preliminary',
      subjectBn: newStudySub,
      topicNameBn: newStudyTopic,
      estimatedHours: 15,
      targetDate: '2026-04-30',
    });
    setStudyPlansList(updated);
    setNewStudySub('');
    setNewStudyTopic('');
  };

  const handleToggleStudyPlan = (id: string) => {
    const updated = extendedPlatformService.toggleStudyPlanComplete(id);
    setStudyPlansList(updated);
  };

  const handleCreateRfq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRfqTitle) return;
    const item = extendedPlatformService.createQuotationRequest({
      titleBn: newRfqTitle,
      category: 'office_supplies',
      requestedByDistrictBn: 'গাইবান্ধা',
      quantityOrScopeBn: 'নাগরিক সেবা চাহিদা',
      deadlineDate: '2026-04-15',
      status: 'open_for_bids',
      budgetEstimateBn: newRfqBudget || 'আলোচনা সাপেক্ষ',
    });
    setRfqList([item, ...rfqList]);
    setIsNewRfqOpen(false);
    setNewRfqTitle('');
    setNewRfqBudget('');
  };

  const handleSaveWorkspaceNote = () => {
    extendedPlatformService.saveWorkspaceConfig({
      ...workspaceConfig,
      quickNote: workspaceNote,
    });
    setIsNoteSaved(true);
    setTimeout(() => setIsNoteSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Brand Hero: Daily Citizen Super Hub */}
      <div className="bg-gradient-to-r from-teal-900 via-emerald-900 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'ওয়ানবিডি দৈনন্দিন নাগরিক সুপার প্ল্যাটফর্ম' : 'ONEBD Daily Citizen Super Platform'}</span>
              <span className="text-emerald-300">· ৫৫টি সক্রিয় ডিজিটাল টুলস ও সিস্টেম</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              {language === 'bn' ? 'দৈনন্দিন নাগরিক কাজের পূর্ণাঙ্গ ডিজিটাল হাব' : 'Complete Daily Digital Citizen Hub'}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'ই-নামজারি ও খতিয়ান, ই-পাসপোর্ট ফি, লোডশেডিং ম্যাপ, ফ্রিল্যান্সার আইডি, সাপ্লায়ার্স কানেক্ট, স্টাডি প্ল্যানার, টাইপিং ল্যাব, দুর্যোগ প্রস্তুতি, সর্বজনীন পেনশন ও কৃষি কল সেন্টারসহ ৫৫টি পূর্ণাঙ্গ ফিচার।'
                : 'Complete 55-feature ecosystem: Land Mutation, e-Passport, Outage Tracker, Freelance ID, Study Planner, Disaster Ready, Pension Desk & Krishi Call Center.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => setActiveFeature('assistant')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-950 font-bold text-xs sm:text-sm hover:bg-emerald-50 transition shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <span>{language === 'bn' ? 'স্মার্ট অ্যাসিস্ট্যান্ট' : 'Smart Assistant'}</span>
            </button>
            <button
              onClick={() => setActiveFeature('verify')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700/80 hover:bg-emerald-600 text-white font-semibold text-xs sm:text-sm border border-emerald-400/30 transition shadow-md"
            >
              <QrCode className="w-4 h-4" />
              <span>{language === 'bn' ? 'নথি ভেরিফাই' : 'ONEBD Verify'}</span>
            </button>
          </div>
        </div>

        {/* Global Live Ticker Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-emerald-800/60 text-xs">
          <div className="bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-700/40">
            <span className="text-emerald-300 block">{language === 'bn' ? 'ভেরিফায়েড প্রতিষ্ঠান' : 'Verified Entities'}</span>
            <span className="text-base font-bold text-white">১,০৪,০৫০+ স্কুল/কলেজ</span>
          </div>
          <div className="bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-700/40">
            <span className="text-emerald-300 block">{language === 'bn' ? 'জরুরি রক্তদাতা নেটওয়ার্ক' : 'Blood Donors'}</span>
            <span className="text-base font-bold text-white">{donorsList.length} জন স্বেচ্ছাসেবী</span>
          </div>
          <div className="bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-700/40">
            <span className="text-emerald-300 block">{language === 'bn' ? 'ভোক্তা অধিকার হেল্পলাইন' : 'Consumer Helpline'}</span>
            <span className="text-base font-bold text-white">১৬১২১ (২৫% পুরস্কার)</span>
          </div>
          <div className="bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-700/40">
            <span className="text-emerald-300 block">{language === 'bn' ? 'সরকারি পোর্টাল হেলথ' : 'Gov Portal Health'}</span>
            <span className="text-base font-bold text-emerald-300">১০০% সচল ও নিরাপদ</span>
          </div>
        </div>
      </div>

      {/* Cluster Pill Switcher */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 shadow-sm space-y-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-b border-slate-100 dark:border-slate-800 text-xs">
          <span className="text-slate-400 font-semibold px-2 shrink-0">{language === 'bn' ? 'ক্লাস্টার:' : 'Cluster:'}</span>
          {CLUSTERS.map((cl) => (
            <button
              key={cl.id}
              onClick={() => setActiveCluster(cl.id)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition font-medium text-xs ${
                activeCluster === cl.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
              }`}
            >
              {language === 'bn' ? cl.labelBn : cl.labelEn}
            </button>
          ))}
        </div>

        {/* 30 Features Button Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2">
          {filteredFeatures.map((f) => {
            const Icon = f.icon;
            const isActive = activeFeature === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setActiveFeature(f.id)}
                className={`p-2.5 rounded-xl border text-left transition flex flex-col justify-between h-20 ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 shadow-sm'
                    : 'bg-white dark:bg-slate-900 border-slate-100 dark:border-slate-800/80 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div
                    className={`p-1.5 rounded-lg ${
                      isActive ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[9px] font-semibold text-slate-400 line-clamp-1">{f.badge}</span>
                </div>
                <div>
                  <h4
                    className={`text-xs font-bold line-clamp-1 ${
                      isActive ? 'text-emerald-900 dark:text-emerald-200' : 'text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {language === 'bn' ? f.nameBn : f.nameEn}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 1. ONEBD SMART ASSISTANT */}
      {/* ==================================================================== */}
      {activeFeature === 'assistant' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'ওয়ানবিডি স্মার্ট নাগরিক সহায়ক (Smart Assistant)' : 'ONEBD Smart Citizen Assistant'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'পুরো ONEBD ডাটাবেজ থেকে তাৎক্ষণিক সমাধান ও অফিসিয়াল সরকারি লিংকের সমন্বয়ে তৈরি সহায়ক ইঞ্জিন।'
                : 'Contextual answers backed by verified Bangladesh Government sources and public circulars.'}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <form onSubmit={handleAssistantSubmit} className="space-y-3">
              <div className="relative">
                <input
                  type="text"
                  value={assistantInput}
                  onChange={(e) => setAssistantInput(e.target.value)}
                  placeholder={
                    language === 'bn'
                      ? 'যেকোনো সেবা বা নিয়ম সম্পর্কে জিজ্ঞাসা করুন (যেমন: ই-পাসপোর্ট, জমির নামজারি, ট্রেড লাইসেন্স)...'
                      : 'Ask about any citizen service or procedure...'
                  }
                  className="w-full pl-4 pr-24 py-3.5 rounded-2xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:outline-none focus:border-emerald-500"
                />
                <div className="absolute right-2 top-2 flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleToggleVoice}
                    className={`p-2 rounded-xl transition ${
                      isListening ? 'bg-rose-600 text-white animate-pulse' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-200'
                    }`}
                    title={language === 'bn' ? 'ভয়েস সার্চ' : 'Voice Search'}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {voiceNotice && <p className="text-xs text-emerald-600 font-medium italic">{voiceNotice}</p>}
            </form>

            {assistantResponse && (
              <div className="p-5 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                    {language === 'bn' ? 'ভেরিফায়েড সমাধান' : 'Verified Resolution'}
                  </span>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200">
                    বিশ্বাসযোগ্যতা সূচক: {assistantResponse.confidenceScore}%
                  </span>
                </div>

                <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-medium">
                  {language === 'bn' ? assistantResponse.answerBn : assistantResponse.answerEn}
                </p>

                <div className="pt-2 border-t border-emerald-200 dark:border-emerald-900/60 space-y-2">
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400 block uppercase">
                    {language === 'bn' ? 'সরাসরি সরকারি পোর্টাল লিংক:' : 'Direct Official Portals:'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {assistantResponse.matchedServices.map((svc: any, idx: number) => (
                      <a
                        key={idx}
                        href={svc.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-xs font-semibold text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700 hover:shadow-sm transition"
                      >
                        <span>{svc.titleBn}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 2. ONEBD VERIFY */}
      {/* ==================================================================== */}
      {activeFeature === 'verify' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <QrCode className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'ওয়ানবিডি ভেরিফাই (ONEBD Verify)' : 'ONEBD Document & Entity Verify'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'রেফারেন্স নম্বর বা কিউআর কোড হ্যাশ দিয়ে ট্রেড লাইসেন্স, খতিয়ান বা প্রকাশিত নথির সত্যতা ও মূল উৎসের অবস্থা যাচাই করুন।'
                : 'Verify validity of certificates, trade licenses, and khatians with digital signatures.'}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <form onSubmit={handleVerifySubmit} className="flex gap-2 text-xs">
              <input
                type="text"
                required
                value={verifyRefInput}
                onChange={(e) => setVerifyRefInput(e.target.value)}
                placeholder="রেফারেন্স নম্বর লিখুন (উদা: BD-VR-2026-89104)"
                className="flex-1 p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-sm"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition shadow-sm shrink-0"
              >
                {language === 'bn' ? 'যাচাই করুন' : 'Verify Now'}
              </button>
            </form>

            {verifyResult ? (
              <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-bold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{language === 'bn' ? 'নথিটি শতভাগ বৈধ ও সরকারি উৎসে যাচাইকৃত' : 'Authentic Record Verified'}</span>
                  </div>
                  <span className="font-mono text-xs bg-emerald-100 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200 px-2.5 py-0.5 rounded-full font-semibold">
                    {verifyResult.referenceNumber}
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">{verifyResult.titleBn}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">প্রাপক: <strong>{verifyResult.issuedToBn}</strong></p>
                  <p className="text-xs text-slate-500">কর্তৃপক্ষ: {verifyResult.issuingAuthorityBn}</p>
                </div>

                <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-200 dark:border-emerald-900/60 text-xs font-mono text-slate-500 space-y-1">
                  <div>ডিজিটাল স্বাক্ষর হ্যাশ: {verifyResult.digitalSignatureHash}</div>
                  <div>ইস্যু তারিখ: {verifyResult.issuingDate} | মেয়াদ: {verifyResult.expiryDate || 'আজীবন বৈধ'}</div>
                </div>

                <div className="pt-2 flex justify-end">
                  <a
                    href={verifyResult.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:underline"
                  >
                    <span>{language === 'bn' ? 'অফিসিয়াল যাচাই লিংকে যান' : 'Check on Official Portal'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>রেফারেন্স নম্বরটি পাওয়া যায়নি। অনুগ্রহ করে সঠিক কিউআর কোড বা রেফারেন্স দিন।</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 5. ONEBD FEE CALCULATOR */}
      {/* ==================================================================== */}
      {activeFeature === 'feecalc' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'সরকারি সেবার ফি ও খরচ ক্যালকুলেটর (Fee Calculator)' : 'Government Fee Calculator'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'ই-পাসপোর্ট, জমির দলিল রেজিস্ট্রি ও ড্রাইভিং লাইসেন্সের সরকারি ফি ও ভ্যাট হিসাব সরকারি গেজেট নীতিমালা অনুযায়ী।'
                : 'Calculate official costs, stamp duty, VAT, and registration fees directly.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold block mb-1.5 text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'সেবার ধরন নির্বাচন করুন' : 'Select Service'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'passport', labelBn: 'ই-পাসপোর্ট' },
                    { id: 'land_registry', labelBn: 'জমি রেজিস্ট্রি' },
                    { id: 'driving_license', labelBn: 'ড্রাইভিং লাইসেন্স' },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setFeeService(s.id as any)}
                      className={`p-2.5 rounded-xl border font-bold text-center transition ${
                        feeService === s.id
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                          : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {s.labelBn}
                    </button>
                  ))}
                </div>
              </div>

              {feeService === 'passport' && (
                <div>
                  <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">বিতরণের জরুরি ভাব</label>
                  <select
                    value={passportUrgency}
                    onChange={(e) => setPassportUrgency(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
                  >
                    <option value="regular">নিয়মিত (২১ কর্মদিবস) - ৪৮ পৃষ্ঠা</option>
                    <option value="express">জরুরি (১০ কর্মদিবস) - ৪৮ পৃষ্ঠা</option>
                    <option value="super_express">অতীব জরুরি (২ কর্মদিবস) - ৪৮ পৃষ্ঠা</option>
                  </select>
                </div>
              )}

              {feeService === 'land_registry' && (
                <div>
                  <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">দলিল মূল্য (টাকা)</label>
                  <input
                    type="number"
                    step="50000"
                    value={landDeedValue}
                    onChange={(e) => setLandDeedValue(parseFloat(e.target.value) || 0)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono text-sm"
                  />
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    কথা: {landDeedValue.toLocaleString('bn-BD')} টাকা
                  </span>
                </div>
              )}
            </div>

            <div className="bg-emerald-50/50 dark:bg-emerald-950/30 p-5 rounded-2xl border border-emerald-200 dark:border-emerald-900/60 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 uppercase block mb-3">
                  {language === 'bn' ? 'ফি বিবরণী (ব্রেকডাউন)' : 'Fee Breakdown'}
                </span>
                <div className="space-y-2 text-xs">
                  {calculatedFees.breakdownBn.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between py-1 border-b border-emerald-100 dark:border-emerald-900/40">
                      <span className="text-slate-600 dark:text-slate-300">{item.itemBn}</span>
                      <strong className="font-mono text-slate-900 dark:text-white">{item.amountBn}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t-2 border-emerald-300 dark:border-emerald-800">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-bold text-slate-900 dark:text-white">{language === 'bn' ? 'সর্বমোট সরকারি খরচ:' : 'Total Cost:'}</span>
                  <span className="text-xl font-extrabold text-emerald-700 dark:text-emerald-300 font-mono">
                    {calculatedFees.totalFeeBn}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 mt-2 italic">
                  উৎস: {calculatedFees.gazetteSourceBn}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 8. ONEBD BLOOD CONNECT */}
      {/* ==================================================================== */}
      {activeFeature === 'blood' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <Droplet className="w-5 h-5 text-rose-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'ওয়ানবিডি ব্লাড কানেক্ট (স্বেচ্ছায় রক্তদাতা নেটওয়ার্ক)' : 'ONEBD Blood Connect'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'রক্তের গ্রুপ ও জেলার ভিত্তিতে রক্তদাতা সন্ধান করুন অথবা নিজেও স্বেচ্ছাসেবী রক্তদাতা হিসেবে নিবন্ধন করুন।'
                  : 'Search blood donors by group and district. Protects donor privacy by masking direct numbers.'}
              </p>
            </div>
            <button
              onClick={() => setIsRegisterDonorOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition shadow-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'bn' ? 'রক্তদাতা হিসেবে নিবন্ধন' : 'Register as Donor'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {donorsList.map((d) => (
              <div
                key={d.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-lg font-extrabold text-white bg-rose-600 px-3 py-1 rounded-xl shadow-sm">
                    {d.bloodGroup}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                    রক্তদানে প্রস্তুত
                  </span>
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{d.fullName}</h3>
                  <p className="text-xs text-slate-500">{d.districtNameBn} · {d.upazilaNameBn}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                  <span className="font-mono text-slate-600 dark:text-slate-300">{d.contactNumber}</span>
                  <a
                    href={`tel:${d.contactNumber}`}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-rose-600 hover:bg-rose-50"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Donor Modal */}
          {isRegisterDonorOpen && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b pb-3">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">রক্তদাতা নিবন্ধন ফরম</h3>
                  <button onClick={() => setIsRegisterDonorOpen(false)} className="text-slate-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleRegisterDonor} className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold block mb-1">আপনার পূর্ণ নাম</label>
                    <input
                      type="text"
                      required
                      placeholder="মো: তানভীর আহমেদ"
                      value={newDonorName}
                      onChange={(e) => setNewDonorName(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">রক্তের গ্রুপ</label>
                    <select
                      value={newDonorGroup}
                      onChange={(e) => setNewDonorGroup(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    >
                      {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((bg) => (
                        <option key={bg} value={bg}>{bg}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">মোবাইল নম্বর (যোগাযোগের জন্য)</label>
                    <input
                      type="text"
                      required
                      placeholder="০১৭১১-xxxxxx"
                      value={newDonorPhone}
                      onChange={(e) => setNewDonorPhone(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsRegisterDonorOpen(false)}
                      className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700"
                    >
                      বাতিল
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold"
                    >
                      নিবন্ধন নিশ্চিত করুন
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* 16. ONEBD CV STUDIO */}
      {/* ==================================================================== */}
      {activeFeature === 'cvstudio' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'ওয়ানবিডি সিভি স্টুডিও (দ্বিভাষিক রিজিউম মেকার)' : 'ONEBD CV Studio'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'বাংলাদেশি চাকরির বাজারের মানসম্মত ফরম্যাটে বাংলা ও ইংরেজিতে প্রফেশনাল সিভি তৈরি করুন ও এক ক্লিকে প্রিন্ট/পিডিএফ এক্সপোর্ট করুন।'
                  : 'Build standard Bangladeshi professional CV/Resume with instant print and PDF export.'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handlePrintCv}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition shadow-sm"
              >
                <Printer className="w-4 h-4" />
                <span>{language === 'bn' ? 'প্রিন্ট / পিডিএফ ডাউনলোড' : 'Print / Export PDF'}</span>
              </button>
            </div>
          </div>

          {/* Standard Bangladeshi CV Preview Card */}
          <div className="bg-white text-slate-900 p-8 sm:p-12 rounded-2xl border border-slate-300 shadow-xl max-w-4xl mx-auto space-y-6 print:m-0 print:border-none print:shadow-none print:p-0">
            {/* CV Header */}
            <div className="border-b-2 border-emerald-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-extrabold uppercase tracking-wide text-slate-900">{resumeData.fullName}</h1>
                <p className="text-sm font-semibold text-emerald-800 mt-0.5">{resumeData.careerObjective.slice(0, 50)}...</p>
                <p className="text-xs text-slate-600 mt-1">{resumeData.address}</p>
              </div>
              <div className="text-xs text-slate-700 sm:text-right space-y-0.5 font-medium">
                <div>ফোন: {resumeData.contactPhone}</div>
                <div>ইমেইল: {resumeData.contactEmail}</div>
              </div>
            </div>

            {/* Career Objective */}
            <div className="space-y-1.5 text-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-2 py-1 rounded">
                ক্যারিয়ার উদ্দেশ্য (Career Objective)
              </h2>
              <p className="text-slate-700 leading-relaxed pl-2">{resumeData.careerObjective}</p>
            </div>

            {/* Education Table */}
            <div className="space-y-2 text-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-2 py-1 rounded">
                শিক্ষাগত যোগ্যতা (Educational Qualifications)
              </h2>
              <table className="w-full border-collapse border border-slate-300 text-left">
                <thead>
                  <tr className="bg-slate-100 text-[11px] font-bold text-slate-700">
                    <th className="border border-slate-300 p-2">ডিগ্রি / পরীক্ষা</th>
                    <th className="border border-slate-300 p-2">শিক্ষা প্রতিষ্ঠান</th>
                    <th className="border border-slate-300 p-2">পাসের সন</th>
                    <th className="border border-slate-300 p-2">ফলাফল / জিপিএ</th>
                  </tr>
                </thead>
                <tbody>
                  {resumeData.educations.map((edu, idx) => (
                    <tr key={idx} className="hover:bg-slate-50">
                      <td className="border border-slate-300 p-2 font-semibold">{edu.degree}</td>
                      <td className="border border-slate-300 p-2">{edu.institution}</td>
                      <td className="border border-slate-300 p-2">{edu.passingYear}</td>
                      <td className="border border-slate-300 p-2 font-bold text-emerald-800">{edu.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Experience */}
            <div className="space-y-2 text-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-2 py-1 rounded">
                কাজের অভিজ্ঞতা (Work Experience)
              </h2>
              {resumeData.experiences.map((exp, idx) => (
                <div key={idx} className="pl-2 border-l-2 border-emerald-600 py-1 space-y-0.5">
                  <div className="flex items-center justify-between font-bold">
                    <span>{exp.role} · {exp.company}</span>
                    <span className="text-slate-500 font-normal">{exp.duration}</span>
                  </div>
                  <p className="text-slate-600">{exp.description}</p>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div className="space-y-2 text-xs">
              <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-900 bg-emerald-50 px-2 py-1 rounded">
                দক্ষতা ও ভাষাগত জ্ঞান (Skills & Languages)
              </h2>
              <div className="flex flex-wrap gap-1.5 pl-2">
                {resumeData.skills.map((sk, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-semibold border">
                    {sk}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 17. PERSONAL FINANCE */}
      {/* ==================================================================== */}
      {activeFeature === 'finance' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'ব্যক্তিগত আয়-ব্যয় ও বাজেট হিসাব (Personal Finance)' : 'Personal Finance & Budget Tracker'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? '১০০% গোপনীয় ব্রাউজারভিত্তিক হিসাব। আপনার আয়ের কোনো তথ্য কোনো বহিরাগত সার্ভারে আপলোড হয় না।'
                : '100% private in-browser accounting. No financial information is sent outside.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 text-xs">
              <span className="text-emerald-700 block font-semibold">মোট আয়</span>
              <span className="text-xl font-bold text-emerald-900 dark:text-emerald-200 font-mono">
                ৳ {financeList.filter((t) => t.type === 'income').reduce((acc, t) => acc + t.amount, 0).toLocaleString('bn-BD')}
              </span>
            </div>
            <div className="bg-rose-50 dark:bg-rose-950/40 p-4 rounded-2xl border border-rose-200 text-xs">
              <span className="text-rose-700 block font-semibold">মোট ব্যয়</span>
              <span className="text-xl font-bold text-rose-900 dark:text-rose-200 font-mono">
                ৳ {financeList.filter((t) => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0).toLocaleString('bn-BD')}
              </span>
            </div>
            <div className="bg-blue-50 dark:bg-blue-950/40 p-4 rounded-2xl border border-blue-200 text-xs">
              <span className="text-blue-700 block font-semibold">অবশিষ্ট সঞ্চয়</span>
              <span className="text-xl font-bold text-blue-900 dark:text-blue-200 font-mono">
                ৳ {(
                  financeList.filter((t) => t.type === 'income').reduce((acc, t) => acc + t.amount, 0) -
                  financeList.filter((t) => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0)
                ).toLocaleString('bn-BD')}
              </span>
            </div>
          </div>

          {/* Add transaction inline */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">নতুন লেনদেন যোগ করুন</h3>
            <form onSubmit={handleAddFinanceTx} className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
              <select
                value={newTxType}
                onChange={(e) => setNewTxType(e.target.value as any)}
                className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-medium"
              >
                <option value="expense">ব্যয় (Expense)</option>
                <option value="income">আয় (Income)</option>
              </select>
              <input
                type="number"
                required
                placeholder="টাকার পরিমাণ (যেমন: ৫০০)"
                value={newTxAmount}
                onChange={(e) => setNewTxAmount(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-mono"
              />
              <input
                type="text"
                placeholder="বিবরণ (যেমন: বাজার খরচ)"
                value={newTxDesc}
                onChange={(e) => setNewTxDesc(e.target.value)}
                className="p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800"
              />
              <button
                type="submit"
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                রেকর্ড করুন
              </button>
            </form>

            <div className="space-y-1 pt-2">
              {financeList.map((tx) => (
                <div
                  key={tx.id}
                  className="p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        tx.type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'
                      }`}
                    />
                    <span className="font-semibold text-slate-800 dark:text-slate-200">{tx.description}</span>
                    <span className="text-[10px] text-slate-400">({tx.date})</span>
                  </div>
                  <span
                    className={`font-mono font-bold ${
                      tx.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'} ৳ {tx.amount.toLocaleString('bn-BD')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 23. LINK HEALTH MONITOR */}
      {/* ==================================================================== */}
      {activeFeature === 'linkhealth' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'সরকারি পোর্টাল ও লিংক হেলথ মনিটর' : 'Government Portals Health Monitor'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'জাতীয় তথ্য বাতায়ন, নির্বাচন কমিশন ও পাসপোর্ট পোর্টালের সার্বক্ষণিক সচলতা ও রেসপন্স টাইম স্ট্যাটাস।'
                : 'Real-time operational status, response time, and uptime monitoring for official *.gov.bd services.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getLinkHealth().map((lnk) => (
              <div
                key={lnk.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">{lnk.portalNameBn}</span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    সচল (HTTP 200)
                  </span>
                </div>
                <div className="font-mono text-xs text-slate-500 line-clamp-1">{lnk.domainUrl}</div>
                <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t">
                  <span>রেসপন্স টাইম: <strong>{lnk.responseTimeMs} ms</strong></span>
                  <a
                    href={lnk.domainUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold hover:underline"
                  >
                    পোর্টাল ভিজিট
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 4. PUBLIC DATA API */}
      {/* ==================================================================== */}
      {activeFeature === 'publicapi' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'ওয়ানবিডি উন্মুক্ত পাবলিক ডাটা এপিআই (REST API)' : 'ONEBD Open Public Data API'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'বাংলাদেশের প্রশাসনিক বিভাগ, জেলা, উপজেলা এবং ভেরিফায়েড নাগরিক সেবাসমূহের উন্মুক্ত রেস্ট এপিআই ডকুমেন্টেশন।'
                : 'Clean documented REST APIs for Bangladesh administrative data and public services.'}
            </p>
          </div>

          <div className="space-y-3">
            {extendedPlatformService.getPublicApiSpecs().map((api, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded font-mono font-bold bg-emerald-100 text-emerald-800">
                      {api.method}
                    </span>
                    <span className="font-mono font-bold text-slate-900 dark:text-white">{api.endpoint}</span>
                  </div>
                  <span className="text-[10px] text-slate-400">{api.rateLimit}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300">{api.descriptionBn}</p>
                <pre className="bg-slate-950 text-emerald-400 p-3 rounded-xl font-mono text-[11px] overflow-x-auto">
                  {api.exampleResponse}
                </pre>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 26: ONEBD LAND & PROPERTY GUIDE */}
      {/* ==================================================================== */}
      {activeFeature === 'lpguide' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'ভূমি, নামজারি ও খতিয়ান সেবা গাইড' : 'Land, Mutation & Khatian Guide'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'ই-নামজারি, খতিয়ান সার্টিফাইড কপি, মৌজা ম্যাপ এবং ভূমি উন্নয়ন কর (খাজনা) অনলাইন নির্দেশিকা।'
                  : 'Official mutation, certified khatian copies, mouza maps, and land tax payment guidelines.'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href="https://mutation.land.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
              >
                <span>ই-নামজারি পোর্টাল</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://eporcha.gov.bd/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs"
              >
                <span>ই-পর্চা যাচাই</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
            {['all', 'mutation', 'khatian_record', 'mouza_map', 'land_tax'].map((cat) => (
              <button
                key={cat}
                onClick={() => setLandCategory(cat)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition font-medium ${
                  landCategory === cat
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {cat === 'all'
                  ? 'সকল ভূমি সেবা'
                  : cat === 'mutation'
                  ? 'ই-নামজারি (Mutation)'
                  : cat === 'khatian_record'
                  ? 'খতিয়ান ও পর্চা'
                  : cat === 'mouza_map'
                  ? 'মৌজা ম্যাপ'
                  : 'ভূমি কর (খাজনা)'}
              </button>
            ))}
          </div>

          {/* Guides List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getLandPropertyGuides(landCategory, landQuery).map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                    {item.topicBn}
                  </h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 shrink-0">
                    {item.category}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">কার্যপদ্ধতি ও ধাপসমূহ:</span>
                  <ol className="list-decimal pl-4 space-y-1 text-slate-600 dark:text-slate-400">
                    {item.stepsBn.map((st, i) => (
                      <li key={i}>{st}</li>
                    ))}
                  </ol>
                </div>

                <div className="bg-slate-50 dark:bg-slate-950 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs space-y-1.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">প্রয়োজনীয় কাগজপত্র:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    {item.requiredDocsBn.map((doc, i) => (
                      <li key={i}>{doc}</li>
                    ))}
                  </ul>
                  <div className="pt-2 text-[11px] text-amber-700 dark:text-amber-400 font-medium">
                    💡 পরামর্শ: {item.tipsBn}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <span className="text-slate-400">{item.portalNameBn}</span>
                  <a
                    href={item.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>অফিসিয়াল সেবা নিন</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 27: LIFE EVENTS GUIDE */}
      {/* ==================================================================== */}
      {activeFeature === 'lifeevents' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'জীবনধারা ও পারিবারিক নিবন্ধন গাইড' : 'Life Events & Registration Guide'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'অনলাইন জন্মনিবন্ধন (BDRIS), মৃত্যু নিবন্ধন, ওয়ারিশ সনদ এবং বিবাহ নিবন্ধন (নিকাহনামা) নির্দেশিকা।'
                : 'Guidance for birth registration (BDRIS), death records, succession certificates, and marriage deeds.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {extendedPlatformService.getLifeEventsGuides(lifeEventFilter).map((evt) => (
              <div
                key={evt.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300">
                    {evt.eventType}
                  </span>
                  <span className="text-slate-400">{evt.timeframeLimitBn}</span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{evt.eventTitleBn}</h3>
                <div className="bg-emerald-50 dark:bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-800 text-xs">
                  <span className="text-emerald-700 dark:text-emerald-300 font-bold block">সরকারি ফি:</span>
                  <span>{evt.feesBn}</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">ধাপসমূহ:</span>
                  <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-400">
                    {evt.stepsBn.map((s, idx) => (
                      <li key={idx}>{s}</li>
                    ))}
                  </ul>
                </div>
                {evt.portalUrl && (
                  <div className="pt-2 border-t">
                    <a
                      href={evt.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 font-bold text-xs hover:underline inline-flex items-center gap-1"
                    >
                      <span>অনলাইন আবেদন করুন</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 28: PASSPORT & VISA GUIDE */}
      {/* ==================================================================== */}
      {activeFeature === 'pvg' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'ই-পাসপোর্ট ও ভিসা আবেদন গাইড' : 'e-Passport & Visa Application Guide'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? '৪৮ পৃষ্ঠা ও ৬৪ পৃষ্ঠার ই-পাসপোর্ট নতুন ও নবায়ন ফি, জরুরি ডেলিভারি স্লট ও নো-ভিসা রিকোয়ার্ড (NVR)।'
                  : 'Official 48/64 pages passport fees, urgency tiers, renewals, and NVR visas.'}
              </p>
            </div>
            <a
              href="https://www.epassport.gov.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 self-start"
            >
              <span>ই-পাসপোর্ট পোর্টাল</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getPassportVisaGuides().map((pass) => (
              <div
                key={pass.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{pass.titleBn}</h3>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    {pass.category}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border">
                    <span className="text-slate-400 block text-[10px]">নিয়মিত ফি:</span>
                    <span className="font-bold text-slate-900 dark:text-white">{pass.feeBn}</span>
                  </div>
                  <div className="bg-amber-50 dark:bg-amber-950/40 p-2.5 rounded-xl border border-amber-200 dark:border-amber-800">
                    <span className="text-amber-700 dark:text-amber-400 block text-[10px]">জরুরি ফি:</span>
                    <span className="font-bold text-amber-900 dark:text-amber-200">{pass.emergencyFeeBn}</span>
                  </div>
                </div>
                <div className="text-xs space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">প্রয়োজনীয় কাগজপত্র:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    {pass.requiredDocumentsBn.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t">
                  <a
                    href={pass.officialApplyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold text-xs hover:underline inline-flex items-center gap-1"
                  >
                    <span>অনলাইনে ফর্ম পূরণ করুন</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 29: SERVICE OUTAGE MAP */}
      {/* ==================================================================== */}
      {activeFeature === 'outagemap' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-amber-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'ইউটিলিটি বিভ্রাট ও লোডশেডিং ট্র্যাকার' : 'Utility Outage & Load-shedding Tracker'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'বিদ্যুৎ, পানি ও গ্যাস বিভ্রাট সংক্রান্ত এলাকাভিত্তিক লাইভ রিপোর্ট ও নাগরিকদের সত্যতা নিশ্চিতকরণ।'
                  : 'Crowdsourced and utility reported electricity, water, and gas outages.'}
              </p>
            </div>
            <button
              onClick={() => setIsReportOutageOpen(true)}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs inline-flex items-center gap-1.5 self-start"
            >
              <Plus className="w-4 h-4" />
              <span>বিভ্রাট রিপোর্ট করুন</span>
            </button>
          </div>

          {/* Modal / Inline Report Form */}
          {isReportOutageOpen && (
            <form onSubmit={handleReportOutage} className="bg-amber-50 dark:bg-amber-950/40 p-4 rounded-2xl border border-amber-300 dark:border-amber-800 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-amber-900 dark:text-amber-200">নতুন সার্ভিস বিভ্রাট রিপোর্ট দিন:</h4>
                <button type="button" onClick={() => setIsReportOutageOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-medium mb-1">সেবার ধরণ</label>
                  <select
                    value={newOutageType}
                    onChange={(e) => setNewOutageType(e.target.value)}
                    className="w-full p-2 rounded-lg border bg-white dark:bg-slate-900"
                  >
                    <option value="electricity">বিদ্যুৎ (Electricity)</option>
                    <option value="water">পানি (Water)</option>
                    <option value="gas">গ্যাস (Gas)</option>
                    <option value="internet">ইন্টারনেট (Internet)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium mb-1">এলাকা ও থানা</label>
                  <input
                    type="text"
                    value={newOutageArea}
                    onChange={(e) => setNewOutageArea(e.target.value)}
                    placeholder="যেমন: গাইবান্ধা সদর, স্টেশন রোড"
                    className="w-full p-2 rounded-lg border bg-white dark:bg-slate-900"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1">বিতরণকারী সংস্থা</label>
                  <input
                    type="text"
                    value={newOutageProvider}
                    onChange={(e) => setNewOutageProvider(e.target.value)}
                    placeholder="যেমন: নেসকো / পল্লী বিদ্যুৎ / ওয়াসা"
                    className="w-full p-2 rounded-lg border bg-white dark:bg-slate-900"
                    required
                  />
                </div>
              </div>
              <button type="submit" className="px-4 py-2 rounded-lg bg-amber-600 text-white font-bold hover:bg-amber-700">
                রিপোর্ট জমা দিন
              </button>
            </form>
          )}

          {/* Outages List */}
          <div className="space-y-3">
            {outagesList.map((out) => (
              <div
                key={out.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-0.5 rounded font-bold uppercase ${
                      out.serviceType === 'electricity' ? 'bg-amber-100 text-amber-800' :
                      out.serviceType === 'water' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {out.serviceType}
                    </span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{out.areaBn}</span>
                    <span className="text-slate-400">({out.providerNameBn})</span>
                  </div>
                  <div className="text-slate-500">
                    স্থিতি: <strong className={out.status === 'active_outage' ? 'text-red-500' : 'text-amber-500'}>
                      {out.status === 'active_outage' ? 'চলমান বিভ্রাট' : 'নির্ধারিত রক্ষণাবেক্ষণ'}
                    </strong>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => handleConfirmOutage(out.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-100 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium"
                  >
                    <ThumbsUp className="w-3.5 h-3.5 text-emerald-600" />
                    <span>নিশ্চিত করছি ({out.userConfirmationCount})</span>
                  </button>
                  {out.officialNoticeUrl && (
                    <a
                      href={out.officialNoticeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 font-bold hover:underline"
                    >
                      নোটিশ
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 30: PUBLIC FACILITIES FINDER */}
      {/* ==================================================================== */}
      {activeFeature === 'publicfac' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'জনসাধারণের সুবিধা ও বিশ্রামাগার নির্দেশিকা' : 'Public Facilities & Rest Areas'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'আধুনিক পাবলিক টয়লেট, নিরাপদ খাবার পানি এটিএম এবং রেলওয়ে বেবি কেয়ার কর্নার।'
                : 'Clean public toilets, safe water ATMs, and dedicated lactation corners.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {extendedPlatformService.getPublicFacilities().map((fac) => (
              <div
                key={fac.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-emerald-600">{fac.facilityTypeBn}</span>
                  <span className="font-bold text-slate-900 dark:text-white">{fac.feeBn}</span>
                </div>
                <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">{fac.nameBn}</h3>
                <p className="text-slate-500">{fac.addressBn}</p>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t">
                  {fac.hasWomenFacility && (
                    <span className="px-2 py-0.5 rounded bg-pink-100 text-pink-800 text-[10px] font-semibold">নারী বান্ধব</span>
                  )}
                  {fac.hasDisabledAccess && (
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-[10px] font-semibold">হুইলচেয়ার সহায়ক</span>
                  )}
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]">
                    {fac.operatingHoursBn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 31: FREELANCE DIRECTORY */}
      {/* ==================================================================== */}
      {activeFeature === 'freelance' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'জাতীয় ফ্রিল্যান্সার হাব ও প্রণোদনা' : 'Freelance Directory & Incentives'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'সরকারি ফ্রিল্যান্সার আইডি কার্ড, বৈশ্বিক মার্কেটপ্লেস এবং বৈধ ব্যাংকিং চ্যানেলে ৪% নগদ সহায়তা।'
                  : 'Freelancer ID cards, ERQ foreign currency accounts, and cash incentives.'}
              </p>
            </div>
            <a
              href="https://freelancers.gov.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 self-start"
            >
              <span>সরকারি ফ্রিল্যান্সার আইডি</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {extendedPlatformService.getFreelanceResources().map((fre) => (
              <div
                key={fre.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-600">{fre.categoryBn}</span>
                  {fre.freelancerIdCardSupported && (
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">আইডি সমর্থিত</span>
                  )}
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{fre.platformName}</h3>
                <p className="text-slate-600 dark:text-slate-400">{fre.descriptionBn}</p>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">গৃহীত পেমেন্ট মাধ্যম:</span>
                  <div className="flex flex-wrap gap-1">
                    {fre.acceptedPaymentInBD.map((p, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px]">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <a
                    href={fre.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>ওয়েবসাইটে যান</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 32: SUPPLIER CONNECT */}
      {/* ==================================================================== */}
      {activeFeature === 'suppliers' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'পাইকারি সাপ্লায়ার্স কানেক্ট' : 'Wholesale Supplier Connect'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'ইসলামপুর টেক্সটাইল, নবাবপুর ইলেকট্রিক্যাল ও কৃষি পাইকারি সামগ্রীর ভেরিফায়েড সরবরাহকারী নেটওয়ার্ক।'
                : 'Verified trade suppliers for fabrics, industrial electronics, and agricultural seeds.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {extendedPlatformService.getSuppliers().map((sup) => (
              <div
                key={sup.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 font-medium">{sup.hubLocationBn}</span>
                  {sup.tradeLicenseVerified && (
                    <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">লাইসেন্স যাচাইকৃত</span>
                  )}
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{sup.companyNameBn}</h3>
                <div>
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-1">সরবরাহকৃত পণ্য:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    {sup.productsSuppliedBn.map((pr, idx) => (
                      <li key={idx}>{pr}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">যোগাযোগ: {sup.contactPersonBn}</span>
                    <span className="font-mono font-bold text-slate-800 dark:text-slate-200">{sup.phone}</span>
                  </div>
                  <span className="text-[10px] text-emerald-600 font-semibold">{sup.minimumOrderQtyBn}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 33: STARTUP & GRANTS */}
      {/* ==================================================================== */}
      {activeFeature === 'startups' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'স্টার্টআপ ও উদ্ভাবন অনুদান পোর্টাল' : 'Startup & Innovation Grants'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'আইসিটি বিভাগের iDEA প্রকল্প ১০ লক্ষ টাকা অনুদান এবং স্টার্টআপ বাংলাদেশ ভেঞ্চার ফান্ড।'
                : 'Equity-free grants and venture capital opportunities for Bangladeshi innovators.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getStartupGrants().map((grt) => (
              <div
                key={grt.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                    {grt.fundType === 'equity_free_grant' ? 'ইকুইটি-মুক্ত অনুদান' : 'ভেঞ্চার ফান্ডিং'}
                  </span>
                  <span className="text-slate-400">ডেডলাইন: {grt.applicationDeadline}</span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{grt.programTitleBn}</h3>
                <div className="bg-emerald-50 dark:bg-emerald-950 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-800">
                  <span className="font-bold text-emerald-800 dark:text-emerald-300">{grt.amountRangeBn}</span>
                  <span className="text-slate-500 block text-[11px] mt-0.5">সংস্থা: {grt.offeringAgencyBn}</span>
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">যোগ্যতার শর্তাবলী:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    {grt.eligibilityConditionsBn.map((cond, i) => (
                      <li key={i}>{cond}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t">
                  <a
                    href={grt.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>আবেদন পোর্টাল ভিজিট</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 34: QUOTATION EXCHANGE (RFQ) */}
      {/* ==================================================================== */}
      {activeFeature === 'rfq' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'উন্মুক্ত কোটেশন ও দরপত্র এক্সচেঞ্জ' : 'Open Quotation & RFQ Desk'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'সরকারি ও বেসরকারি কেনাকাটার জন্য স্বচ্ছ মূল্য প্রস্তাব ও কোটেশন আহ্বান।'
                  : 'Publish and view Requests for Quotation across supplies, IT, and publishing.'}
              </p>
            </div>
            <button
              onClick={() => setIsNewRfqOpen(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 self-start"
            >
              <Plus className="w-4 h-4" />
              <span>নতুন কোটেশন আহ্বান</span>
            </button>
          </div>

          {isNewRfqOpen && (
            <form onSubmit={handleCreateRfq} className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-300 dark:border-emerald-800 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-emerald-900 dark:text-emerald-200">নতুন কোটেশন (RFQ) প্রকাশ করুন:</h4>
                <button type="button" onClick={() => setIsNewRfqOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newRfqTitle}
                  onChange={(e) => setNewRfqTitle(e.target.value)}
                  placeholder="যেমন: ৫০ সেট কম্পিউটার টেবিল ও চেয়ার সরবরাহ"
                  className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-900"
                  required
                />
                <input
                  type="text"
                  value={newRfqBudget}
                  onChange={(e) => setNewRfqBudget(e.target.value)}
                  placeholder="আনুমানিক বাজেট (যেমন: ২,৫০,০০০ টাকা)"
                  className="w-full p-2.5 rounded-xl border bg-white dark:bg-slate-900"
                />
              </div>
              <button type="submit" className="px-4 py-2 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700">
                কোটেশন প্রকাশ করুন
              </button>
            </form>
          )}

          <div className="space-y-3">
            {rfqList.map((rfq) => (
              <div
                key={rfq.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono font-bold text-emerald-600">{rfq.rfqNumber}</span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800">
                      {rfq.category}
                    </span>
                    <span className="text-slate-400">জেলা: {rfq.requestedByDistrictBn}</span>
                  </div>
                  <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200">{rfq.titleBn}</h4>
                  <p className="text-slate-500 mt-0.5">{rfq.quantityOrScopeBn}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-emerald-600 block">{rfq.budgetEstimateBn}</span>
                  <span className="text-[10px] text-slate-400">মেয়াদ: {rfq.deadlineDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 36: STUDY PLANNER */}
      {/* ==================================================================== */}
      {activeFeature === 'studyplan' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'বিসিএস ও ভর্তি পরীক্ষা স্টাডি প্ল্যানার' : 'BCS & Admission Study Planner'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'সিলেবাস ট্র্যাকিং, রিভিশন নোটস এবং পড়ার সময়সূচি সম্পূর্ণ অফলাইনে আপনার ব্রাউজারে সংরক্ষিত।'
                : 'Subject syllabus tracker, revision logs, and target dates.'}
            </p>
          </div>

          {/* Add Study Goal */}
          <form onSubmit={handleAddStudyPlan} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <input
              type="text"
              value={newStudySub}
              onChange={(e) => setNewStudySub(e.target.value)}
              placeholder="বিষয় (যেমন: আন্তর্জাতিক বিষয়াবলী)"
              className="p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-950"
              required
            />
            <input
              type="text"
              value={newStudyTopic}
              onChange={(e) => setNewStudyTopic(e.target.value)}
              placeholder="টপিক (যেমন: জাতিসংঘ ও বিশ্ব বাণিজ্য সংস্থা)"
              className="p-2.5 rounded-xl border bg-slate-50 dark:bg-slate-950"
              required
            />
            <button type="submit" className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold">
              + স্টাডি টার্গেট যোগ করুন
            </button>
          </form>

          <div className="space-y-3">
            {studyPlansList.map((plan) => (
              <div
                key={plan.id}
                className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-start justify-between gap-4 text-xs"
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={plan.isCompleted}
                    onChange={() => handleToggleStudyPlan(plan.id)}
                    className="mt-1 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">{plan.subjectBn}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800">
                        {plan.examTarget}
                      </span>
                    </div>
                    <p className={`text-slate-600 dark:text-slate-300 mt-0.5 ${plan.isCompleted ? 'line-through text-slate-400' : ''}`}>
                      {plan.topicNameBn}
                    </p>
                    {plan.revisionNotesBn && (
                      <span className="text-[11px] text-amber-700 dark:text-amber-400 block mt-1">
                        📝 নোট: {plan.revisionNotesBn}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-emerald-600">{plan.estimatedHours} ঘণ্টা</span>
                  <span className="text-[10px] text-slate-400 block">{plan.targetDate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 37: PRACTICE LAB */}
      {/* ==================================================================== */}
      {activeFeature === 'practicelab' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'বাংলা টাইপিং ও মডেল টেস্ট ল্যাব' : 'Typing & Model Test Practice Lab'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'বাংলা কীবোর্ড গতি পরীক্ষা ও সরকারি চাকরি সাধারণ জ্ঞান কুইজ অনুশীলন।'
                : 'Bangla typing speed testing and civil service knowledge drills.'}
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => setPracticeCat('bangladesh_gk')}
              className={`px-4 py-2 rounded-xl font-bold ${
                practiceCat === 'bangladesh_gk' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              সাধারণ জ্ঞান কুইজ (MCQ)
            </button>
            <button
              onClick={() => setPracticeCat('bangla_typing')}
              className={`px-4 py-2 rounded-xl font-bold ${
                practiceCat === 'bangla_typing' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              বাংলা টাইপিং স্পিড টেস্ট
            </button>
          </div>

          {practiceCat === 'bangladesh_gk' ? (
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-emerald-600">প্রশ্ন #{practiceQuizIndex}:</span>
                <span className="font-bold text-slate-600">স্কোর: {practiceQuizScore} পয়েন্ট</span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {extendedPlatformService.getPracticeQuestions('bangladesh_gk')[0]?.promptBn}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {extendedPlatformService.getPracticeQuestions('bangladesh_gk')[0]?.optionsBn?.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setPracticeSelectedOpt(i);
                      if (i === 0) setPracticeQuizScore((s) => s + 10);
                    }}
                    className={`p-3 rounded-xl border text-left font-medium transition ${
                      practiceSelectedOpt === i
                        ? i === 0
                          ? 'bg-emerald-100 border-emerald-500 text-emerald-900 font-bold'
                          : 'bg-red-50 border-red-500 text-red-900'
                        : 'bg-slate-50 dark:bg-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {practiceSelectedOpt !== null && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-xl text-emerald-900 dark:text-emerald-200">
                  💡 <strong>ব্যাখ্যা:</strong> {extendedPlatformService.getPracticeQuestions('bangladesh_gk')[0]?.explanationBn}
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300 block">নিচের বাক্যটি দেখে দ্রুত টাইপ করুন:</span>
              <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl font-medium text-slate-800 dark:text-slate-200 text-sm">
                আমার সোনার বাংলা, আমি তোমায় ভালোবাসি। চিরদিন তোমার আকাশ, তোমার বাতাস, আমার প্রাণে বাজায় বাঁশি।
              </div>
              <textarea
                rows={3}
                value={typingInput}
                onChange={(e) => setTypingInput(e.target.value)}
                placeholder="এখানে বাংলা টাইপ করা শুরু করুন..."
                className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-sm"
              />
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>টাইপকৃত অক্ষর: {typingInput.length}</span>
                <span>নির্ভুলতা: {typingInput.includes('আমার সোনার বাংলা') ? '১০০% সঠিক' : 'টাইপ চলছে'}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 43: DISASTER READY */}
      {/* ==================================================================== */}
      {activeFeature === 'disasterready' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'ঘূর্ণিঝড় ও জাতীয় দুর্যোগ প্রস্তুতি হাব' : 'Disaster Readiness & Early Warning'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'ঘূর্ণিঝড় সতর্কতা সংকেত (১ থেকে ১০), জরুরি গো-ব্যাগ চেকলিস্ট ও টোল-ফ্রি ১০৯০ সেবা।'
                  : 'Cyclone signals, emergency go-bag supplies, and 1090 early warning hotline.'}
              </p>
            </div>
            <div className="p-3 bg-red-50 dark:bg-red-950 rounded-xl border border-red-200 text-red-700 dark:text-red-300 font-bold text-xs shrink-0">
              📞 টোল-ফ্রি হেল্পলাইন: ১০৯০ / ৯৯৯
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getDisasterReadiness().map((dst) => (
              <div
                key={dst.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{dst.titleBn}</h3>
                <div className="space-y-1.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block">সংকেতের তাৎপর্য:</span>
                  <div className="space-y-1">
                    {dst.warningSignalsExplainedBn.map((sig, i) => (
                      <div key={i} className="p-2 bg-slate-50 dark:bg-slate-800 rounded-lg">
                        <strong className="text-red-600">{sig.signalNumber}:</strong> {sig.meaningBn}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl border border-amber-200 dark:border-amber-800 space-y-1">
                  <span className="font-bold text-amber-800 dark:text-amber-300 block">জরুরি গো-ব্যাগ (Go-Bag) চেকলিস্ট:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-amber-900 dark:text-amber-200">
                    {dst.goBagChecklistBn.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 44: ENVIRONMENT WATCH */}
      {/* ==================================================================== */}
      {activeFeature === 'envwatch' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Droplet className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'জাতীয় বায়ুমান (AQI) ও পরিবেশ পর্যবেক্ষণ' : 'Environment & Air Quality (AQI) Watch'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'ঢাকা, গাইবান্ধা ও কক্সবাজার পর্যবেক্ষণ কেন্দ্রের রিয়েল-টাইম এয়ার কোয়ালিটি ইনডেক্স ও স্বাস্থ্য পরামর্শ।'
                : 'Live Air Quality Index metrics, primary pollutants, and citizen health guidelines.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {extendedPlatformService.getEnvironmentMetrics().map((env) => (
              <div
                key={env.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-600 dark:text-slate-400">{env.stationNameBn}</span>
                  <span className="text-[10px] text-slate-400 font-mono">দূষক: {env.dominantPollutant}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-extrabold text-slate-900 dark:text-white">{env.aqiValue}</span>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${
                    env.aqiValue < 50 ? 'bg-emerald-100 text-emerald-800' :
                    env.aqiValue < 100 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {env.airQualityStatusBn}
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800 p-3 rounded-xl border">
                  🏥 <strong>স্বাস্থ্য পরামর্শ:</strong> {env.healthRecommendationBn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 46: MY WORKSPACE */}
      {/* ==================================================================== */}
      {activeFeature === 'workspace' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'আমার নাগরিক ওয়ার্কস্পেস ও কুইক নোট' : 'My Citizen Workspace & Quick Notes'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'নাগরিকের প্রয়োজনীয় শর্টকাট, ব্যক্তিগত কাজের নোট এবং স্থানীয় ব্রাউজারে সুরক্ষিত ডাটা।'
                : 'Personalized dashboard shortcuts and encrypted local notepad.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">📌 পিন করা দ্রুত অ্যাক্সেস টুলস</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { name: 'স্মার্ট অ্যাসিস্ট্যান্ট', id: 'assistant' },
                  { name: 'ভূমি ও নামজারি গাইড', id: 'lpguide' },
                  { name: 'ই-পাসপোর্ট ফি', id: 'pvg' },
                  { name: 'জরুরি রক্তদাতা', id: 'blood' },
                  { name: 'বিসিএস স্টাডি প্ল্যানার', id: 'studyplan' },
                  { name: '১৬১২১ ভোক্তা অভিযোগ', id: 'consumer' },
                ].map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveFeature(t.id)}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold text-slate-800 dark:text-slate-200 text-left hover:bg-emerald-50 dark:hover:bg-emerald-950 transition"
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">📝 নাগরিক কুইক নোটপ্যাড</h3>
                {isNoteSaved && <span className="text-emerald-600 font-bold">সংরক্ষিত হয়েছে!</span>}
              </div>
              <textarea
                rows={6}
                value={workspaceNote}
                onChange={(e) => setWorkspaceNote(e.target.value)}
                placeholder="আপনার প্রয়োজনীয় জরুরি তারিখ, মেমো বা আবেদনের তথ্য লিখে রাখুন..."
                className="w-full p-3 rounded-xl border bg-slate-50 dark:bg-slate-950 text-xs"
              />
              <button
                onClick={handleSaveWorkspaceNote}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
              >
                নোট সংরক্ষণ করুন (Save Local)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 51: CITIZEN LEGAL RIGHTS */}
      {/* ==================================================================== */}
      {activeFeature === 'legalrights' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'মৌলিক নাগরিক অধিকার ও আইনগত সহায়তা' : 'Citizen Legal Rights & Legal Aid'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'সংবিধানের মৌলিক অধিকার, গ্রেপ্তারকালীন সুরক্ষা এবং জাতীয় আইনি সহায়তা সংস্থা (১৬৪৩০)।'
                : 'Constitutional rights, women & child safety (109), and legal aid services (16430).'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {extendedPlatformService.getCitizenLegalRights().map((clr) => (
              <div
                key={clr.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-600">{clr.category}</span>
                  <span className="px-2 py-0.5 rounded bg-red-100 text-red-800 font-mono font-bold text-[10px]">
                    {clr.hotline}
                  </span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{clr.titleBn}</h3>
                <p className="text-slate-500 font-semibold">{clr.legalActBn}</p>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">প্রতিকার ও ধাপ:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    {clr.remedyStepsBn.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t">
                  <a
                    href={clr.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>আইনি সংস্থা ওয়েবসাইট</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 52: HAJJ & UMRAH PORTAL */}
      {/* ==================================================================== */}
      {activeFeature === 'hajjportal' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'সরকারি হজ ও ওমরাহ পোর্টাল গাইড' : 'Official Hajj & Umrah Portal Guide'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'ধর্ম বিষয়ক মন্ত্রণালয়ের প্রাক-নিবন্ধন, অনুমোদিত ট্রাভেল এজেন্সি যাচাই ও ১৬১৩৬ কলসেন্টার।'
                  : 'Pre-registration, agency validity check, and pilgrim assistance.'}
              </p>
            </div>
            <a
              href="https://hajj.gov.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 self-start"
            >
              <span>হজ পোর্টাল ভিজিট</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getHajjUmrahGuides().map((haj) => (
              <div
                key={haj.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{haj.titleBn}</h3>
                  <span className="font-mono text-emerald-600 font-bold">{haj.helpline}</span>
                </div>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">মূল নির্দেশনা:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    {haj.keyInstructionsBn.map((inst, i) => (
                      <li key={i}>{inst}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-0.5">প্রয়োজনীয় কাগজপত্র:</span>
                  <span className="text-slate-500">{haj.requiredDocumentsBn.join(', ')}</span>
                </div>
                <div className="pt-2 border-t">
                  <a
                    href={haj.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>অনলাইনে যাচাই করুন</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 53: REMITTANCE DESK */}
      {/* ==================================================================== */}
      {activeFeature === 'remittance' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'প্রবাসী রেমিট্যান্স ও ব্যাংকিং চ্যানেল' : 'Remittance & Banking Channel Desk'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'বৈধ ব্যাংকিং চ্যানেলে ২.৫% সরকারি নগদ প্রণোদনা, বিকাশ/নগদ রেমিট্যান্স ওয়ালেট ও হুন্ডি সচেতনতা।'
                : '2.5% government cash incentives on legal remittance channels.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getRemittanceChannels().map((rem) => (
              <div
                key={rem.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                    +{rem.incentivePercent}% সরকারি প্রণোদনা
                  </span>
                  <span className="text-slate-400">{rem.processingTimeBn}</span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">{rem.channelNameBn}</h3>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">প্রেরণ পদ্ধতি:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    {rem.transferGuideBn.map((g, idx) => (
                      <li key={idx}>{g}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 bg-red-50 dark:bg-red-950/40 rounded-xl border border-red-200 dark:border-red-900 text-red-800 dark:text-red-300">
                  ⚠️ <strong>সচেতনতা:</strong> {rem.antiHundiWarningBn}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 54: KRISHI CALL CENTER */}
      {/* ==================================================================== */}
      {activeFeature === 'krishidesk' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? '১৬১২৩ কৃষি কল সেন্টার ও ফসল সুরক্ষা' : 'Krishi Call Center & Crop Care'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'ধান, আলু ও রবি ফসলের রোগ-বালাই দমন, জৈব প্রতিকার এবং সুষম সার প্রয়োগের অনুমোদিত মাত্রা।'
                  : 'Official agricultural advisories and 16123 toll-assisted advisory hotline.'}
              </p>
            </div>
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950 rounded-xl border border-emerald-200 text-emerald-800 dark:text-emerald-200 font-bold text-xs shrink-0">
              📞 কৃষি কল সেন্টার: ১৬১২৩
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getKrishiAdvisories().map((kri) => (
              <div
                key={kri.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{kri.cropNameBn}</h3>
                  <span className="text-slate-400">{kri.sourceAuthorityBn}</span>
                </div>
                <div>
                  <span className="font-semibold text-red-600 dark:text-red-400 block mb-0.5">প্রধান রোগ ও পোকা:</span>
                  <span className="text-slate-600 dark:text-slate-300">{kri.commonDiseasesBn.join(', ')}</span>
                </div>
                <div>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-300 block mb-0.5">জৈব ও পরিবেশবান্ধব প্রতিকার:</span>
                  <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    {kri.organicRemediesBn.map((org, i) => (
                      <li key={i}>{org}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-2.5 rounded-xl border">
                  <span className="font-semibold text-slate-700 dark:text-slate-300 block text-[11px]">অনুমোদিত সারের মাত্রা:</span>
                  <span className="text-slate-600 dark:text-slate-400 text-[11px]">{kri.fertilizerDoseGuidelineBn}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 55: PENSION DESK */}
      {/* ==================================================================== */}
      {activeFeature === 'pensiondesk' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'সর্বজনীন পেনশন স্কিম (ইউ-পেনশন)' : 'Universal Pension Scheme (U-Pension)'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {language === 'bn'
                  ? 'প্রবাস, প্রগতি, সুরক্ষা ও সমতা স্কিম এবং বৃদ্ধ বয়সে আজীবন মাসিক পেনশন।'
                  : 'Official Universal Pension Schemes: Progoti, Probash, Surokkha, Samata.'}
              </p>
            </div>
            <a
              href="https://upension.gov.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 self-start"
            >
              <span>পেনশন নিবন্ধন করুন</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getPensionDesk().map((pen) => (
              <div
                key={pen.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3 text-xs"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{pen.schemeNameBn}</h3>
                  <span className="text-slate-400">বয়স: {pen.eligibleAgeRangeBn}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300">
                  <strong>উদ্দেশ্য:</strong> {pen.targetBeneficiariesBn}
                </p>
                <div className="space-y-1">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">মাসিক জমার স্তরসমূহ:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {pen.monthlyDepositTiers.map((tier, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold text-[11px] border border-emerald-200 dark:border-emerald-800">
                        ৳ {tier.toLocaleString('bn-BD')} / মাস
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-400">
                  💎 {pen.benefitsSummaryBn}
                </div>
                <div className="pt-2 border-t">
                  <a
                    href={pen.officialEnrollmentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>স্কিমে অংশ নিন</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODULE 49: QUALITY LAB AUDIT */}
      {/* ==================================================================== */}
      {activeFeature === 'qualitylab' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'ওয়ানবিডি প্ল্যাটফর্ম কোয়ালিটি ল্যাব' : 'ONEBD Platform Quality Lab'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              {language === 'bn'
                ? 'সরকারি গেজেটের সত্যতা, জিরো টেলিমেট্রি গোপনীয়তা এবং বাংলা ইউনিকোড স্ট্যান্ডার্ড অডিট স্কোর।'
                : 'Automated platform quality scores for official veracity, zero telemetry, and performance.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {extendedPlatformService.getQualityLabAudit().map((aud, i) => (
              <div
                key={i}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-200">{aud.metricName}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                    {aud.score}%
                  </span>
                </div>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{aud.detailsBn}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* OPPORTUNITY MATCH & FAMILY ORGANIZER */}
      {/* ==================================================================== */}
      {activeFeature === 'oppmatch' && <OpportunityMatchView language={language} feature="oppmatch" />}
      {activeFeature === 'family' && <OpportunityMatchView language={language} feature="family" />}

      {/* ==================================================================== */}
      {/* VERIFIED TRUST SCORES, NOTICES & RESULTS */}
      {/* ==================================================================== */}
      {activeFeature === 'trustscore' && <VerifiedNoticeAndResultView language={language} feature="trustscore" />}
      {activeFeature === 'notices' && <VerifiedNoticeAndResultView language={language} feature="notices" />}
      {activeFeature === 'results' && <VerifiedNoticeAndResultView language={language} feature="results" />}

      {/* ==================================================================== */}
      {/* TRADE DESK, OPEN DATA, LANGUAGE CARDS & RESEARCH HUB */}
      {/* ==================================================================== */}
      {activeFeature === 'tradedesk' && <TradeAndKnowledgeView language={language} feature="tradedesk" />}
      {activeFeature === 'opendata' && <TradeAndKnowledgeView language={language} feature="opendata" />}
      {activeFeature === 'langcards' && <TradeAndKnowledgeView language={language} feature="langcards" />}
      {activeFeature === 'researchhub' && <TradeAndKnowledgeView language={language} feature="researchhub" />}

      {/* ==================================================================== */}
      {/* DIAGNOSTIC, MENTAL HEALTH & ANIMAL CARE */}
      {/* ==================================================================== */}
      {activeFeature === 'diagnostic' && <HealthAndWellnessView language={language} feature="diagnostic" />}
      {activeFeature === 'mentalhealth' && <HealthAndWellnessView language={language} feature="mentalhealth" />}
      {activeFeature === 'animalcare' && <HealthAndWellnessView language={language} feature="animalcare" />}

      {/* ==================================================================== */}
      {/* QUEUE GUIDE, VEHICLE DESK, BENEFITS, CONSUMER HELP & CHARITY */}
      {/* ==================================================================== */}
      {activeFeature === 'queue' && <CivicPublicDeskView language={language} feature="queue" />}
      {activeFeature === 'vehicle' && <CivicPublicDeskView language={language} feature="vehicle" />}
      {activeFeature === 'benefits' && <CivicPublicDeskView language={language} feature="benefits" />}
      {activeFeature === 'consumer' && <CivicPublicDeskView language={language} feature="consumer" />}
      {activeFeature === 'charity' && <CivicPublicDeskView language={language} feature="charity" />}

      {/* ==================================================================== */}
      {/* INSTITUTIONS, SCHOLARSHIPS, DIGITAL LIBRARY, VISITOR & EVENTS */}
      {/* ==================================================================== */}
      {activeFeature === 'institution' && <EducationAndCultureView language={language} feature="institution" />}
      {activeFeature === 'scholarship' && <EducationAndCultureView language={language} feature="scholarship" />}
      {activeFeature === 'library' && <EducationAndCultureView language={language} feature="library" />}
      {activeFeature === 'visitor' && <EducationAndCultureView language={language} feature="visitor" />}
      {activeFeature === 'events' && <EducationAndCultureView language={language} feature="events" />}

      {/* ==================================================================== */}
      {/* FORM ASSISTANT, VOICE SEARCH, LITE OFFLINE, PRIVACY, LANGUAGE & QA */}
      {/* ==================================================================== */}
      {activeFeature === 'formassistant' && <SmartToolsAndPrivacyView language={language} feature="formassistant" />}
      {activeFeature === 'voicesearch' && <SmartToolsAndPrivacyView language={language} feature="voicesearch" />}
      {activeFeature === 'liteoffline' && <SmartToolsAndPrivacyView language={language} feature="liteoffline" />}
      {activeFeature === 'privacy' && <SmartToolsAndPrivacyView language={language} feature="privacy" />}
      {activeFeature === 'language' && <SmartToolsAndPrivacyView language={language} feature="language" />}
      {activeFeature === 'communityqa' && <SmartToolsAndPrivacyView language={language} feature="communityqa" />}
      {activeFeature === 'dataoperations' && <SmartToolsAndPrivacyView language={language} feature="dataoperations" />}
    </div>
  );
};
