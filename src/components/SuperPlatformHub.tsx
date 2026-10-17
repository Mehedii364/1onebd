import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  FileCheck,
  FileText,
  Filter,
  GraduationCap,
  HardDrive,
  HeartPulse,
  HelpCircle,
  Info,
  LifeBuoy,
  Lock,
  MapPin,
  Maximize2,
  Navigation,
  Phone,
  PhoneCall,
  Plus,
  RefreshCw,
  Search,
  Send,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Sprout,
  Tag,
  ThumbsUp,
  Trash2,
  TrendingDown,
  TrendingUp,
  User,
  Users,
  Wheat,
  X,
  Zap,
} from 'lucide-react';
import { superPlatformService } from '../services/superPlatformService';
import { POLICE_STATION_CONTACTS, PoliceStationContact } from '../data/policeDirectoryData';
import {
  AccessibilityFacilityItem,
  ApplicationCategory,
  ApplicationTrackingItem,
  CitizenWalletDocument,
  CivicCategory,
  CivicReportItem,
  JobPosting,
  LegalAidCenter,
  LostAndFoundItem,
  PriceCompareItem,
  SkillsTrainingItem,
  SmartReminderItem,
  SmartRouteItem,
  SmeBusinessGuide,
  SupportTicketRecord,
  UtilityProviderItem,
  WalletDocumentType,
} from '../types/superPlatform';
import { Language } from '../types';

interface SuperPlatformHubProps {
  language: Language;
  initialModule?: string;
  initialCivicLocation?: {
    districtBn?: string;
    upazilaBn?: string;
    landmarkBn?: string;
  };
  onNavigateToPolice?: (query?: string) => void;
}

export const SuperPlatformHub: React.FC<SuperPlatformHubProps> = ({
  language,
  initialModule = 'wallet',
  initialCivicLocation,
  onNavigateToPolice,
}) => {
  // Active primary module
  const [activeModule, setActiveModule] = useState<string>(initialModule);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'personal' | 'civic' | 'economy' | 'infrastructure'>('all');

  useEffect(() => {
    if (initialModule) {
      setActiveModule(initialModule);
    }
  }, [initialModule]);

  // Search input
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputId = useId();

  // ------------------------------------------------------------------
  // 1. Citizen Wallet State
  // ------------------------------------------------------------------
  const [walletDocs, setWalletDocs] = useState<CitizenWalletDocument[]>(() =>
    superPlatformService.getWalletDocuments()
  );
  const [showDocNumbers, setShowDocNumbers] = useState<{ [id: string]: boolean }>({});
  const [isAddDocOpen, setIsAddDocOpen] = useState(false);
  const [newDocType, setNewDocType] = useState<WalletDocumentType>('nid_smart');
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocHolder, setNewDocHolder] = useState('');
  const [newDocNumber, setNewDocNumber] = useState('');
  const [newDocAuthority, setNewDocAuthority] = useState('');

  // ------------------------------------------------------------------
  // 2. Application Tracker State
  // ------------------------------------------------------------------
  const [applications, setApplications] = useState<ApplicationTrackingItem[]>(() =>
    superPlatformService.getApplications()
  );
  const [isAddAppOpen, setIsAddAppOpen] = useState(false);
  const [newAppCategory, setNewAppCategory] = useState<ApplicationCategory>('e_passport');
  const [newAppName, setNewAppName] = useState('');
  const [newAppTrackingNo, setNewAppTrackingNo] = useState('');
  const [newAppApplicant, setNewAppApplicant] = useState('');
  const [newAppPortal, setNewAppPortal] = useState('https://www.epassport.gov.bd/');

  // ------------------------------------------------------------------
  // 3. Civic Report State
  // ------------------------------------------------------------------
  const [civicReports, setCivicReports] = useState<CivicReportItem[]>(() =>
    superPlatformService.getCivicReports()
  );
  const [isAddReportOpen, setIsAddReportOpen] = useState(false);
  const [reportTitle, setReportTitle] = useState('');
  const [reportCategory, setReportCategory] = useState<CivicCategory>('damaged_road');
  const [reportDistrict, setReportDistrict] = useState('gaibandha');
  const [reportUpazila, setReportUpazila] = useState('গাইবান্ধা সদর');
  const [reportLocation, setReportLocation] = useState('');
  const [reportDesc, setReportDesc] = useState('');
  const [reportSeverity, setReportSeverity] = useState<'low' | 'medium' | 'high' | 'urgent'>('high');
  const [reportSubmittedSuccess, setReportSubmittedSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (initialCivicLocation) {
      if (initialCivicLocation.districtBn) setReportDistrict(initialCivicLocation.districtBn);
      if (initialCivicLocation.upazilaBn) setReportUpazila(initialCivicLocation.upazilaBn);
      if (initialCivicLocation.landmarkBn) setReportLocation(initialCivicLocation.landmarkBn);
      setIsAddReportOpen(true);
    }
  }, [initialCivicLocation]);

  const civicMatchedPolice = useMemo<PoliceStationContact | null>(() => {
    if (!reportUpazila && !reportDistrict) return null;
    const upz = reportUpazila.trim().toLowerCase();
    const dist = reportDistrict.trim().toLowerCase();

    let found = POLICE_STATION_CONTACTS.find((p) => {
      const pStationBn = p.stationBn.toLowerCase();
      return (upz && (pStationBn.includes(upz) || upz.includes(pStationBn)));
    });

    if (!found && dist) {
      found = POLICE_STATION_CONTACTS.find((p) => {
        return (
          p.districtBn.toLowerCase().includes(dist) ||
          dist.includes(p.districtBn.toLowerCase())
        );
      });
    }

    return found || null;
  }, [reportUpazila, reportDistrict]);

  // ------------------------------------------------------------------
  // 4. Smart Route State
  // ------------------------------------------------------------------
  const [routeFrom, setRouteFrom] = useState('all');
  const [routeTo, setRouteTo] = useState('all');
  const routes = useMemo(() => superPlatformService.getRoutes(routeFrom, routeTo), [routeFrom, routeTo]);

  // ------------------------------------------------------------------
  // 5. Smart Reminder State
  // ------------------------------------------------------------------
  const [reminders, setReminders] = useState<SmartReminderItem[]>(() =>
    superPlatformService.getReminders()
  );
  const [isAddReminderOpen, setIsAddReminderOpen] = useState(false);
  const [reminderTitle, setReminderTitle] = useState('');
  const [reminderDueDate, setReminderDueDate] = useState('');
  const [reminderDaysBefore, setReminderDaysBefore] = useState(7);

  // ------------------------------------------------------------------
  // 6. Price Compare State
  // ------------------------------------------------------------------
  const [priceCategory, setPriceCategory] = useState('all');
  const priceItems = useMemo(
    () => superPlatformService.getPriceCompareItems(priceCategory, searchQuery),
    [priceCategory, searchQuery]
  );

  // ------------------------------------------------------------------
  // 7. Skills & Training State
  // ------------------------------------------------------------------
  const [skillsCategory, setSkillsCategory] = useState('all');
  const [skillsFeeType, setSkillsFeeType] = useState('all');
  const skillsList = useMemo(
    () => superPlatformService.getSkillsTraining(skillsCategory, skillsFeeType, searchQuery),
    [skillsCategory, skillsFeeType, searchQuery]
  );

  // ------------------------------------------------------------------
  // 8. Legal Aid State
  // ------------------------------------------------------------------
  const [legalDistrict, setLegalDistrict] = useState('all');
  const legalList = useMemo(
    () => superPlatformService.getLegalAidCenters(legalDistrict, searchQuery),
    [legalDistrict, searchQuery]
  );

  // ------------------------------------------------------------------
  // 9. Utility Hub State
  // ------------------------------------------------------------------
  const [utilityType, setUtilityType] = useState<'all' | 'electricity' | 'water' | 'gas'>('all');
  const utilityList = useMemo(
    () => superPlatformService.getUtilityProviders(utilityType, searchQuery),
    [utilityType, searchQuery]
  );

  // ------------------------------------------------------------------
  // 10. Tender & Procurement State
  // ------------------------------------------------------------------
  const [tenderCategory, setTenderCategory] = useState('all');
  const tenderList = useMemo(
    () => superPlatformService.getTenders(tenderCategory, searchQuery),
    [tenderCategory, searchQuery]
  );

  // ------------------------------------------------------------------
  // 11. Accessibility Map State
  // ------------------------------------------------------------------
  const [accessFacilityType, setAccessFacilityType] = useState('all');
  const accessList = useMemo(
    () => superPlatformService.getAccessibilityFacilities(accessFacilityType, searchQuery),
    [accessFacilityType, searchQuery]
  );

  // ------------------------------------------------------------------
  // 12. SME Business Desk State
  // ------------------------------------------------------------------
  const [smeCategory, setSmeCategory] = useState('all');
  const smeList = useMemo(
    () => superPlatformService.getSmeGuides(smeCategory, searchQuery),
    [smeCategory, searchQuery]
  );
  const [smeCalcType, setSmeCalcType] = useState<'retail' | 'wholesale' | 'manufacturing' | 'it_consulting' | 'restaurant'>('retail');
  const [smeCalcLocation, setSmeCalcLocation] = useState<'city_corporation' | 'pourashava' | 'union_parishad'>('pourashava');
  const smeFeeEstimate = useMemo(
    () => superPlatformService.calculateTradeLicenseEstimate(smeCalcType, smeCalcLocation, 100000),
    [smeCalcType, smeCalcLocation]
  );

  // ------------------------------------------------------------------
  // 13. Lost & Found State
  // ------------------------------------------------------------------
  const [lnfType, setLnfType] = useState<'all' | 'lost' | 'found'>('all');
  const lnfList = useMemo(() => superPlatformService.getLostAndFoundItems(lnfType), [lnfType]);
  const [isAddLnfOpen, setIsAddLnfOpen] = useState(false);
  const [lnfReportType, setLnfReportType] = useState<'lost' | 'found'>('lost');
  const [lnfTitle, setLnfTitle] = useState('');
  const [lnfLocation, setLnfLocation] = useState('');
  const [lnfPhone, setLnfPhone] = useState('');
  const [lnfDesc, setLnfDesc] = useState('');

  // ------------------------------------------------------------------
  // 14. Document Tools State (Photo & Signature Resizer)
  // ------------------------------------------------------------------
  const [selectedToolPreset, setSelectedToolPreset] = useState('prs-001');
  const [uploadedImageSrc, setUploadedImageSrc] = useState<string | null>(null);
  const [processedCanvasUrl, setProcessedCanvasUrl] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const src = event.target?.result as string;
      setUploadedImageSrc(src);
      processImagePreset(src, selectedToolPreset);
    };
    reader.readAsDataURL(file);
  };

  const processImagePreset = (imageSrc: string, presetId: string) => {
    const preset = superPlatformService.getDocumentPresets().find((p) => p.id === presetId);
    if (!preset) return;
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current || document.createElement('canvas');
      canvas.width = preset.targetWidthPx;
      canvas.height = preset.targetHeightPx;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, preset.targetWidthPx, preset.targetHeightPx);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        setProcessedCanvasUrl(dataUrl);
      }
    };
    img.src = imageSrc;
  };

  // ------------------------------------------------------------------
  // 15. Data Intelligence & Document Format Validator State
  // ------------------------------------------------------------------
  const [valDocType, setValDocType] = useState('nid_smart');
  const [valDocNumber, setValDocNumber] = useState('');
  const validationResult = useMemo(
    () => superPlatformService.validateDocumentFormat(valDocType, valDocNumber),
    [valDocType, valDocNumber]
  );
  const intelligenceRules = useMemo(() => superPlatformService.getDataIntelligenceRules(), []);

  // ------------------------------------------------------------------
  // Support Ticket Form State
  // ------------------------------------------------------------------
  const [ticketName, setTicketName] = useState('');
  const [ticketEmail, setTicketEmail] = useState('');
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketCategory, setTicketCategory] = useState<SupportTicketRecord['category']>('general_inquiry');
  const [ticketPriority, setTicketPriority] = useState<SupportTicketRecord['priority']>('medium');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSuccess, setTicketSuccess] = useState<string | null>(null);

  // Module Definitions
  const MODULES = [
    {
      id: 'wallet',
      group: 'personal',
      nameBn: 'নাগরিক ওয়ালেট ও কার্ড',
      nameEn: 'Citizen Wallet',
      icon: CreditCard,
      badge: `${walletDocs.length} ডকুমেন্টস`,
    },
    {
      id: 'tracker',
      group: 'personal',
      nameBn: 'সরকারি আবেদন ট্র্যাকার',
      nameEn: 'Application Tracker',
      icon: Clock,
      badge: `${applications.length} সক্রিয়`,
    },
    {
      id: 'civic',
      group: 'civic',
      nameBn: 'নাগরিক অভিযোগ ও সমাধান',
      nameEn: 'Civic Reports',
      icon: ShieldAlert,
      badge: `${civicReports.length} রিপোর্ট`,
    },
    {
      id: 'route',
      group: 'infrastructure',
      nameBn: 'মাল্টিমোডাল রুট প্ল্যানার',
      nameEn: 'Smart Route',
      icon: Navigation,
      badge: 'মেট্রো ও ট্রেন সংযুক্ত',
    },
    {
      id: 'reminder',
      group: 'personal',
      nameBn: 'স্মার্ট ডেডলাইন রিমাইন্ডার',
      nameEn: 'Smart Reminders',
      icon: Calendar,
      badge: '.ICS ক্যালেন্ডার',
    },
    {
      id: 'price',
      group: 'economy',
      nameBn: 'দৈনিক বাজারদর নিরীক্ষা',
      nameEn: 'Price Compare',
      icon: TrendingUp,
      badge: 'TCB ও DAM যাচাইকৃত',
    },
    {
      id: 'skills',
      group: 'economy',
      nameBn: 'কারিগরি ও দক্ষতা প্রশিক্ষণ',
      nameEn: 'Skills & Training',
      icon: GraduationCap,
      badge: 'BTEB ও যুব উন্নয়ন',
    },
    {
      id: 'legal',
      group: 'civic',
      nameBn: 'বিনামূল্যে আইনি সহায়তা',
      nameEn: 'Legal Aid Directory',
      icon: ShieldCheck,
      badge: '১৬৪৩০ টোল ফ্রি',
    },
    {
      id: 'utility',
      group: 'infrastructure',
      nameBn: 'ইউটিলিটি ও বিল সেবা',
      nameEn: 'Utility Hub',
      icon: Zap,
      badge: 'বিদ্যুৎ/পানি/গ্যাস',
    },
    {
      id: 'tender',
      group: 'economy',
      nameBn: 'ই-জিপি ও সরকারি দরপত্র',
      nameEn: 'e-GP Tenders',
      icon: FileText,
      badge: 'দরপত্র নির্দেশিকা',
    },
    {
      id: 'accessibility',
      group: 'civic',
      nameBn: 'সুগম্যতা ও প্রতিবন্ধী ম্যাপ',
      nameEn: 'Accessibility Map',
      icon: Award,
      badge: 'হুইলচেয়ার ও ব্রেইল',
    },
    {
      id: 'sme',
      group: 'economy',
      nameBn: 'এসএমই ব্যবসা ও লাইসেন্স',
      nameEn: 'SME Business Desk',
      icon: Building,
      badge: 'ফি ক্যালকুলেটর',
    },
    {
      id: 'lostfound',
      group: 'civic',
      nameBn: 'হারানো ও প্রাপ্তি ডেস্ক',
      nameEn: 'Lost & Found',
      icon: HelpCircle,
      badge: 'জিডি (GD) গাইডসহ',
    },
    {
      id: 'doctools',
      group: 'personal',
      nameBn: 'ডকুমেন্ট ও ফটো রিসাইজার',
      nameEn: 'Document Tools',
      icon: Camera,
      badge: '৩০০×৩০০ সরকারি মাপ',
    },
    {
      id: 'dataintel',
      group: 'personal',
      nameBn: 'ডাটা ইন্টেলিজেন্স ও ভেরিফায়ার',
      nameEn: 'Data Intelligence',
      icon: FileCheck,
      badge: 'এনআইডি/জন্মনিবন্ধন চেক',
    },
    {
      id: 'support',
      group: 'civic',
      nameBn: 'নাগরিক সাপোর্ট ডেস্ক',
      nameEn: 'Citizen Support Desk',
      icon: LifeBuoy,
      badge: 'টিকেট ও সহায়তা',
    },
  ];

  const filteredModules = useMemo(() => {
    if (categoryFilter === 'all') return MODULES;
    return MODULES.filter((m) => m.group === categoryFilter);
  }, [categoryFilter, MODULES]);

  // Wallet Handlers
  const handleAddWalletDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle || !newDocNumber) return;
    const added = superPlatformService.addWalletDocument({
      docType: newDocType,
      titleBn: newDocTitle,
      titleEn: newDocTitle,
      holderNameBn: newDocHolder || 'নাগরিক',
      holderNameEn: newDocHolder || 'Citizen',
      documentNumber: newDocNumber,
      issuingAuthorityBn: newDocAuthority || 'বাংলাদেশ সরকার',
      issuingAuthorityEn: newDocAuthority || 'Government of Bangladesh',
    });
    setWalletDocs([added, ...walletDocs]);
    setIsAddDocOpen(false);
    setNewDocTitle('');
    setNewDocNumber('');
    setNewDocHolder('');
  };

  const handleDeleteWalletDoc = (id: string) => {
    if (confirm(language === 'bn' ? 'ডকুমেন্টটি মুছে ফেলতে চান?' : 'Delete this document?')) {
      superPlatformService.deleteWalletDocument(id);
      setWalletDocs(walletDocs.filter((d) => d.id !== id));
    }
  };

  const handleDownloadWalletBackup = () => {
    const backupJson = superPlatformService.exportWalletEncryptedBackup();
    const blob = new Blob([backupJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `onebd_citizen_wallet_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Application Tracker Handlers
  const handleAddApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAppName || !newAppTrackingNo) return;
    const added = superPlatformService.addApplication({
      trackingNumber: newAppTrackingNo,
      serviceCategory: newAppCategory,
      serviceNameBn: newAppName,
      serviceNameEn: newAppName,
      applicantName: newAppApplicant || 'আবেদনকারী',
      submissionDate: new Date().toISOString().split('T')[0],
      officialPortalUrl: newAppPortal,
      currentStatus: 'submitted',
      statusNotesBn: 'আবেদন সফলভাবে গ্রহণ করা হয়েছে এবং প্রাথমিক যাচাই প্রক্রিয়াধীন।',
      statusNotesEn: 'Application received and under preliminary review.',
      helpline: '16122',
      milestones: [
        { stageNameBn: 'আবেদন দাখিল সম্পন্ন', stageNameEn: 'Submitted', isCompleted: true },
        { stageNameBn: 'কাগজপত্র যাচাই', stageNameEn: 'Scrutiny', isCompleted: false },
        { stageNameBn: 'অনুমোদন প্রক্রিয়া', stageNameEn: 'Approval', isCompleted: false },
        { stageNameBn: 'ডেলিভারির জন্য প্রস্তুত', stageNameEn: 'Delivery Ready', isCompleted: false },
      ],
    });
    setApplications([added, ...applications]);
    setIsAddAppOpen(false);
    setNewAppName('');
    setNewAppTrackingNo('');
    setNewAppApplicant('');
  };

  // Civic Report Handlers
  const handleAddCivicReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle || !reportLocation || !reportDesc) return;
    const newRep = superPlatformService.submitCivicReport({
      titleBn: reportTitle,
      titleEn: reportTitle,
      category: reportCategory,
      categoryBn: reportCategory,
      categoryEn: reportCategory,
      divisionId: 'rangpur',
      districtId: reportDistrict,
      districtNameBn: 'গাইবান্ধা',
      upazilaNameBn: reportUpazila,
      wardOrUnionBn: 'স্থানীয় ওয়ার্ড',
      specificLocationBn: reportLocation,
      descriptionBn: reportDesc,
      severity: reportSeverity,
      responsibleAuthorityBn: 'স্থানীয় প্রশাসন ও সিটি কর্পোরেশন/পৌরসভা',
      responsibleAuthorityEn: 'Local Administration & Pourashava',
      statusUpdateBn: 'নাগরিক রিপোর্ট গৃহীত হয়েছে এবং সংশ্লিষ্ট ওয়ার্ড প্রকৌশলীর নিকট পাঠানো হয়েছে।',
    });
    setCivicReports([newRep, ...civicReports]);
    setReportSubmittedSuccess(newRep.trackingToken);
    setIsAddReportOpen(false);
    setReportTitle('');
    setReportLocation('');
    setReportDesc('');
  };

  // Reminders Handlers
  const handleDownloadICS = () => {
    const icsContent = superPlatformService.exportRemindersICS();
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'onebd_citizen_reminders.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleToggleReminder = (id: string) => {
    superPlatformService.toggleReminderComplete(id);
    setReminders(
      reminders.map((r) => (r.id === id ? { ...r, isCompleted: !r.isCompleted } : r))
    );
  };

  // Support Ticket Submit
  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketName || !ticketEmail || !ticketSubject || !ticketMessage) return;
    const res = superPlatformService.createSupportTicket({
      userName: ticketName,
      userEmail: ticketEmail,
      userPhone: '০১৭১১০০০০০০',
      subject: ticketSubject,
      category: ticketCategory,
      priority: ticketPriority,
      message: ticketMessage,
    });
    if (res.success) {
      setTicketSuccess(res.ticketId);
      setTicketName('');
      setTicketEmail('');
      setTicketSubject('');
      setTicketMessage('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Super Platform Brand Header */}
      <div className="bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'ওয়ানবিডি ডিজিটাল সুপার প্ল্যাটফর্ম' : 'ONEBD All-in-One Digital Super Platform'}</span>
              <span className="text-emerald-300">· ১৫টি পূর্ণাঙ্গ নাগরিক মডিউল</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
              {language === 'bn' ? 'নাগরিক সেবা ও ডিজিটাল টুলস সুপার হাব' : 'Citizen Services & Digital Tools Super Hub'}
            </h1>
            <p className="mt-2 text-sm sm:text-base text-emerald-100/90 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'নাগরিক ওয়ালেট, সরকারি আবেদন ট্র্যাকার, নাগরিক অভিযোগ, রুট প্ল্যানার, ডেডলাইন রিমাইন্ডার, বাজারদর ও সরকারি ডকুমেন্ট ভেরিফিকেশন—এক প্ল্যাটফর্মে সম্পূর্ণ সুরক্ষিত ও ভেরিফায়েড তথ্যের নিশ্চয়তা।'
                : 'Citizen wallet, official application tracking, civic reports, multimodal route planner, deadline reminders, market prices, and document intelligence in one verified portal.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => setActiveModule('wallet')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-emerald-900 font-bold text-xs sm:text-sm hover:bg-emerald-50 transition shadow-lg"
            >
              <CreditCard className="w-4 h-4 text-emerald-700" />
              <span>{language === 'bn' ? 'আমার ওয়ালেট' : 'My Wallet'}</span>
            </button>
            <button
              onClick={() => setActiveModule('civic')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white font-medium text-xs sm:text-sm border border-emerald-400/40 transition shadow-md"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>{language === 'bn' ? 'অভিযোগ করুন' : 'Civic Report'}</span>
            </button>
          </div>
        </div>

        {/* Global Stats Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-emerald-700/50 text-xs">
          <div className="bg-emerald-900/40 rounded-xl p-2.5 border border-emerald-700/40">
            <span className="text-emerald-300 block">{language === 'bn' ? 'সংরক্ষিত ডকুমেন্ট' : 'Saved Documents'}</span>
            <span className="text-lg font-bold text-white">{walletDocs.length} টি</span>
          </div>
          <div className="bg-emerald-900/40 rounded-xl p-2.5 border border-emerald-700/40">
            <span className="text-emerald-300 block">{language === 'bn' ? 'ট্র্যাকিং আবেদন' : 'Tracked Applications'}</span>
            <span className="text-lg font-bold text-white">{applications.length} টি</span>
          </div>
          <div className="bg-emerald-900/40 rounded-xl p-2.5 border border-emerald-700/40">
            <span className="text-emerald-300 block">{language === 'bn' ? 'টিসিবি পণ্য দর' : 'Commodity Prices'}</span>
            <span className="text-lg font-bold text-white">{priceItems.length} টি ভেরিফায়েড</span>
          </div>
          <div className="bg-emerald-900/40 rounded-xl p-2.5 border border-emerald-700/40">
            <span className="text-emerald-300 block">{language === 'bn' ? 'লিগ্যাল এইড হেল্পলাইন' : 'Legal Aid Helpline'}</span>
            <span className="text-lg font-bold text-white">১৬৪৩০ (টোল ফ্রি)</span>
          </div>
        </div>
      </div>

      {/* Module Selector Pill Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3 shadow-sm">
        {/* Category Filter Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-100 dark:border-slate-800 mb-3 text-xs">
          <span className="text-slate-400 font-semibold px-2 shrink-0">{language === 'bn' ? 'ক্যাটাগরি:' : 'Category:'}</span>
          {[
            { id: 'all', labelBn: 'সকল মডিউল (১৬)', labelEn: 'All Modules' },
            { id: 'personal', labelBn: 'ব্যক্তিগত ও ডকুমেন্ট (৫)', labelEn: 'Personal & Docs' },
            { id: 'civic', labelBn: 'নাগরিক ও আইন (৪)', labelEn: 'Civic & Law' },
            { id: 'economy', labelBn: 'অর্থনীতি ও বাণিজ্য (৪)', labelEn: 'Economy & Business' },
            { id: 'infrastructure', labelBn: 'ভ্রমণ ও ইউটিলিটি (৩)', labelEn: 'Travel & Utility' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setCategoryFilter(cat.id as any)}
              className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition font-medium text-xs ${
                categoryFilter === cat.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {language === 'bn' ? cat.labelBn : cat.labelEn}
            </button>
          ))}
        </div>

        {/* 15 Modules Grid Icons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2">
          {filteredModules.map((m) => {
            const Icon = m.icon;
            const isActive = activeModule === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setActiveModule(m.id)}
                className={`flex flex-col items-center text-center p-2.5 rounded-xl transition border text-xs ${
                  isActive
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold shadow-sm'
                    : 'border-slate-100 dark:border-slate-800/80 hover:bg-slate-50 dark:hover:bg-slate-800/50 text-slate-700 dark:text-slate-300'
                }`}
              >
                <div
                  className={`p-2 rounded-lg mb-1.5 transition ${
                    isActive
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span className="leading-tight line-clamp-1">{language === 'bn' ? m.nameBn : m.nameEn}</span>
                <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{m.badge}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 1. CITIZEN WALLET MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'wallet' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'ওয়ানবিডি নাগরিক ওয়ালেট ও নিরাপদ ডকুমেন্ট অর্গানাইজার' : 'ONEBD Citizen Wallet & Document Organizer'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'আপনার জাতীয় পরিচয়পত্র, পাসপোর্ট, ড্রাইভিং লাইসেন্স এবং সার্টিফিকেট নিরাপদে ব্রাউজারে সংরক্ষিত থাকে। ক্লাউড সার্ভারে কোনো ব্যক্তিগত ডাটা জমা হয় না।'
                  : 'Zero-knowledge client-side encrypted storage. None of your private ID numbers are sent to external servers.'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleDownloadWalletBackup}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'ব্যাকআপ ডাউনলোড' : 'Export Backup'}</span>
              </button>
              <button
                onClick={() => setIsAddDocOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>{language === 'bn' ? 'নতুন কার্ড যুক্ত করুন' : 'Add Document'}</span>
              </button>
            </div>
          </div>

          {/* Wallet Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {walletDocs.map((doc) => {
              const isRevealed = showDocNumbers[doc.id];
              return (
                <div
                  key={doc.id}
                  className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-5 rounded-2xl border border-slate-700 shadow-md relative overflow-hidden flex flex-col justify-between h-56"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                          {doc.issuingAuthorityBn}
                        </span>
                      </div>
                      <button
                        onClick={() => handleDeleteWalletDoc(doc.id)}
                        className="text-slate-400 hover:text-rose-400 p-1 transition"
                        title={language === 'bn' ? 'মুছে ফেলুন' : 'Delete'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <h3 className="text-base font-bold mt-2 text-white">{doc.titleBn}</h3>
                    <p className="text-xs text-slate-300 mt-0.5">{doc.holderNameBn}</p>
                  </div>

                  <div>
                    <div className="bg-slate-800/80 rounded-xl p-2.5 border border-slate-700/60 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">
                          {language === 'bn' ? 'আইডি / ডকুমেন্ট নম্বর' : 'Document Number'}
                        </span>
                        <span className="font-mono text-sm tracking-wider font-semibold text-emerald-300">
                          {isRevealed
                            ? doc.documentNumber
                            : doc.documentNumber.slice(0, 4) + ' •••• •••• ' + doc.documentNumber.slice(-2)}
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          setShowDocNumbers({ ...showDocNumbers, [doc.id]: !isRevealed })
                        }
                        className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-700/50 transition"
                      >
                        {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3 text-[11px] text-slate-400">
                      <span>{doc.issueDate ? `ইস্যু: ${doc.issueDate}` : 'সংরক্ষিত'}</span>
                      {doc.isVerifiedFormat && (
                        <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>{language === 'bn' ? 'ফরম্যাট যাচাইকৃত' : 'Format Verified'}</span>
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add Doc Modal */}
          {isAddDocOpen && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {language === 'bn' ? 'ওয়ালেটে নতুন ডকুমেন্ট যোগ করুন' : 'Add New Document to Wallet'}
                  </h3>
                  <button onClick={() => setIsAddDocOpen(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleAddWalletDoc} className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'ডকুমেন্টের ধরন' : 'Document Type'}</label>
                    <select
                      value={newDocType}
                      onChange={(e) => setNewDocType(e.target.value as any)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    >
                      <option value="nid_smart">জাতীয় পরিচয়পত্র (স্মার্ট কার্ড)</option>
                      <option value="passport">ই-পাসপোর্ট / মেশিন রিডেবল পাসপোর্ট</option>
                      <option value="birth_certificate">১৭ ডিজিট জন্ম নিবন্ধন সনদ (BRN)</option>
                      <option value="tin_certificate">ই-টিআইএন সার্টিফিকেট</option>
                      <option value="driving_license">বিআরটিএ ড্রাইভিং লাইসেন্স</option>
                      <option value="trade_license">ট্রেড লাইসেন্স</option>
                      <option value="academic_certificate">শিক্ষা সনদ / অ্যাডমিট কার্ড</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'শিরোনাম / কার্ডের নাম' : 'Title'}</label>
                    <input
                      type="text"
                      required
                      placeholder="উদা: জাতীয় পরিচয়পত্র (স্মার্ট কার্ড)"
                      value={newDocTitle}
                      onChange={(e) => setNewDocTitle(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'মালিকের পূর্ণ নাম' : 'Holder Name'}</label>
                    <input
                      type="text"
                      required
                      placeholder="মো: মেহেদী হাসান"
                      value={newDocHolder}
                      onChange={(e) => setNewDocHolder(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'ডকুমেন্ট নম্বর' : 'Document Number'}</label>
                    <input
                      type="text"
                      required
                      placeholder="উদা: 8294719203"
                      value={newDocNumber}
                      onChange={(e) => setNewDocNumber(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'ইস্যুকারী কর্তৃপক্ষ' : 'Issuing Authority'}</label>
                    <input
                      type="text"
                      placeholder="উদা: বাংলাদেশ নির্বাচন কমিশন"
                      value={newDocAuthority}
                      onChange={(e) => setNewDocAuthority(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddDocOpen(false)}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {language === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                    >
                      {language === 'bn' ? 'সংরক্ষণ করুন' : 'Save'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* 2. APPLICATION TRACKER MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'tracker' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'সরকারি নাগরিক আবেদন ট্র্যাকার' : 'Official Application Tracker'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'ই-পাসপোর্ট, নামজারি, এনআইডি সংশোধন, ড্রাইভিং লাইসেন্স এবং জন্মনিবন্ধন আবেদনের বর্তমান অবস্থা ও মাইলফলক ট্র্যাক করুন।'
                  : 'Track real-time status, milestones, and direct official check links for public service applications.'}
              </p>
            </div>
            <button
              onClick={() => setIsAddAppOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'bn' ? 'নতুন আবেদন ট্র্যাক করুন' : 'Track Application'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {applications.map((app) => (
              <div
                key={app.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 font-mono font-bold text-xs">
                        {app.trackingNumber}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {language === 'bn' ? `দাখিল: ${app.submissionDate}` : `Submitted: ${app.submissionDate}`}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1.5">{app.serviceNameBn}</h3>
                    <p className="text-xs text-slate-500">{app.applicantName}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                      {app.currentStatus.toUpperCase()}
                    </span>
                    <a
                      href={app.officialPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
                    >
                      <span>{language === 'bn' ? 'অফিসিয়াল স্ট্যাটাস পোর্টাল' : 'Official Portal'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl text-xs text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {language === 'bn' ? 'সর্বশেষ আপডেট: ' : 'Latest Update: '}
                  </span>
                  <span>{app.statusNotesBn}</span>
                </div>

                {/* Milestones Progress Bar */}
                <div>
                  <h4 className="text-xs font-semibold text-slate-500 mb-2 uppercase">
                    {language === 'bn' ? 'অগ্রগতি মাইলফলক' : 'Progress Milestones'}
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-2 text-xs">
                    {app.milestones.map((m, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-xl border flex flex-col justify-between ${
                          m.isCompleted
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                            : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-1">
                          {m.isCompleted ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          ) : (
                            <div className="w-4 h-4 rounded-full border border-slate-300 shrink-0" />
                          )}
                          <span className="font-semibold line-clamp-1">{m.stageNameBn}</span>
                        </div>
                        <span className="text-[10px] text-slate-500">
                          {m.dateCompleted || (m.isCompleted ? 'সম্পন্ন' : 'অপেক্ষমান')}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Tracker Modal */}
          {isAddAppOpen && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {language === 'bn' ? 'আবেদন ট্র্যাকিং শুরু করুন' : 'Track New Application'}
                  </h3>
                  <button onClick={() => setIsAddAppOpen(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleAddApp} className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'সেবার ধরন' : 'Service'}</label>
                    <select
                      value={newAppCategory}
                      onChange={(e) => setNewAppCategory(e.target.value as any)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    >
                      <option value="e_passport">ই-পাসপোর্ট আবেদন</option>
                      <option value="land_mutation">ই-নামজারি ও জমাভাগ (ভূমি)</option>
                      <option value="nid_correction">এনআইডি তথ্য সংশোধন</option>
                      <option value="driving_license">বিআরটিএ ড্রাইভিং লাইসেন্স</option>
                      <option value="police_clearance">পুলিশ ক্লিয়ারেন্স সার্টিফিকেট</option>
                      <option value="trade_license">ট্রেড লাইসেন্স আবেদন</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'সেবার নাম' : 'Service Title'}</label>
                    <input
                      type="text"
                      required
                      placeholder="উদা: ই-পাসপোর্ট নবায়ন আবেদন"
                      value={newAppName}
                      onChange={(e) => setNewAppName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'আবেদন / ট্র্যাকিং নম্বর' : 'Tracking Number'}</label>
                    <input
                      type="text"
                      required
                      placeholder="উদা: EP-491029481"
                      value={newAppTrackingNo}
                      onChange={(e) => setNewAppTrackingNo(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'আবেদনকারীর নাম' : 'Applicant Name'}</label>
                    <input
                      type="text"
                      required
                      placeholder="উদা: আরিফুর রহমান"
                      value={newAppApplicant}
                      onChange={(e) => setNewAppApplicant(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddAppOpen(false)}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {language === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                    >
                      {language === 'bn' ? 'ট্র্যাক করুন' : 'Start Tracking'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* 3. CIVIC REPORT MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'civic' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'ওয়ানবিডি নাগরিক অভিযোগ ও সমাধান পোর্টাল' : 'ONEBD Civic Reports & Public Issue Resolution'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'রাস্তার খানাখন্দ, অকেজো স্ট্রিট লাইট, জলাবদ্ধতা ও আবর্জনা সংক্রান্ত সমস্যা রিপোর্ট করুন। নাগরিক ট্র্যাকিং টোকেন দিয়ে সমাধান অগ্রগতি মনিটর করুন।'
                  : 'Report damaged roads, broken streetlights, waterlogging, or waste dumps directly with verifiable tracking tokens.'}
              </p>
            </div>
            <button
              onClick={() => setIsAddReportOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition shadow-sm shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>{language === 'bn' ? 'নতুন অভিযোগ দাখিল করুন' : 'File Civic Issue'}</span>
            </button>
          </div>

          {reportSubmittedSuccess && (
            <div className="bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 p-4 rounded-xl flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold text-emerald-900 dark:text-emerald-200 block">
                    {language === 'bn' ? 'অভিযোগ সফলভাবে নথিভুক্ত হয়েছে!' : 'Report Successfully Logged!'}
                  </span>
                  <span className="text-slate-600 dark:text-slate-400">
                    {language === 'bn' ? 'আপনার ট্র্যাকিং টোকেন: ' : 'Your Tracking Token: '}
                    <strong className="text-emerald-700 dark:text-emerald-300">{reportSubmittedSuccess}</strong>
                  </span>
                </div>
              </div>
              <button
                onClick={() => setReportSubmittedSuccess(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {civicReports.map((rep) => (
              <div
                key={rep.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-slate-500">{rep.trackingToken}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        rep.status === 'resolved'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                          : rep.status === 'in_progress'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                      }`}
                    >
                      {rep.status === 'resolved'
                        ? 'সমাধান সম্পন্ন'
                        : rep.status === 'in_progress'
                        ? 'কাজ চলমান'
                        : 'কর্তৃপক্ষের নিকট প্রেরিত'}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 dark:text-white mt-2 leading-snug">
                    {rep.titleBn}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="line-clamp-1">{rep.districtNameBn} · {rep.upazilaNameBn} · {rep.specificLocationBn}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {rep.descriptionBn}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs">
                  <div className="text-[11px] text-slate-500 mb-2">
                    <strong className="text-slate-700 dark:text-slate-300">{rep.responsibleAuthorityBn}</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => {
                        superPlatformService.upvoteCivicReport(rep.id);
                        setCivicReports(
                          civicReports.map((r) => (r.id === rep.id ? { ...r, upvotes: r.upvotes + 1 } : r))
                        );
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-slate-700 dark:text-slate-300 hover:text-emerald-700 font-semibold transition"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{rep.upvotes} {language === 'bn' ? 'সমর্থন' : 'Upvotes'}</span>
                    </button>
                    <span className="text-[10px] text-slate-400">
                      {rep.reportedAt.split('T')[0]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Add Civic Report Modal */}
          {isAddReportOpen && (
            <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-lg w-full p-6 border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h3 className="font-bold text-base text-slate-900 dark:text-white">
                    {language === 'bn' ? 'নাগরিক সমস্যার অভিযোগ ফরম' : 'File Civic Issue Report'}
                  </h3>
                  <button onClick={() => setIsAddReportOpen(false)} className="text-slate-400 hover:text-slate-600">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleAddCivicReport} className="space-y-3 text-xs">
                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'অভিযোগের শিরোনাম' : 'Title'}</label>
                    <input
                      type="text"
                      required
                      placeholder="উদা: প্রধান সড়কে বড় গর্ত ও জলাবদ্ধতা"
                      value={reportTitle}
                      onChange={(e) => setReportTitle(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">{language === 'bn' ? 'সমস্যার ধরন' : 'Category'}</label>
                      <select
                        value={reportCategory}
                        onChange={(e) => setReportCategory(e.target.value as any)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                      >
                        <option value="damaged_road">ক্ষতিগ্রস্ত সড়ক ও খানাখন্দ</option>
                        <option value="broken_streetlight">অকেজো সড়কবাতি</option>
                        <option value="drainage_waterlogging">জলাবদ্ধতা ও ড্রেন বন্ধ</option>
                        <option value="garbage_dump">ময়লা-আবর্জনার স্তূপ</option>
                        <option value="water_leakage">ওয়াসা পানির লাইন লিকেজ</option>
                      </select>
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">{language === 'bn' ? 'জরুরিতা' : 'Severity'}</label>
                      <select
                        value={reportSeverity}
                        onChange={(e) => setReportSeverity(e.target.value as any)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                      >
                        <option value="high">জরুরি (High)</option>
                        <option value="medium">মাঝারি (Medium)</option>
                        <option value="urgent">অতি জরুরি (Urgent)</option>
                        <option value="low">সাধারণ (Low)</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold block mb-1">{language === 'bn' ? 'জেলা (District)' : 'District'}</label>
                      <input
                        type="text"
                        placeholder="উদা: গাইবান্ধা, ঢাকা, চট্টগ্রাম..."
                        value={reportDistrict}
                        onChange={(e) => setReportDistrict(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                      />
                    </div>
                    <div>
                      <label className="font-semibold block mb-1">{language === 'bn' ? 'উপজেলা / পৌরসভা' : 'Upazila / Municipality'}</label>
                      <input
                        type="text"
                        placeholder="উদা: সদর, সাভার, কালিয়াকৈর..."
                        value={reportUpazila}
                        onChange={(e) => setReportUpazila(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'নির্দিষ্ট স্থান / ল্যান্ডমার্ক' : 'Specific Location'}</label>
                    <input
                      type="text"
                      required
                      placeholder="উদা: ডিবি রোড প্রধান ডাকঘরের সামনে, গাইবান্ধা"
                      value={reportLocation}
                      onChange={(e) => setReportLocation(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>

                  {/* Connected Local Police Station OC Contact Box */}
                  {civicMatchedPolice && (
                    <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-[11px] text-blue-950 dark:text-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0" />
                        <div>
                          <span className="font-bold">{language === 'bn' ? 'আইন-শৃঙ্খলা বা জরুরি সহায়তা:' : 'Police Assistance:'}</span>{' '}
                          <span>
                            {civicMatchedPolice.stationBn} থানার {civicMatchedPolice.designationBn} ({civicMatchedPolice.phone})
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={`tel:${civicMatchedPolice.phone}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition active:scale-95"
                        >
                          <PhoneCall className="w-3 h-3" />
                          <span>{language === 'bn' ? 'কল করুন' : 'Call'}</span>
                        </a>
                        {onNavigateToPolice && (
                          <button
                            type="button"
                            onClick={() => {
                              setIsAddReportOpen(false);
                              onNavigateToPolice(civicMatchedPolice.stationBn);
                            }}
                            className="px-2 py-1 rounded-lg bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 font-semibold"
                          >
                            {language === 'bn' ? 'ডিরেক্টরি' : 'Directory'}
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="font-semibold block mb-1">{language === 'bn' ? 'বিস্তারিত বর্ণনা' : 'Description'}</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="সমস্যার বিস্তারিত বর্ণনা ও কতদিন যাবত সমস্যাটি বিদ্যমান..."
                      value={reportDesc}
                      onChange={(e) => setReportDesc(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                    />
                  </div>
                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAddReportOpen(false)}
                      className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {language === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold"
                    >
                      {language === 'bn' ? 'অভিযোগ দাখিল করুন' : 'Submit Report'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* 4. SMART ROUTE MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'route' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Navigation className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'মাল্টিমোডাল স্মার্ট রুট ও যোগাযোগ প্ল্যানার' : 'Multimodal Smart Route Planner'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'রেলওয়ে, হাইওয়ে বাস, ঢাকা মেট্রোরেল এবং নৌপথের সমন্বয়ে সাশ্রয়ী ও দ্রুত যাতায়াতের পূর্ণাঙ্গ নির্দেশিকা।'
                : 'Plan multimodal journeys combining trains, express buses, MRT metro, and river vessels with verified ticket links.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {routes.map((rt) => (
              <div
                key={rt.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-base text-slate-900 dark:text-white">{rt.fromCityBn}</span>
                    <ArrowRight className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-base text-slate-900 dark:text-white">{rt.toCityBn}</span>
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300">
                    {rt.distanceKm} কিমি · {rt.totalDurationBn}
                  </span>
                </div>

                <div className="flex items-center justify-between text-xs bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl">
                  <span>{language === 'bn' ? 'আনুমানিক মোট ভাড়া: ' : 'Estimated Fare: '}</span>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">{rt.totalEstimatedFareBn}</span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-semibold text-slate-500 uppercase">
                    {language === 'bn' ? 'ভ্রমণ ধাপসমূহ (Legs)' : 'Route Breakdown'}
                  </h4>
                  {rt.legs.map((leg, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-200">
                        <span>{leg.modeNameBn}</span>
                        <span className="text-emerald-600">{leg.approxFareBn}</span>
                      </div>
                      <div className="text-slate-500 text-[11px]">
                        {leg.fromLocationBn} → {leg.toLocationBn} ({leg.durationBn})
                      </div>
                      <div className="text-slate-600 dark:text-slate-400 text-[11px] italic">
                        পরামর্শ: {leg.tipsBn}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl text-xs text-amber-800 dark:text-amber-200 border border-amber-200 dark:border-amber-900/60">
                  <span className="font-bold block mb-0.5">{language === 'bn' ? 'সতর্কতা ও বুকিং টিপস:' : 'Safety Advisory:'}</span>
                  <span>{rt.safetyAdvisoryBn}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 5. SMART REMINDER MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'reminder' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'স্মার্ট নাগরিক ডেডলাইন ও রিমাইন্ডার ক্যালেন্ডার' : 'Smart Citizen Deadlines & Reminders'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'আয়কর রিটার্ন, ট্রেড লাইসেন্স নবায়ন, পাসপোর্ট ও ফিটনেস মেয়াদ শেষ হওয়ার পূর্বে রিমাইন্ডার পান। .ICS ফাইল ডাউনলোড করে গুগল ক্যালেন্ডারে যুক্ত করুন।'
                  : 'Automated deadline tracking for tax returns, license renewals, and passport validity with .ICS calendar export.'}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={handleDownloadICS}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? '.ICS ক্যালেন্ডার ডাউনলোড' : 'Export .ICS'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reminders.map((rem) => (
              <div
                key={rem.id}
                className={`p-5 rounded-2xl border shadow-sm transition space-y-3 ${
                  rem.isCompleted
                    ? 'bg-slate-50 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-70'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={rem.isCompleted}
                      onChange={() => handleToggleReminder(rem.id)}
                      className="w-4 h-4 rounded text-emerald-600 cursor-pointer"
                    />
                    <div>
                      <h3
                        className={`text-sm font-bold text-slate-900 dark:text-white ${
                          rem.isCompleted ? 'line-through text-slate-400' : ''
                        }`}
                      >
                        {rem.titleBn}
                      </h3>
                      <span className="text-xs font-semibold text-emerald-600 block mt-0.5">
                        {language === 'bn' ? `শেষ সময়: ${rem.dueDate}` : `Due: ${rem.dueDate}`}
                      </span>
                    </div>
                  </div>
                  {rem.isDefaultCitizenRule && (
                    <span className="text-[10px] bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold px-2 py-0.5 rounded-full shrink-0">
                      {language === 'bn' ? 'জাতীয় ডেডলাইন' : 'Statutory'}
                    </span>
                  )}
                </div>

                {rem.penaltyRiskBn && (
                  <div className="bg-rose-50 dark:bg-rose-950/40 p-2.5 rounded-xl text-xs text-rose-800 dark:text-rose-200 border border-rose-200 dark:border-rose-900/50">
                    <span className="font-semibold block mb-0.5">{language === 'bn' ? 'বিলম্ব ঝুঁকি:' : 'Penalty Risk:'}</span>
                    <span>{rem.penaltyRiskBn}</span>
                  </div>
                )}

                {rem.officialRenewUrl && (
                  <div className="pt-2 flex justify-end">
                    <a
                      href={rem.officialRenewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-semibold"
                    >
                      <span>{language === 'bn' ? 'অনলাইন নবায়ন পোর্টাল' : 'Renew Online'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 6. PRICE COMPARE MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'price' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'টিসিবি ও কৃষি বিপণন অধিদপ্তর যাচাইকৃত নিত্যপ্রয়োজনীয় বাজারদর' : 'TCB & DAM Verified Commodity Price Monitor'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'সরকারি ট্রেডিং কর্পোরেশন অব বাংলাদেশ (TCB) এবং কৃষি বিপণন অধিদপ্তরের (DAM) দৈনিক বাজারদরের সাথে সাধারণ বাজারের তুলনা।'
                : 'Compare official TCB and Agricultural Marketing benchmark prices against open retail markets.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {priceItems.map((p) => (
              <div
                key={p.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {p.categoryBn}
                  </span>
                  <span className="text-[11px] text-slate-400">{p.asOfDate}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">{p.itemBn}</h3>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-emerald-50 dark:bg-emerald-950/40 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-900">
                    <span className="text-[10px] text-emerald-700 dark:text-emerald-400 block font-semibold">
                      {language === 'bn' ? 'টিসিবি সরকারি রেঞ্জ' : 'TCB Retail Range'}
                    </span>
                    <span className="font-bold text-sm text-emerald-900 dark:text-emerald-200">
                      ৳ {p.tcbRetailMin} - ৳ {p.tcbRetailMax}
                    </span>
                    <span className="text-[10px] text-slate-500 block">/ {p.unitBn}</span>
                  </div>

                  <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200 dark:border-slate-700">
                    <span className="text-[10px] text-slate-500 block font-semibold">
                      {language === 'bn' ? 'খোলা বাজার গড়' : 'Open Market Avg'}
                    </span>
                    <span className="font-bold text-sm text-slate-800 dark:text-slate-200">
                      ৳ {p.openMarketAverage}
                    </span>
                    <span className="text-[10px] text-slate-500 block">/ {p.unitBn}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 italic leading-relaxed">
                  {p.marketNotesBn}
                </p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 line-clamp-1">{p.sourceOrgBn}</span>
                  <a
                    href={p.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-600 font-bold hover:underline shrink-0"
                  >
                    {language === 'bn' ? 'বুলেটিন' : 'Source'}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 7. SKILLS & TRAINING MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'skills' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'জাতীয় দক্ষতা ও কারিগরি প্রশিক্ষণ ডিরেক্টরি' : 'National Skills & Technical Training Directory'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'যুব উন্নয়ন অধিদপ্তর, বিআইটিএসি (BITAC), বিটিইবি ও সরকারি টেকনিক্যাল ট্রেনিং সেন্টারের (TTC) সম্পূর্ণ বিনামূল্যে ও ভাতাযুক্ত প্রশিক্ষণ।'
                : 'Government technical and vocational training courses by BTEB, BITAC, and Youth Development Department.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skillsList.map((skl) => (
              <div
                key={skl.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold">
                    {skl.durationBn}
                  </span>
                  <span className="text-slate-500">{skl.districtBn}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white leading-snug">
                  {skl.courseTitleBn}
                </h3>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  {skl.instituteBn}
                </p>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl text-xs space-y-1">
                  <div>
                    <strong className="text-slate-700 dark:text-slate-300">ফি সুবিধা: </strong>
                    <span>{skl.feeDetailsBn}</span>
                  </div>
                  <div>
                    <strong className="text-slate-700 dark:text-slate-300">যোগ্যতা: </strong>
                    <span>{skl.eligibilityBn}</span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between text-xs">
                  <span className="text-slate-500">হটলাইন: {skl.contactPhone}</span>
                  <a
                    href={skl.circularUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition shadow-sm"
                  >
                    <span>{language === 'bn' ? 'বিজ্ঞপ্তি ও আবেদন' : 'Apply Online'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 8. LEGAL AID DIRECTORY MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'legal' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'জাতীয় আইনগত সহায়তা প্রদান সংস্থা (NLASO) — টোল ফ্রি ১৬৪৩০' : 'National Legal Aid Services Organization'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'অসচ্ছল, দরিদ্র ও বিচারপ্রার্থী নাগরিকদের জন্য সম্পূর্ণ সরকারি খরচে আইনজীবী নিয়োগ ও আইনি পরামর্শ।'
                  : 'Free legal aid, panel lawyers, and dispute mediation funded by the Government of Bangladesh.'}
              </p>
            </div>
            <a
              href="tel:16430"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition shadow-md shrink-0"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{language === 'bn' ? 'কল করুন: ১৬৪৩০' : 'Call: 16430'}</span>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {legalList.map((leg) => (
              <div
                key={leg.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">{leg.districtNameBn} জেলা</span>
                  <span className="text-slate-500">{leg.officePhone}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">{leg.officeNameBn}</h3>
                <p className="text-xs text-slate-500">{leg.locationDetailsBn}</p>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl text-xs space-y-2">
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">উপলব্ধ সেবাসমূহ:</span>
                  <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                    {leg.servicesOfferedBn.map((svc, idx) => (
                      <li key={idx}>{svc}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex justify-end">
                  <a
                    href={leg.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-emerald-600 font-bold hover:underline"
                  >
                    <span>{language === 'bn' ? 'আইনি সহায়তা পোর্টাল' : 'Visit Portal'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 9. UTILITY HUB MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'utility' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'নাগরিক ইউটিলিটি, বিদ্যুৎ ও বিল সেবা কেন্দ্র' : 'Citizen Utility Hub'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'ডেসকো, ডিপিডিসি, গাইবান্ধা পল্লী বিদ্যুৎ, ঢাকা ওয়াসা ও তিতাস গ্যাসের বিল চেক, অনলাইন পেমেন্ট এবং জরুরি কল সেন্টার।'
                : 'Electricity, water, and gas providers with direct bill check URLs and 24/7 emergency hotlines.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {utilityList.map((utl) => (
              <div
                key={utl.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold">
                    {utl.typeBn}
                  </span>
                  <span className="font-mono font-bold text-rose-600">জরুরি: {utl.emergencyCallCenter}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">{utl.providerNameBn}</h3>
                <p className="text-xs text-slate-500 line-clamp-2">এলাকা: {utl.coverageAreaBn}</p>

                {utl.recentNoticeBn && (
                  <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                    {utl.recentNoticeBn}
                  </p>
                )}

                <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                  <a
                    href={utl.billCheckUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold text-center text-slate-700 dark:text-slate-200 transition"
                  >
                    {language === 'bn' ? 'বিল অনুসন্ধান' : 'Bill Check'}
                  </a>
                  <a
                    href={utl.onlinePaymentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 font-bold text-center text-white transition shadow-sm"
                  >
                    {language === 'bn' ? 'অনলাইন পেমেন্ট' : 'Pay Online'}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 10. TENDER & PROCUREMENT MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'tender' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'সরকারি দরপত্র ও ই-জিপি (e-GP) ডিরেক্টরি' : 'e-GP Government Tender Directory'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'পানি উন্নয়ন বোর্ড, এলজিইডি, সওজ এবং পল্লী বিদ্যুতায়ন বোর্ডের সক্রিয় দরপত্র ও ভেন্ডর গাইডলাইন।'
                  : 'Official e-GP procurement circulars, tender IDs, budget ranges, and eligibility guidelines.'}
              </p>
            </div>
            <a
              href="https://www.eprocure.gov.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm shrink-0"
            >
              <span>{language === 'bn' ? 'মূল ই-জিপি পোর্টাল' : 'Official e-GP Portal'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tenderList.map((tnd) => (
              <div
                key={tnd.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{tnd.tenderId}</span>
                  <span className="text-rose-600 font-semibold">শেষ: {tnd.closingDate}</span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                  {tnd.titleBn}
                </h3>
                <p className="text-xs text-slate-500">{tnd.procuringEntityBn}</p>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl text-xs space-y-1">
                  <div>
                    <span className="text-slate-500">বাজেট অনুমান: </span>
                    <strong className="text-slate-800 dark:text-slate-200">{tnd.estimatedBudgetRangeBn}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">এলাকা: </span>
                    <span className="text-slate-700 dark:text-slate-300">{tnd.districtBn}</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <a
                    href={tnd.egpUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-emerald-600 font-bold hover:underline"
                  >
                    <span>{language === 'bn' ? 'ই-জিপি দরপত্র দেখুন' : 'View on e-GP'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 11. ACCESSIBILITY MAP MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'accessibility' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'নাগরিক সুগম্যতা ও প্রতিবন্ধীবান্ধব পাবলিক স্পেস অডিট' : 'Citizen Accessibility & Disability Audit'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'হাসপাতাল, রেলওয়ে স্টেশন, মেট্রোরেল ও সরকারি ভবনে হুইলচেয়ার র‌্যাম্প, লিফট ও ব্রেইল নির্দেশিকার উপস্থিতি নিরীক্ষা।'
                : 'Audited public facilities with wheelchair ramps, tactile paving, elevators, and braille signage.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {accessList.map((acc) => (
              <div
                key={acc.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-500">{acc.facilityTypeBn}</span>
                  <span className="text-amber-500 font-bold">★ {acc.accessibilityRating} / 5</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">{acc.facilityNameBn}</h3>
                <p className="text-xs text-slate-500">{acc.addressBn}</p>

                {/* Facility Features */}
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className={`p-2 rounded-xl flex items-center gap-1.5 ${acc.wheelchairRamp ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-400'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>হুইলচেয়ার র‌্যাম্প</span>
                  </div>
                  <div className={`p-2 rounded-xl flex items-center gap-1.5 ${acc.elevatorAvailable ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-400'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>লিফট সুবিধা</span>
                  </div>
                  <div className={`p-2 rounded-xl flex items-center gap-1.5 ${acc.tactilePaving ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-400'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>ট্যাকটাইল পেভিং</span>
                  </div>
                  <div className={`p-2 rounded-xl flex items-center gap-1.5 ${acc.brailleSignage ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-400'}`}>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>ব্রেইল নির্দেশিকা</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl">
                  {acc.auditNotesBn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 12. SME BUSINESS DESK MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'sme' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Building className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'ক্ষুদ্র ও মাঝারি ব্যবসা (SME) সহায়তা ও লাইসেন্স ক্যালকুলেটর' : 'SME Business Desk & License Calculator'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'ট্রেড লাইসেন্স ফি ক্যালকুলেটর, ই-টিআইএন ও ১৩ ডিজিটের ভ্যাট (BIN) নিবন্ধন এবং এসএমই ফাউন্ডেশনের স্বল্পসুদে ঋণ গাইড।'
                : 'Trade license fee estimation, e-TIN & VAT registration steps, and SME refinance loan guidance.'}
            </p>
          </div>

          {/* Interactive Trade License Calculator */}
          <div className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 p-5 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 space-y-4">
            <h3 className="font-bold text-base text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? 'ট্রেড লাইসেন্স সরকারি ফি প্রাক্কলন ক্যালকুলেটর' : 'Trade License Fee Estimator'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'ব্যবসার ধরন' : 'Business Type'}
                </label>
                <select
                  value={smeCalcType}
                  onChange={(e) => setSmeCalcType(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 font-medium"
                >
                  <option value="retail">খুচরা ব্যবসা / রিটেইল শপ</option>
                  <option value="wholesale">পাইকারি ব্যবসা / হোলসেল</option>
                  <option value="manufacturing">উৎপাদনশীল / কারখানা</option>
                  <option value="it_consulting">আইটি ও সফটওয়্যার ফ্রিল্যান্সিং</option>
                  <option value="restaurant">রেস্তোরাঁ ও ক্যাফে</option>
                </select>
              </div>

              <div>
                <label className="font-semibold block mb-1 text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'প্রশাসনিক এলাকা' : 'Location Authority'}
                </label>
                <select
                  value={smeCalcLocation}
                  onChange={(e) => setSmeCalcLocation(e.target.value as any)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 font-medium"
                >
                  <option value="pourashava">পৌরসভা এলাকা (যেমন: গাইবান্ধা পৌরসভা)</option>
                  <option value="city_corporation">সিটি কর্পোরেশন (ঢাকা, চট্টগ্রাম ইত্যাদি)</option>
                  <option value="union_parishad">ইউনিয়ন পরিষদ (পল্লী এলাকা)</option>
                </select>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-emerald-200 dark:border-emerald-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">{language === 'bn' ? 'আনুমানিক সরকারি ফি' : 'Estimated License Fee'}</span>
                <span className="text-lg font-bold text-emerald-700 dark:text-emerald-400">{smeFeeEstimate.totalBn}</span>
              </div>
              <div>
                <span className="text-slate-500 block">{language === 'bn' ? 'সাইনবোর্ড ট্যাক্স' : 'Signboard Tax'}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{smeFeeEstimate.signboardTaxBn}</span>
              </div>
              <div>
                <span className="text-slate-500 block">{language === 'bn' ? 'মেয়াদ' : 'Validity'}</span>
                <span className="font-medium text-slate-800 dark:text-slate-200">{smeFeeEstimate.validity}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {smeList.map((g) => (
              <div
                key={g.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{g.titleBn}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{g.summaryBn}</p>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl text-xs space-y-1">
                  <span className="font-bold text-slate-700 dark:text-slate-300 block">ধাপসমূহ:</span>
                  <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-400">
                    {g.stepsBn.slice(0, 3).map((st, idx) => (
                      <li key={idx} className="line-clamp-2">{st}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex justify-end">
                  <a
                    href={g.officialPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-emerald-600 font-bold hover:underline"
                  >
                    <span>{language === 'bn' ? 'অফিসিয়াল পোর্টাল' : 'Official Portal'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 13. LOST & FOUND MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'lostfound' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-amber-500" />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'হারানো ও প্রাপ্তি ডেস্ক + অনলাইন জিডি (GD) গাইড' : 'Lost & Found Desk & Online GD Guide'}
                </h2>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'জাতীয় পরিচয়পত্র, পাসপোর্ট বা পরীক্ষার সনদ হারিয়ে গেলে থানায় অনলাইন জিডি করার পূর্ণাঙ্গ পদ্ধতি ও নোটিশ বোর্ড।'
                  : 'Report lost IDs and certificates, search matched records, and follow police online GD procedures.'}
              </p>
            </div>
            <a
              href="https://gd.police.gov.bd/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition shadow-sm shrink-0"
            >
              <span>{language === 'bn' ? 'অনলাইন জিডি পোর্টাল' : 'Online GD Portal'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lnfList.map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-bold ${
                      item.reportType === 'lost'
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    }`}
                  >
                    {item.reportType === 'lost' ? 'হারিয়ে গেছে' : 'কুড়িয়ে পাওয়া গেছে'}
                  </span>
                  <span className="font-mono text-slate-500">{item.tokenNumber}</span>
                </div>

                <h3 className="font-bold text-base text-slate-900 dark:text-white">{item.titleBn}</h3>
                <div className="text-xs text-slate-500">
                  {item.districtNameBn} · {item.upazilaNameBn} · {item.incidentLocationBn}
                </div>

                <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl text-xs space-y-1">
                  <div>
                    <span className="text-slate-500">শনাক্তকারী: </span>
                    <strong className="font-mono text-slate-800 dark:text-slate-200">{item.maskedIdentifier}</strong>
                  </div>
                  {item.gdNumber && (
                    <div>
                      <span className="text-slate-500">জিডি রেফারেন্স: </span>
                      <span className="font-semibold text-emerald-600">{item.gdNumber} ({item.thanaNameBn})</span>
                    </div>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 italic">{item.descriptionBn}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 14. DOCUMENT TOOLS MODULE */}
      {/* ==================================================================== */}
      {activeModule === 'doctools' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Camera className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'সরকারি চাকরির ছবি ও স্বাক্ষর রিসাইজার (৩০০ × ৩০০ ও ৩০০ × ৮০)' : 'BD Gov Job Photo & Signature Resizer'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'টেলিটক ও বাংলাদেশ সরকারি কর্ম কমিশন (BPSC) নিয়োগে প্রয়োজনীয় ছবির আকার (৩০০x৩০০ px, max 100KB) এবং স্বাক্ষর (৩০০x৮০ px, max 60KB) ব্রাউজারেই রূপান্তর করুন।'
                : '100% private client-side canvas processing. Your photo is processed on your device and never uploaded to any server.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'সরকারি মাপের প্রিসেট নির্বাচন করুন' : 'Select Target Preset'}
                </label>
                <div className="space-y-2">
                  {superPlatformService.getDocumentPresets().map((prs) => (
                    <label
                      key={prs.id}
                      className={`flex items-start gap-2.5 p-3 rounded-xl border cursor-pointer transition ${
                        selectedToolPreset === prs.id
                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-semibold'
                          : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="preset"
                        checked={selectedToolPreset === prs.id}
                        onChange={() => {
                          setSelectedToolPreset(prs.id);
                          if (uploadedImageSrc) processImagePreset(uploadedImageSrc, prs.id);
                        }}
                        className="mt-0.5 text-emerald-600"
                      />
                      <div>
                        <span className="block font-bold">{prs.nameBn}</span>
                        <span className="text-[11px] text-slate-500">{prs.purposeBn}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'ছবি নির্বাচন করুন (JPG / PNG)' : 'Upload Original Photo'}
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="w-full text-xs text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100 cursor-pointer"
                />
              </div>
            </div>

            <div className="flex flex-col items-center justify-center p-6 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
              {processedCanvasUrl ? (
                <div className="space-y-4 text-center">
                  <div className="inline-block p-2 bg-white rounded-xl shadow-md border border-slate-200">
                    <img
                      src={processedCanvasUrl}
                      alt="Processed Output"
                      className="max-h-56 object-contain rounded"
                    />
                  </div>
                  <div className="text-xs text-emerald-700 font-semibold">
                    {language === 'bn' ? 'সঠিক মাপে প্রস্তুত করা হয়েছে!' : 'Formatted Successfully!'}
                  </div>
                  <a
                    href={processedCanvasUrl}
                    download="onebd_teletalk_formatted.jpg"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
                  >
                    <Download className="w-4 h-4" />
                    <span>{language === 'bn' ? 'ডাউনলোড করুন (JPG)' : 'Download Resized Image'}</span>
                  </a>
                </div>
              ) : (
                <div className="text-center text-slate-400 space-y-2">
                  <Camera className="w-8 h-8 mx-auto text-slate-300" />
                  <p className="text-xs">
                    {language === 'bn'
                      ? 'বামপাশ থেকে ছবি আপলোড করলে এখানে প্রস্তুত রূপটি দেখতে পাবেন।'
                      : 'Upload an image from the left panel to preview the formatted output.'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 15. DATA INTELLIGENCE & DOCUMENT FORMAT VALIDATOR */}
      {/* ==================================================================== */}
      {activeModule === 'dataintel' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'ডাটা ইন্টেলিজেন্স ও জাতীয় ডকুমেন্ট ফরম্যাট ভেলিডেটর' : 'Data Intelligence & Format Validator'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? '১০/১৭ ডিজিটের এনআইডি, ১৭ ডিজিটের জন্মনিবন্ধন, ই-পাসপোর্ট এবং ১২ ডিজিটের ই-টিআইএন নম্বরের অফিসিয়াল গঠন ও অ্যালগরিদম যাচাই করুন।'
                : 'Interactive regex verification, checksum algorithms, and security watermark rules for Bangladesh citizen documents.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="space-y-4 text-xs">
              <div>
                <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'ডকুমেন্টের ধরন' : 'Document Type'}
                </label>
                <select
                  value={valDocType}
                  onChange={(e) => setValDocType(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 font-medium"
                >
                  <option value="nid_smart">জাতীয় পরিচয়পত্র (১০ ডিজিটের স্মার্ট কার্ড)</option>
                  <option value="birth_certificate">১৭ ডিজিটের ডিজিটাল জন্ম নিবন্ধন (BRN)</option>
                  <option value="passport">ই-পাসপোর্ট নম্বর (E + ৮ সংখ্যা)</option>
                  <option value="tin_certificate">১২ ডিজিটের ই-টিআইএন নম্বর</option>
                </select>
              </div>

              <div>
                <label className="font-bold block mb-1 text-slate-700 dark:text-slate-300">
                  {language === 'bn' ? 'নম্বর লিখুন' : 'Enter Number'}
                </label>
                <input
                  type="text"
                  placeholder="উদা: 8294719203"
                  value={valDocNumber}
                  onChange={(e) => setValDocNumber(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 font-mono text-sm"
                />
              </div>

              {valDocNumber && (
                <div
                  className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                    validationResult.isValid
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 text-emerald-900 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  {validationResult.isValid ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold block">
                      {validationResult.isValid
                        ? language === 'bn' ? 'সঠিক ফরম্যাট!' : 'Valid Format!'
                        : language === 'bn' ? 'ফরম্যাট ত্রুটি!' : 'Format Error!'}
                    </span>
                    <span>{language === 'bn' ? validationResult.messageBn : validationResult.messageEn}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 text-xs">
              <h3 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
                {language === 'bn' ? 'অফিসিয়াল নিরাপত্তা বৈশিষ্ট্য ও নিয়মাবলী' : 'Security Standards & Watermark Rules'}
              </h3>
              {intelligenceRules.map((rule) => (
                <div
                  key={rule.id}
                  className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-1"
                >
                  <span className="font-bold text-slate-800 dark:text-slate-200 block">{rule.documentTypeBn}</span>
                  <p className="text-[11px] text-slate-500">{rule.formatDescriptionBn}</p>
                  <div className="text-[10px] text-emerald-600 font-mono">নমুনা: {rule.sampleValid}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* 16. SUPPORT TICKET & CITIZEN DESK */}
      {/* ==================================================================== */}
      {activeModule === 'support' && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <LifeBuoy className="w-5 h-5 text-emerald-600" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {language === 'bn' ? 'ওয়ানবিডি নাগরিক সাপোর্ট ডেস্ক ও হেল্পলাইন' : 'Citizen Support Desk'}
              </h2>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              {language === 'bn'
                ? 'তথ্যগত সংশোধন, নষ্ট লিংক রিপোর্ট কিংবা সরকারি সেবা সংক্রান্ত পরামর্শের জন্য সাপোর্ট টিকেট তৈরি করুন।'
                : 'Submit inquiry tickets for broken links, data correction, or service assistance.'}
            </p>
          </div>

          <div className="max-w-xl mx-auto bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            {ticketSuccess && (
              <div className="bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-800 p-4 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <span className="font-bold text-emerald-900 dark:text-emerald-200 block">
                      {language === 'bn' ? 'সাপোর্ট টিকেট সফলভাবে তৈরি হয়েছে!' : 'Support Ticket Logged!'}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400">
                      টিকেট আইডি: <strong>{ticketSuccess}</strong>
                    </span>
                  </div>
                </div>
                <button onClick={() => setTicketSuccess(null)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <form onSubmit={handleSubmitTicket} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold block mb-1">{language === 'bn' ? 'আপনার নাম' : 'Full Name'}</label>
                  <input
                    type="text"
                    required
                    placeholder="মো: মেহেদী হাসান"
                    value={ticketName}
                    onChange={(e) => setTicketName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                  />
                </div>
                <div>
                  <label className="font-semibold block mb-1">{language === 'bn' ? 'ইমেইল' : 'Email'}</label>
                  <input
                    type="email"
                    required
                    placeholder="example@mail.com"
                    value={ticketEmail}
                    onChange={(e) => setTicketEmail(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold block mb-1">{language === 'bn' ? 'বিষয়' : 'Subject'}</label>
                <input
                  type="text"
                  required
                  placeholder="উদা: ড্রাইভিং লাইসেন্স তথ্য সংশোধন সংক্রান্ত"
                  value={ticketSubject}
                  onChange={(e) => setTicketSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">{language === 'bn' ? 'বার্তা' : 'Message'}</label>
                <textarea
                  required
                  rows={4}
                  placeholder="আপনার জিজ্ঞাসা বা অভিযোগের বিস্তারিত লিখুন..."
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition shadow-md"
              >
                {language === 'bn' ? 'টিকেট দাখিল করুন' : 'Submit Ticket'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
