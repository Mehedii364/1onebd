import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  AlertCircle,
  Building,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Copy,
  Download,
  Edit,
  ExternalLink,
  Eye,
  FileCode2,
  FileSpreadsheet,
  FileText,
  Filter,
  Globe,
  HelpCircle,
  History,
  KeyRound,
  Layers,
  Lock,
  MapPin,
  Maximize2,
  Navigation,
  Phone,
  PhoneCall,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Tag,
  Trash2,
  Upload,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import { locationService } from '../services/administrativeLocationService';
import { POLICE_STATION_CONTACTS, PoliceStationContact } from '../data/policeDirectoryData';
import {
  AdminRole,
  AdministrativeLocation,
  AdminType,
  LocationAuditLog,
  VerificationStatus,
} from '../types/location';
import { Language } from '../types';

interface AdministrativeLocationDatabaseProps {
  language: Language;
  onNavigateToPolice?: (searchQuery?: string) => void;
  onNavigateToCivic?: (locationContext?: { districtBn?: string; upazilaBn?: string; landmarkBn?: string }) => void;
}

export const AdministrativeLocationDatabase: React.FC<AdministrativeLocationDatabaseProps> = ({
  language,
  onNavigateToPolice,
  onNavigateToCivic,
}) => {
  // Navigation Tabs inside Location Module
  const [activeTab, setActiveTab] = useState<'explorer' | 'admin' | 'schema'>('explorer');

  // Locations state
  const [locations, setLocations] = useState<AdministrativeLocation[]>(() =>
    locationService.getAll(true)
  );

  // Cascading Selector States
  const [selectedDivId, setSelectedDivId] = useState<string>('div-30'); // Default to Dhaka
  const [selectedDistId, setSelectedDistId] = useState<string>('dist-3033'); // Default to Gazipur
  const [selectedSubId, setSelectedSubId] = useState<string>('upz-3033-02'); // Default to Kaliakair
  const [selectedLeafId, setSelectedLeafId] = useState<string>('up-upz-3033-02-01'); // Default to Mouchak/Sadar

  // Filtering & Search
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [typeFilter, setTypeFilter] = useState<AdminType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'card' | 'table'>('card');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(24);

  // Selected Detail Location
  const [detailLocation, setDetailLocation] = useState<AdministrativeLocation | null>(null);

  // Admin Auth & Role
  const [currentRole, setCurrentRole] = useState<AdminRole>('viewer');
  const [authPinInput, setAuthPinInput] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [showAuthModal, setShowAuthModal] = useState<boolean>(false);
  const [targetRoleToAuth, setTargetRoleToAuth] = useState<AdminRole>('editor');

  // Form Modal States (Add / Edit)
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [editingLocation, setEditingLocation] = useState<AdministrativeLocation | null>(null);

  // Form Fields
  const [formNameBn, setFormNameBn] = useState<string>('');
  const [formNameEn, setFormNameEn] = useState<string>('');
  const [formAdminType, setFormAdminType] = useState<AdminType>('union_parishad');
  const [formParentId, setFormParentId] = useState<string>('');
  const [formBbsGeocode, setFormBbsGeocode] = useState<string>('');
  const [formPostalCode, setFormPostalCode] = useState<string>('');
  const [formHeadquartersBn, setFormHeadquartersBn] = useState<string>('');
  const [formLat, setFormLat] = useState<string>('');
  const [formLng, setFormLng] = useState<string>('');
  const [formArea, setFormArea] = useState<string>('');
  const [formPopulation, setFormPopulation] = useState<string>('');
  const [formWebsite, setFormWebsite] = useState<string>('');
  const [formChairmanBn, setFormChairmanBn] = useState<string>('');
  const [formContact, setFormContact] = useState<string>('');
  const [formSource, setFormSource] = useState<string>('বাংলাদেশ জাতীয় তথ্য বাতায়ন');
  const [formVerificationStatus, setFormVerificationStatus] =
    useState<VerificationStatus>('verified');
  const [formError, setFormError] = useState<string>('');
  const [formSuccess, setFormSuccess] = useState<string>('');

  // Import State
  const [importJsonText, setImportJsonText] = useState<string>('');
  const [importReport, setImportReport] = useState<{
    success?: boolean;
    imported?: number;
    skipped?: number;
    errors?: string[];
  } | null>(null);

  // Copied state
  const [copiedCoords, setCopiedCoords] = useState<boolean>(false);
  const [copiedSql, setCopiedSql] = useState<boolean>(false);

  // Audit Logs
  const [auditLogs, setAuditLogs] = useState<LocationAuditLog[]>(() =>
    locationService.getAuditLogs()
  );

  const divisionSelectId = useId();
  const districtSelectId = useId();
  const subDistrictSelectId = useId();
  const leafSelectId = useId();
  const typeFilterSelectId = useId();
  const statusFilterSelectId = useId();
  const authPinInputId = useId();
  const formAdminTypeSelectId = useId();
  const formParentSelectId = useId();
  const formStatusSelectId = useId();

  // Refresh lists
  const reloadData = () => {
    setLocations(locationService.getAll(true));
    setAuditLogs(locationService.getAuditLogs());
  };

  // Hierarchy Lists for Cascading Selectors
  const allDivisions = locations.filter((l) => l.adminType === 'division' && l.isActive);
  const districtsOfSelectedDiv = locations.filter(
    (l) => l.adminType === 'district' && l.parentId === selectedDivId && l.isActive
  );
  const subDistrictsOfSelectedDist = locations.filter(
    (l) =>
      ['upazila', 'city_corporation', 'municipality'].includes(l.adminType) &&
      l.parentId === selectedDistId &&
      l.isActive
  );
  const leafOfSelectedSub = locations.filter(
    (l) =>
      ['union_parishad', 'thana', 'ward'].includes(l.adminType) &&
      l.parentId === selectedSubId &&
      l.isActive
  );

  // Active breadcrumb target
  const activeFocusLocationId =
    selectedLeafId || selectedSubId || selectedDistId || selectedDivId;
  const currentBreadcrumbs = locationService.getBreadcrumbs(activeFocusLocationId);

  // Selected Location Context & Police Contact
  const activeSelectedLocation = locations.find((l) => l.id === activeFocusLocationId);
  const selectedDistObj = locations.find((l) => l.id === selectedDistId);
  const selectedSubObj = locations.find((l) => l.id === selectedSubId);
  const selectedLeafObj = locations.find((l) => l.id === selectedLeafId);

  const matchedPoliceContact = useMemo<PoliceStationContact | null>(() => {
    if (!selectedSubObj && !selectedDistObj) return null;
    const subNameBn = selectedSubObj?.nameBn.trim().toLowerCase() || '';
    const subNameEn = selectedSubObj?.nameEn.trim().toLowerCase() || '';
    const distNameBn = selectedDistObj?.nameBn.trim().toLowerCase() || '';

    // First try to match thana/upazila name
    let found = POLICE_STATION_CONTACTS.find((p) => {
      const pStationBn = p.stationBn.toLowerCase();
      const pStationEn = p.stationEn.toLowerCase();
      return (
        (subNameBn && (pStationBn.includes(subNameBn) || subNameBn.includes(pStationBn))) ||
        (subNameEn && (pStationEn.includes(subNameEn) || subNameEn.includes(pStationEn)))
      );
    });

    // If not found, match by district name
    if (!found && distNameBn) {
      found = POLICE_STATION_CONTACTS.find((p) => {
        return (
          p.districtBn.toLowerCase().includes(distNameBn) ||
          distNameBn.includes(p.districtBn.toLowerCase())
        );
      });
    }

    return found || null;
  }, [selectedSubObj, selectedDistObj]);

  // Filtered Locations List
  const filteredList = locationService.searchLocations({
    query: searchQuery,
    adminType: typeFilter,
    divisionId: selectedDivId || undefined,
    districtId: selectedDistId || undefined,
    upazilaId: selectedSubId || undefined,
    verificationStatus: statusFilter,
    includeInactive: currentRole !== 'viewer',
  });

  // Reset page when filter or search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, typeFilter, statusFilter, selectedDivId, selectedDistId, selectedSubId]);

  const totalPages = Math.ceil(filteredList.length / itemsPerPage) || 1;
  const paginatedList = useMemo(() => {
    if (itemsPerPage >= 9999) return filteredList;
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredList.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredList, currentPage, itemsPerPage]);

  // Admin Type Badge Config
  const getTypeBadge = (type: AdminType) => {
    switch (type) {
      case 'division':
        return {
          labelBn: 'বিভাগ',
          labelEn: 'Division',
          color: 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300',
        };
      case 'district':
        return {
          labelBn: 'জেলা',
          labelEn: 'District',
          color: 'bg-blue-100 text-blue-900 border-blue-300 dark:bg-blue-950 dark:text-blue-300',
        };
      case 'upazila':
        return {
          labelBn: 'উপজেলা',
          labelEn: 'Upazila',
          color: 'bg-teal-100 text-teal-900 border-teal-300 dark:bg-teal-950 dark:text-teal-300',
        };
      case 'city_corporation':
        return {
          labelBn: 'সিটি কর্পোরেশন',
          labelEn: 'City Corporation',
          color: 'bg-purple-100 text-purple-900 border-purple-300 dark:bg-purple-950 dark:text-purple-300',
        };
      case 'municipality':
        return {
          labelBn: 'পৌরসভা',
          labelEn: 'Municipality',
          color: 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950 dark:text-amber-300',
        };
      case 'thana':
        return {
          labelBn: 'থানা',
          labelEn: 'Thana (Police)',
          color: 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-950 dark:text-indigo-300',
        };
      case 'union_parishad':
        return {
          labelBn: 'ইউনিয়ন পরিষদ',
          labelEn: 'Union Parishad',
          color: 'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950 dark:text-sky-300',
        };
      case 'ward':
        return {
          labelBn: 'ওয়ার্ড / গ্রাম',
          labelEn: 'Ward / Locality',
          color: 'bg-slate-100 text-slate-900 border-slate-300 dark:bg-slate-800 dark:text-slate-300',
        };
      default:
        return {
          labelBn: type,
          labelEn: type,
          color: 'bg-slate-100 text-slate-800',
        };
    }
  };

  // Role Authentication Handle
  const handleAuthenticate = () => {
    if (targetRoleToAuth === 'admin' && authPinInput === '@M3H3D4mhd#$') {
      setCurrentRole('admin');
      setShowAuthModal(false);
      setAuthError('');
      setAuthPinInput('');
    } else if (targetRoleToAuth === 'editor' && authPinInput === '#NOTing364$@') {
      setCurrentRole('editor');
      setShowAuthModal(false);
      setAuthError('');
      setAuthPinInput('');
    } else {
      setAuthError(language === 'bn' ? 'ভুল পাসওয়ার্ড! সঠিক পাসওয়ার্ড প্রদান করুন।' : 'Invalid password! Please provide correct credentials.');
    }
  };

  // Open Form for Adding New Record
  const handleOpenAddForm = () => {
    setEditingLocation(null);
    setFormNameBn('');
    setFormNameEn('');
    setFormAdminType('union_parishad');
    setFormParentId(selectedSubId || selectedDistId || 'div-30');
    setFormBbsGeocode('');
    setFormPostalCode('');
    setFormHeadquartersBn('');
    setFormLat('');
    setFormLng('');
    setFormArea('');
    setFormPopulation('');
    setFormWebsite('');
    setFormChairmanBn('');
    setFormContact('');
    setFormSource('বাংলাদেশ জাতীয় তথ্য বাতায়ন');
    setFormVerificationStatus('verified');
    setFormError('');
    setFormSuccess('');
    setIsFormModalOpen(true);
  };

  // Open Form for Editing Existing Record
  const handleOpenEditForm = (loc: AdministrativeLocation) => {
    setEditingLocation(loc);
    setFormNameBn(loc.nameBn);
    setFormNameEn(loc.nameEn);
    setFormAdminType(loc.adminType);
    setFormParentId(loc.parentId || '');
    setFormBbsGeocode(loc.bbsGeocode || '');
    setFormPostalCode(loc.postalCode || '');
    setFormHeadquartersBn(loc.headquartersBn || '');
    setFormLat(loc.lat ? String(loc.lat) : '');
    setFormLng(loc.lng ? String(loc.lng) : '');
    setFormArea(loc.areaSqKm ? String(loc.areaSqKm) : '');
    setFormPopulation(loc.population2022 ? String(loc.population2022) : '');
    setFormWebsite(loc.officialWebsite || '');
    setFormChairmanBn(loc.chairmanOrAdminBn || '');
    setFormContact(loc.contactNumber || '');
    setFormSource(loc.source);
    setFormVerificationStatus(loc.verificationStatus);
    setFormError('');
    setFormSuccess('');
    setIsFormModalOpen(true);
  };

  // Submit Add or Edit Form
  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setFormSuccess('');

    if (!formNameBn.trim() || !formNameEn.trim()) {
      setFormError(language === 'bn' ? 'বাংলা এবং ইংরেজি উভয় নাম আবশ্যক।' : 'Both Bangla and English names are required.');
      return;
    }

    const payload = {
      parentId: formParentId || null,
      nameBn: formNameBn.trim(),
      nameEn: formNameEn.trim(),
      adminType: formAdminType,
      bbsGeocode: formBbsGeocode.trim() || undefined,
      postalCode: formPostalCode.trim() || undefined,
      headquartersBn: formHeadquartersBn.trim() || undefined,
      lat: formLat ? parseFloat(formLat) : undefined,
      lng: formLng ? parseFloat(formLng) : undefined,
      areaSqKm: formArea ? parseFloat(formArea) : undefined,
      population2022: formPopulation ? parseInt(formPopulation, 10) : undefined,
      officialWebsite: formWebsite.trim() || undefined,
      chairmanOrAdminBn: formChairmanBn.trim() || undefined,
      contactNumber: formContact.trim() || undefined,
      source: formSource.trim() || 'বাংলাদেশ জাতীয় তথ্য বাতায়ন',
      verificationStatus: formVerificationStatus,
      isActive: editingLocation ? editingLocation.isActive : true,
    };

    const actor = {
      role: currentRole,
      name: currentRole === 'admin' ? 'Mehedi364 (Admin)' : 'Verified Editor',
    };

    if (editingLocation) {
      const res = locationService.updateLocation(editingLocation.id, payload, actor);
      if (!res.success) {
        setFormError(res.error || 'Failed to update');
        return;
      }
      setFormSuccess(language === 'bn' ? 'লোকেশন সফলভাবে হালনাগাদ করা হয়েছে!' : 'Location updated successfully!');
    } else {
      const res = locationService.createLocation(payload, actor);
      if (!res.success) {
        setFormError(res.error || 'Failed to create');
        return;
      }
      setFormSuccess(language === 'bn' ? 'নতুন লোকেশন সফলভাবে ডাটাবেজে অন্তর্ভুক্ত হয়েছে!' : 'New location added successfully!');
    }

    reloadData();
    setTimeout(() => {
      setIsFormModalOpen(false);
    }, 1200);
  };

  // Toggle Active/Inactive
  const handleToggleActive = (id: string) => {
    const actor = {
      role: currentRole,
      name: currentRole === 'admin' ? 'Mehedi364 (Admin)' : 'Authorized Editor',
    };
    const res = locationService.toggleActiveStatus(id, actor);
    if (!res.success) {
      alert(res.error);
      return;
    }
    reloadData();
  };

  // Handle JSON Import
  const handleExecuteImport = () => {
    try {
      const parsed = JSON.parse(importJsonText);
      const records = Array.isArray(parsed) ? parsed : [parsed];
      const actor = {
        role: currentRole,
        name: 'Mehedi364 (Admin Batch Import)',
      };
      const res = locationService.importLocations(records, actor);
      setImportReport({
        success: res.success,
        imported: res.importedCount,
        skipped: res.skippedCount,
        errors: res.errors,
      });
      reloadData();
    } catch {
      setImportReport({
        success: false,
        imported: 0,
        skipped: 0,
        errors: ['ভুল JSON ফরম্যাট! অনুগ্রহ করে বৈধ JSON অ্যারে প্রদান করুন।'],
      });
    }
  };

  // Export JSON
  const handleExportJSON = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(locations, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'bangladesh_administrative_locations.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6">
      {/* Module Title Header Banner */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">
              <span>{language === 'bn' ? 'বাংলাদেশ প্রশাসনিক কাঠামো ও জিওগ্রাফিক ডাটাবেজ' : 'Administrative Geography Database'}</span>
              <span>·</span>
              <span>{language === 'bn' ? '৮ বিভাগ · ৬৪ জেলা · ৪৯৫ উপজেলা · ৪৫৭১ ইউনিয়ন পরিষদ · মোট জনসংখ্যা ১৬.৯৮ কোটি (শুমারি)' : '8 Div · 64 Dist · 495 Upazila · 4571 Unions · Population 16.98 Cr (Census)'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
              {language === 'bn' ? 'বাংলাদেশ পূর্ণাঙ্গ প্রশাসনিক লোকেশন ডাটাবেজ ও হায়ারার্কি' : 'Bangladesh Administrative Location Hierarchy & Database'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl leading-relaxed">
              {language === 'bn'
                ? 'বিভাগ, জেলা, উপজেলা, থানা, সিটি কর্পোরেশন, পৌরসভা, ইউনিয়ন পরিষদ ও ওয়ার্ডসমূহের সঠিক প্রশাসনিক শ্রেণিবিন্যাস, বিবিএস জিওকোড এবং সরকারি পোর্টাল লিংক।'
                : 'Normalized, hierarchical directory of Bangladesh administrative entities with BBS geocodes, demographic stats, official portals, and audit trails.'}
            </p>
          </div>

          {/* Role Status & Actions */}
          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="https://bbs.gov.bd/pages/static-pages/6922e073933eb65569e27220"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 text-xs font-bold hover:bg-emerald-100 transition shadow-sm"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600" />
              <span>{language === 'bn' ? 'BBS জনশুমারি ২০২২ পোর্টাল' : 'BBS Census 2022 Portal'}</span>
              <ExternalLink className="w-3 h-3 text-emerald-500" />
            </a>

            <div className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex items-center gap-2 text-xs">
              <span className="text-slate-500">{language === 'bn' ? 'ভূমিকা:' : 'Role:'}</span>
              <span className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                {currentRole === 'admin' ? (
                  <ShieldCheck className="w-3.5 h-3.5" />
                ) : currentRole === 'editor' ? (
                  <UserCheck className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
                {currentRole === 'admin' ? 'Super Admin' : currentRole === 'editor' ? 'Editor' : 'Viewer (পাবলিক)'}
              </span>
            </div>

            {currentRole === 'viewer' ? (
              <button
                onClick={() => {
                  setTargetRoleToAuth('editor');
                  setShowAuthModal(true);
                }}
                className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'অ্যাডমিন লগইন' : 'Admin Login'}</span>
              </button>
            ) : (
              <button
                onClick={() => setCurrentRole('viewer')}
                className="px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold hover:bg-slate-300 transition"
              >
                {language === 'bn' ? 'লগআউট' : 'Logout'}
              </button>
            )}
          </div>
        </div>

        {/* 3 Main Tab Buttons */}
        <div className="mt-6 flex items-center gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('explorer')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'explorer'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>{language === 'bn' ? 'প্রশাসনিক হায়ারার্কি ও অনুসন্ধান' : 'Hierarchy & Search'}</span>
          </button>

          <button
            onClick={() => setActiveTab('admin')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'admin'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>{language === 'bn' ? 'অ্যাডমিন প্যানেল ও অডিট লগ' : 'Admin & Audit Trail'}</span>
            {currentRole !== 'viewer' && (
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('schema')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              activeTab === 'schema'
                ? 'bg-[#006A4E] text-white shadow-sm'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
            }`}
          >
            <FileCode2 className="w-4 h-4" />
            <span>{language === 'bn' ? 'ডাটাবেজ স্কিমা ও মাইগ্রেশন (MySQL)' : 'Database Schema & SQL'}</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: HIERARCHY EXPLORER & CASCADING SELECTORS */}
      {/* ========================================================================= */}
      {activeTab === 'explorer' && (
        <div className="space-y-6">
          {/* Statutory National Administrative Structure Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 text-xs">
            <button
              type="button"
              onClick={() => {
                setTypeFilter('division');
                setSelectedDivId('');
                setSelectedDistId('');
                setSelectedSubId('');
                setSelectedLeafId('');
              }}
              className={`text-left p-3.5 rounded-2xl border transition-all ${
                typeFilter === 'division' && !selectedDivId
                  ? 'bg-emerald-500/15 border-emerald-500 dark:bg-emerald-950/60 shadow-sm ring-2 ring-emerald-500/40'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-emerald-400'
              }`}
            >
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
                <span className="text-[11px] font-bold">{language === 'bn' ? 'মোট বিভাগ' : 'Divisions'}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white">৮ টি</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{language === 'bn' ? 'ক্লিক করে ফিল্টার' : 'Click to filter'}</div>
            </button>

            <button
              type="button"
              onClick={() => {
                setTypeFilter('district');
                setSelectedDivId('');
                setSelectedDistId('');
                setSelectedSubId('');
                setSelectedLeafId('');
              }}
              className={`text-left p-3.5 rounded-2xl border transition-all ${
                typeFilter === 'district' && !selectedDistId
                  ? 'bg-blue-500/15 border-blue-500 dark:bg-blue-950/60 shadow-sm ring-2 ring-blue-500/40'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-400'
              }`}
            >
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
                <span className="text-[11px] font-bold">{language === 'bn' ? 'প্রশাসনিক জেলা' : 'Districts'}</span>
                <span className="w-2 h-2 rounded-full bg-blue-500" />
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white">৬৪ টি</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{language === 'bn' ? 'ক্লিক করে ফিল্টার' : 'Click to filter'}</div>
            </button>

            <button
              type="button"
              onClick={() => {
                setTypeFilter('upazila');
                setSelectedDivId('');
                setSelectedDistId('');
                setSelectedSubId('');
                setSelectedLeafId('');
              }}
              className={`text-left p-3.5 rounded-2xl border transition-all ${
                typeFilter === 'upazila' && !selectedSubId
                  ? 'bg-teal-500/15 border-teal-500 dark:bg-teal-950/60 shadow-sm ring-2 ring-teal-500/40'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-teal-400'
              }`}
            >
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
                <span className="text-[11px] font-bold">{language === 'bn' ? 'উপজেলা' : 'Upazilas'}</span>
                <span className="w-2 h-2 rounded-full bg-teal-500" />
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white">৪৯৫ টি</div>
              <div className="text-[10px] text-slate-400 mt-0.5">{language === 'bn' ? 'ক্লিক করে ফিল্টার' : 'Click to filter'}</div>
            </button>

            <button
              type="button"
              onClick={() => {
                setTypeFilter('union_parishad');
                setSelectedDivId('');
                setSelectedDistId('');
                setSelectedSubId('');
                setSelectedLeafId('');
              }}
              className={`text-left p-3.5 rounded-2xl border transition-all ${
                typeFilter === 'union_parishad'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md ring-2 ring-emerald-400'
                  : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 hover:border-emerald-500'
              }`}
            >
              <div className="flex items-center justify-between text-emerald-800 dark:text-emerald-300 mb-1">
                <span className="text-[11px] font-black">{language === 'bn' ? 'ইউনিয়ন পরিষদ (সকল)' : 'All Union Parishads'}</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
              <div className={`text-xl font-black ${typeFilter === 'union_parishad' ? 'text-white' : 'text-emerald-900 dark:text-emerald-200'}`}>৪,৫৭১ টি</div>
              <div className={`text-[10px] ${typeFilter === 'union_parishad' ? 'text-emerald-100' : 'text-emerald-700 dark:text-emerald-400'} mt-0.5`}>
                {language === 'bn' ? 'সকল ইউনিয়ন দেখুন' : 'Explore all unions'}
              </div>
            </button>

            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 col-span-2 sm:col-span-1">
              <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-1">
                <span className="text-[11px] font-bold">{language === 'bn' ? 'মোট জনসংখ্যা (শুমারি)' : 'Population (Census)'}</span>
                <span className="w-2 h-2 rounded-full bg-purple-500" />
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white">১৬.৯৮ কোটি</div>
              <div className="text-[10px] text-slate-400 mt-0.5">BBS আদমশুমারি ২০২২</div>
            </div>
          </div>

          {/* Cascading Location Selectors Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Compass className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'ক্যাসকেডিং লোকেশন সিলেক্টর (ধাপ অনুসারে নির্বাচন)' : 'Cascading Location Selectors'}</span>
              </h3>

              <button
                onClick={() => {
                  setSelectedDivId('');
                  setSelectedDistId('');
                  setSelectedSubId('');
                  setSelectedLeafId('');
                }}
                className="text-xs text-slate-500 hover:text-emerald-600 flex items-center gap-1 font-semibold transition"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{language === 'bn' ? 'রিসেট' : 'Reset'}</span>
              </button>
            </div>

            {/* Cascading 4 Dropdowns Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              {/* 1. Division Dropdown */}
              <div>
                <label htmlFor={divisionSelectId} className="block text-slate-500 font-semibold mb-1">
                  {language === 'bn' ? '১. বিভাগ (Division)' : '1. Division'}
                </label>
                <select
                  id={divisionSelectId}
                  value={selectedDivId}
                  onChange={(e) => {
                    const newDiv = e.target.value;
                    setSelectedDivId(newDiv);
                    setSelectedDistId('');
                    setSelectedSubId('');
                    setSelectedLeafId('');
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="">{language === 'bn' ? '-- বিভাগ নির্বাচন করুন --' : '-- Select Division --'}</option>
                  {allDivisions.map((d) => (
                    <option key={d.id} value={d.id}>
                      {language === 'bn' ? d.nameBn : d.nameEn} ({d.bbsGeocode})
                    </option>
                  ))}
                </select>
              </div>

              {/* 2. District Dropdown */}
              <div>
                <label htmlFor={districtSelectId} className="block text-slate-500 font-semibold mb-1">
                  {language === 'bn' ? '২. জেলা (District)' : '2. District'}
                </label>
                <select
                  id={districtSelectId}
                  value={selectedDistId}
                  disabled={!selectedDivId}
                  onChange={(e) => {
                    const newDist = e.target.value;
                    setSelectedDistId(newDist);
                    setSelectedSubId('');
                    setSelectedLeafId('');
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:opacity-50"
                >
                  <option value="">{language === 'bn' ? '-- জেলা নির্বাচন করুন --' : '-- Select District --'}</option>
                  {districtsOfSelectedDiv.map((dist) => (
                    <option key={dist.id} value={dist.id}>
                      {language === 'bn' ? dist.nameBn : dist.nameEn} {language === 'bn' ? 'জেলা' : ''} ({dist.bbsGeocode})
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Upazila / Pourashava / City Corp Dropdown */}
              <div>
                <label htmlFor={subDistrictSelectId} className="block text-slate-500 font-semibold mb-1">
                  {language === 'bn' ? '৩. উপজেলা / পৌরসভা / সিটি কর্পোরেশন' : '3. Upazila / City / Pourashava'}
                </label>
                <select
                  id={subDistrictSelectId}
                  value={selectedSubId}
                  disabled={!selectedDistId}
                  onChange={(e) => {
                    const newSub = e.target.value;
                    setSelectedSubId(newSub);
                    setSelectedLeafId('');
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:opacity-50"
                >
                  <option value="">{language === 'bn' ? '-- উপজেলা/পৌরসভা নির্বাচন করুন --' : '-- Select Local Unit --'}</option>
                  {subDistrictsOfSelectedDist.map((sub) => (
                    <option key={sub.id} value={sub.id}>
                      {language === 'bn' ? sub.nameBn : sub.nameEn} [{getTypeBadge(sub.adminType).labelBn}]
                    </option>
                  ))}
                </select>
              </div>

              {/* 4. Union Parishad / Thana / Ward Dropdown */}
              <div>
                <label htmlFor={leafSelectId} className="block text-slate-500 font-semibold mb-1">
                  {language === 'bn' ? '৪. ইউনিয়ন পরিষদ / থানা / ওয়ার্ড' : '4. Union Parishad / Thana / Ward'}
                </label>
                <select
                  id={leafSelectId}
                  value={selectedLeafId}
                  disabled={!selectedSubId}
                  onChange={(e) => setSelectedLeafId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:opacity-50"
                >
                  <option value="">{language === 'bn' ? '-- ইউনিয়ন/ওয়ার্ড নির্বাচন করুন --' : '-- Select Union/Ward --'}</option>
                  {leafOfSelectedSub.map((leaf) => (
                    <option key={leaf.id} value={leaf.id}>
                      {language === 'bn' ? leaf.nameBn : leaf.nameEn} [{getTypeBadge(leaf.adminType).labelBn}]
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Live Breadcrumb Navigation Trail */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 flex-wrap text-xs">
              <span className="text-slate-400 font-bold">{language === 'bn' ? 'হায়ারার্কি পথ:' : 'Trail:'}</span>
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300">
                {language === 'bn' ? 'বাংলাদেশ' : 'Bangladesh'}
              </span>

              {currentBreadcrumbs.map((crumb) => (
                <React.Fragment key={crumb.id}>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  <button
                    onClick={() => {
                      const target = locations.find((l) => l.id === crumb.id);
                      if (target) setDetailLocation(target);
                    }}
                    className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-bold hover:bg-emerald-100 transition"
                  >
                    {language === 'bn' ? crumb.nameBn : crumb.nameEn}
                    <span className="ml-1 text-[10px] font-normal opacity-75">
                      ({getTypeBadge(crumb.adminType).labelBn})
                    </span>
                  </button>
                </React.Fragment>
              ))}
            </div>

            {/* Connected Location Action Card (Police OC + Civic Grievance) */}
            {activeSelectedLocation && (
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 rounded-xl p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {language === 'bn' ? activeSelectedLocation.nameBn : activeSelectedLocation.nameEn}
                    </span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getTypeBadge(activeSelectedLocation.adminType).color}`}>
                      {language === 'bn' ? getTypeBadge(activeSelectedLocation.adminType).labelBn : getTypeBadge(activeSelectedLocation.adminType).labelEn}
                    </span>
                    <span className="text-[11px] text-slate-500 font-mono">
                      BBS: {activeSelectedLocation.bbsGeocode}
                    </span>
                  </div>

                  {matchedPoliceContact ? (
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 flex-wrap">
                      <span className="font-semibold text-blue-700 dark:text-blue-400 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />
                        <span>{language === 'bn' ? 'সংশ্লিষ্ট পুলিশ থানা:' : 'Police Station:'} {language === 'bn' ? matchedPoliceContact.stationBn : matchedPoliceContact.stationEn}</span>
                      </span>
                      <span>·</span>
                      <span className="font-semibold">{matchedPoliceContact.designationBn}:</span>
                      <a
                        href={`tel:${matchedPoliceContact.phone}`}
                        className="inline-flex items-center gap-1 font-mono font-bold text-blue-700 dark:text-blue-400 underline hover:text-blue-800"
                        title={language === 'bn' ? 'সরাসরি কল করুন' : 'Direct Call'}
                      >
                        <Phone className="w-3 h-3 text-blue-600" />
                        <span>{matchedPoliceContact.phone}</span>
                      </a>
                    </div>
                  ) : (
                    <div className="text-[11px] text-slate-500">
                      {language === 'bn' ? 'সদরদপ্তর / প্রধান কার্যালয়: ' : 'HQ: '}
                      <span className="font-medium">{activeSelectedLocation.headquartersBn || activeSelectedLocation.nameBn}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0 flex-wrap">
                  {matchedPoliceContact && (
                    <>
                      <a
                        href={`sms:${matchedPoliceContact.phone}`}
                        title={language === 'bn' ? `${matchedPoliceContact.phone} নম্বরে সরাসরি এসএমএস পাঠান` : `Send SMS to ${matchedPoliceContact.phone}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition active:scale-95"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'এসএমএস' : 'SMS'}</span>
                      </a>
                      <a
                        href={`tel:${matchedPoliceContact.phone}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition active:scale-95"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'ওসিকে কল করুন' : 'Call OC'}</span>
                      </a>
                    </>
                  )}

                  {onNavigateToPolice && (
                    <button
                      onClick={() => onNavigateToPolice(matchedPoliceContact?.stationBn || activeSelectedLocation.nameBn)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 hover:bg-blue-100 font-semibold border border-blue-200 dark:border-blue-800 transition"
                    >
                      <Shield className="w-3 h-3" />
                      <span>{language === 'bn' ? 'পুলিশ ডিরেক্টরি' : 'Police Directory'}</span>
                    </button>
                  )}

                  {onNavigateToCivic && (
                    <button
                      onClick={() =>
                        onNavigateToCivic({
                          districtBn: selectedDistObj?.nameBn || activeSelectedLocation.nameBn,
                          upazilaBn: selectedSubObj?.nameBn,
                          landmarkBn: selectedLeafObj?.nameBn,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-sm transition"
                    >
                      <ShieldAlert className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'অভিযোগ দাখিল করুন' : 'File Complaint'}</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Search & Filter Bar */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'bn' ? 'নাম (বাংলা/English), বিবিএস কোড বা সদরদপ্তর খুঁজুন...' : 'Search by Bangla/English name, geocode, or headquarters...'}
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* View Mode & Count */}
              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700 text-xs">
                  <button
                    onClick={() => setViewMode('card')}
                    className={`px-3 py-1 rounded-lg font-bold transition ${
                      viewMode === 'card'
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {language === 'bn' ? 'কার্ড' : 'Cards'}
                  </button>
                  <button
                    onClick={() => setViewMode('table')}
                    className={`px-3 py-1 rounded-lg font-bold transition ${
                      viewMode === 'table'
                        ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {language === 'bn' ? 'টেবিল' : 'Table'}
                  </button>
                </div>

                {currentRole !== 'viewer' && (
                  <button
                    onClick={handleOpenAddForm}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-bold shadow-sm transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'নতুন লোকেশন' : 'Add Location'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Admin Type Pills Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-slate-100 dark:border-slate-800 pt-3 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-400 shrink-0 mr-1" />
              {[
                { id: 'all', labelBn: 'সকল ধরন', labelEn: 'All Types' },
                { id: 'division', labelBn: 'বিভাগ', labelEn: 'Divisions' },
                { id: 'district', labelBn: 'জেলা', labelEn: 'Districts' },
                { id: 'upazila', labelBn: 'উপজেলা', labelEn: 'Upazilas' },
                { id: 'city_corporation', labelBn: 'সিটি কর্পোরেশন', labelEn: 'City Corps' },
                { id: 'municipality', labelBn: 'পৌরসভা', labelEn: 'Municipalities' },
                { id: 'thana', labelBn: 'থানা', labelEn: 'Thanas' },
                { id: 'union_parishad', labelBn: 'ইউনিয়ন পরিষদ', labelEn: 'Unions' },
                { id: 'ward', labelBn: 'ওয়ার্ড / গ্রাম', labelEn: 'Wards' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTypeFilter(t.id as any)}
                  className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition ${
                    typeFilter === t.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {language === 'bn' ? t.labelBn : t.labelEn}
                </button>
              ))}
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex items-center justify-between text-xs text-slate-500 px-1">
            <span>
              {language === 'bn'
                ? `মোট ${filteredList.length} টি প্রশাসনিক লোকেশন পাওয়া গেছে`
                : `Found ${filteredList.length} administrative locations`}
            </span>
          </div>

          {/* CARD VIEW */}
          {viewMode === 'card' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {paginatedList.map((loc) => {
                const typeInfo = getTypeBadge(loc.adminType);
                return (
                  <div
                    key={loc.id}
                    onClick={() => setDetailLocation(loc)}
                    className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-sm hover:shadow-md transition flex flex-col justify-between cursor-pointer group ${
                      loc.isActive
                        ? 'border-slate-200 dark:border-slate-800 hover:border-emerald-500/50'
                        : 'border-red-200 dark:border-red-900/60 opacity-60'
                    }`}
                  >
                    <div>
                      {/* Top Bar: Type + Geocode */}
                      <div className="flex items-start justify-between gap-2">
                        <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md border ${typeInfo.color}`}>
                          {language === 'bn' ? typeInfo.labelBn : typeInfo.labelEn}
                        </span>

                        {loc.bbsGeocode && (
                          <span className="text-[10px] font-mono font-bold text-slate-500 px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
                            BBS: {loc.bbsGeocode}
                          </span>
                        )}
                      </div>

                      {/* Name */}
                      <h4 className="font-extrabold text-base text-slate-900 dark:text-white mt-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                        {language === 'bn' ? loc.nameBn : loc.nameEn}
                        {language === 'bn' && !loc.nameBn.includes(typeInfo.labelBn) ? ` ${typeInfo.labelBn}` : ''}
                      </h4>
                      <p className="text-xs text-slate-400 font-medium">
                        {loc.nameEn} ({loc.adminType})
                      </p>

                      {/* Key details */}
                      <div className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                        {loc.headquartersBn && (
                          <div className="flex items-center gap-1.5 line-clamp-1">
                            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>
                              {language === 'bn' ? loc.headquartersBn : loc.headquartersEn}
                            </span>
                          </div>
                        )}

                        {loc.population2022 && (
                          <div className="flex items-center gap-1.5">
                            <Users className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                            <span>
                              {language === 'bn' ? 'জনসংখ্যা (শুমারি ২২): ' : 'Pop: '}
                              <strong>{loc.population2022.toLocaleString()}</strong>
                            </span>
                          </div>
                        )}

                        {loc.childCount !== undefined && loc.childCount > 0 && (
                          <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold">
                            <Layers className="w-3.5 h-3.5 shrink-0" />
                            <span>
                              {loc.childCount} {language === 'bn' ? 'টি অধীনস্থ প্রশাসনিক ইউনিট' : 'sub-units'}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Status & Inspect Button */}
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 text-[11px]">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        <span className="text-slate-500">
                          {loc.verificationStatus === 'verified'
                            ? (language === 'bn' ? 'যাচাইকৃত' : 'Verified')
                            : (language === 'bn' ? 'সাময়িক' : 'Provisional')}
                        </span>
                      </div>

                      <span className="font-bold text-emerald-700 dark:text-emerald-400 text-xs flex items-center gap-1">
                        <span>{language === 'bn' ? 'বিস্তারিত তথ্য' : 'Inspect'}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* TABLE VIEW */}
          {viewMode === 'table' && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider font-bold">
                    <tr>
                      <th className="p-3.5">{language === 'bn' ? 'নাম (বাংলা ও ইংরেজি)' : 'Name'}</th>
                      <th className="p-3.5">{language === 'bn' ? 'প্রশাসনিক ধরন' : 'Type'}</th>
                      <th className="p-3.5">{language === 'bn' ? 'বিবিএস জিওকোড' : 'BBS Code'}</th>
                      <th className="p-3.5">{language === 'bn' ? 'সদরদপ্তর' : 'HQ'}</th>
                      <th className="p-3.5">{language === 'bn' ? 'জনসংখ্যা' : 'Population'}</th>
                      <th className="p-3.5">{language === 'bn' ? 'স্ট্যাটাস' : 'Status'}</th>
                      <th className="p-3.5 text-right">{language === 'bn' ? 'অ্যাকশন' : 'Action'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {paginatedList.map((loc) => {
                      const typeInfo = getTypeBadge(loc.adminType);
                      return (
                        <tr
                          key={loc.id}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition cursor-pointer"
                          onClick={() => setDetailLocation(loc)}
                        >
                          <td className="p-3.5 font-bold text-slate-900 dark:text-white">
                            <div>{language === 'bn' ? loc.nameBn : loc.nameEn}</div>
                            <div className="text-[10px] text-slate-400 font-normal">{loc.nameEn}</div>
                          </td>
                          <td className="p-3.5">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${typeInfo.color}`}>
                              {language === 'bn' ? typeInfo.labelBn : typeInfo.labelEn}
                            </span>
                          </td>
                          <td className="p-3.5 font-mono text-slate-600 dark:text-slate-300 font-bold">
                            {loc.bbsGeocode || '—'}
                          </td>
                          <td className="p-3.5 text-slate-600 dark:text-slate-300">
                            {language === 'bn' ? loc.headquartersBn || '—' : loc.headquartersEn || '—'}
                          </td>
                          <td className="p-3.5 text-slate-600 dark:text-slate-300 font-medium">
                            {loc.population2022 ? loc.population2022.toLocaleString() : '—'}
                          </td>
                          <td className="p-3.5">
                            <span
                              className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                                loc.isActive
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300'
                              }`}
                            >
                              {loc.isActive ? (language === 'bn' ? 'সক্রিয়' : 'Active') : (language === 'bn' ? 'নিষ্ক্রিয়' : 'Inactive')}
                            </span>
                          </td>
                          <td className="p-3.5 text-right font-bold text-emerald-600 hover:underline">
                            {language === 'bn' ? 'দেখুন' : 'View'}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Pagination Controls Toolbar */}
          {filteredList.length > 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400 flex-wrap">
                <span className="font-semibold">
                  {language === 'bn'
                    ? `দেখাচ্ছে ${(currentPage - 1) * itemsPerPage + 1} - ${Math.min(currentPage * itemsPerPage, filteredList.length)} (মোট ${filteredList.length} টি)`
                    : `Showing ${(currentPage - 1) * itemsPerPage + 1} - ${Math.min(currentPage * itemsPerPage, filteredList.length)} of ${filteredList.length}`}
                </span>
                <span className="text-slate-300 dark:text-slate-700">|</span>
                <label className="flex items-center gap-1.5 font-medium">
                  <span>{language === 'bn' ? 'প্রতি পৃষ্ঠায়:' : 'Per page:'}</span>
                  <select
                    value={itemsPerPage}
                    onChange={(e) => {
                      setItemsPerPage(Number(e.target.value));
                      setCurrentPage(1);
                    }}
                    className="px-2 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold"
                  >
                    <option value={24}>২৪</option>
                    <option value={48}>৪৮</option>
                    <option value={96}>৯৬</option>
                    <option value={9999}>{language === 'bn' ? 'সকল' : 'All'}</option>
                  </select>
                </label>
              </div>

              {totalPages > 1 && (
                <div className="flex items-center gap-1.5 flex-wrap justify-center">
                  <button
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage(1)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    title={language === 'bn' ? 'প্রথম পৃষ্ঠা' : 'First Page'}
                  >
                    «
                  </button>
                  <button
                    disabled={currentPage <= 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    {language === 'bn' ? 'পূর্ববর্তী' : 'Prev'}
                  </button>

                  <span className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-extrabold border border-emerald-300 dark:border-emerald-800">
                    {currentPage} / {totalPages}
                  </span>

                  <button
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    {language === 'bn' ? 'পরবর্তী' : 'Next'}
                  </button>
                  <button
                    disabled={currentPage >= totalPages}
                    onClick={() => setCurrentPage(totalPages)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                    title={language === 'bn' ? 'শেষ পৃষ্ঠা' : 'Last Page'}
                  >
                    »
                  </button>
                </div>
              )}
            </div>
          )}

          {filteredList.length === 0 && (
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-12 text-center">
              <HelpCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                {language === 'bn' ? 'কোনো প্রশাসনিক লোকেশন পাওয়া যায়নি' : 'No Administrative Records Found'}
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                {language === 'bn'
                  ? 'আপনার অনুসন্ধান শব্দ বা নির্বাচিত প্যারেন্ট ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।'
                  : 'Try adjusting your search query or selecting a different parent filter.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: ADMIN PANEL & AUDIT TRAIL */}
      {/* ========================================================================= */}
      {activeTab === 'admin' && (
        <div className="space-y-6">
          {/* Admin Header with Security & Access Control Notice */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  <span>
                    {language === 'bn' ? 'প্রশাসনিক ডাটাবেজ অ্যাডমিন কনসোল ও অডিট লগ' : 'Admin Console & Tamper-Evident Audit Logs'}
                  </span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {language === 'bn'
                    ? 'লোকেশন রেকর্ড ইম্পোর্ট, অনুমোদন, সম্পাদনা, সফট-ডিলিট এবং অডিট ট্রেইল পর্যবেক্ষণ।'
                    : 'Role-based management, batch data importing, duplicate prevention, and immutable change tracking.'}
                </p>
              </div>

              {/* Actions: Add Location & Export */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={handleExportJSON}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-semibold text-slate-700 dark:text-slate-300 transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'JSON এক্সপোর্ট' : 'Export JSON'}</span>
                </button>

                {currentRole !== 'viewer' && (
                  <button
                    onClick={handleOpenAddForm}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white text-xs font-bold shadow-sm transition"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{language === 'bn' ? 'নতুন রেকর্ড যুক্ত করুন' : 'New Record'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Batch Import Tool (Admin only) */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Upload className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? 'ব্যাচ ডাটা ইম্পোর্ট টুল (JSON Format)' : 'Batch Data Import Tool (JSON Array)'}</span>
            </h4>
            <p className="text-xs text-slate-500">
              {language === 'bn'
                ? 'সরকারি ডাটাবেজ থেকে সংগৃহীত JSON অ্যারে পেস্ট করুন। ডুপ্লিকেট নাম বা জিওকোড স্বয়ংক্রিয়ভাবে শনাক্ত ও স্কিপ করা হবে।'
                : 'Paste a JSON array of location objects. The system validates and automatically skips duplicates.'}
            </p>

            <textarea
              rows={4}
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder={`[\n  {\n    "nameBn": "বোয়ালী",\n    "nameEn": "Boali",\n    "adminType": "union_parishad",\n    "parentId": "upz-kaliakair",\n    "bbsGeocode": "3033320103"\n  }\n]`}
              className="w-full p-3 font-mono text-xs rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />

            <div className="flex items-center justify-between">
              <button
                onClick={handleExecuteImport}
                disabled={!importJsonText.trim() || currentRole === 'viewer'}
                className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition disabled:opacity-50 flex items-center gap-1.5"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'ইম্পোর্ট এক্সিকিউট করুন' : 'Execute Import'}</span>
              </button>

              {currentRole === 'viewer' && (
                <span className="text-xs text-amber-600">
                  {language === 'bn' ? 'ইম্পোর্ট করার জন্য অ্যাডমিন লগইন আবশ্যক।' : 'Admin login required to import.'}
                </span>
              )}
            </div>

            {importReport && (
              <div
                className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                  importReport.success
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-900 dark:text-emerald-200'
                    : 'bg-red-50 dark:bg-red-950/40 border-red-300 text-red-900 dark:text-red-200'
                }`}
              >
                <div className="font-bold">
                  {importReport.success
                    ? (language === 'bn' ? 'ইম্পোর্ট সম্পন্ন হয়েছে!' : 'Import Completed!')
                    : (language === 'bn' ? 'ইম্পোর্ট ব্যর্থ!' : 'Import Failed!')}
                </div>
                <div>
                  {language === 'bn' ? 'সফলভাবে ইম্পোর্ট:' : 'Imported:'} <strong>{importReport.imported}</strong> টি |{' '}
                  {language === 'bn' ? 'স্কিপ (ডুপ্লিকেট/ত্রুটি):' : 'Skipped:'} <strong>{importReport.skipped}</strong> টি
                </div>
                {importReport.errors && importReport.errors.length > 0 && (
                  <ul className="list-disc list-inside mt-2 text-[11px] space-y-0.5 opacity-90">
                    {importReport.errors.map((err, eIdx) => (
                      <li key={eIdx}>{err}</li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Audit Logs Table */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-4 h-4 text-emerald-600" />
              <span>{language === 'bn' ? 'অডিট ট্রেইল ও রেকর্ড পরিবর্তন লগ (Audit Trail)' : 'Tamper-Evident Audit Trail'}</span>
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 uppercase tracking-wider font-bold">
                  <tr>
                    <th className="p-3">{language === 'bn' ? 'সময়' : 'Timestamp'}</th>
                    <th className="p-3">{language === 'bn' ? 'অ্যাকশন' : 'Action'}</th>
                    <th className="p-3">{language === 'bn' ? 'লোকেশন' : 'Location'}</th>
                    <th className="p-3">{language === 'bn' ? 'ব্যবহারকারী' : 'Actor'}</th>
                    <th className="p-3">{language === 'bn' ? 'বিবরণ' : 'Details'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                        {new Date(log.timestamp).toLocaleString()}
                      </td>
                      <td className="p-3">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            log.action === 'CREATE'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                              : log.action === 'UPDATE'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                              : log.action === 'IMPORT'
                              ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
                              : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          }`}
                        >
                          {log.action}
                        </span>
                      </td>
                      <td className="p-3 font-bold text-slate-900 dark:text-white whitespace-nowrap">
                        {log.locationName}
                      </td>
                      <td className="p-3 text-slate-600 dark:text-slate-400 whitespace-nowrap">
                        {log.actorName} ({log.actorRole})
                      </td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">
                        {language === 'bn' ? log.detailsBn : log.detailsEn}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: DATABASE SCHEMA & MIGRATION SCRIPT */}
      {/* ========================================================================= */}
      {activeTab === 'schema' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileCode2 className="w-5 h-5 text-emerald-600" />
                  <span>{language === 'bn' ? 'MySQL / MariaDB ডাটাবেজ মাইগ্রেশন স্ক্রিপ্ট' : 'MySQL / MariaDB Production Schema'}</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {language === 'bn'
                    ? 'InfinityFree ও cPanel পিএইচপি হোস্টিংয়ের জন্য প্রস্তুত নরমালাইজড টেবিল, ইনডেক্স ও কনস্ট্রেইন্ট।'
                    : 'Normalized database structure for cPanel and InfinityFree PHP 8.x + MariaDB.'}
                </p>
              </div>

              <button
                onClick={() => {
                  const sql = `-- ONEBD MySQL Administrative Schema
CREATE TABLE administrative_locations (
  id VARCHAR(64) PRIMARY KEY,
  parent_id VARCHAR(64) NULL,
  name_bn VARCHAR(191) NOT NULL,
  name_en VARCHAR(191) NOT NULL,
  admin_type ENUM('division','district','upazila','thana','city_corporation','municipality','union_parishad','ward') NOT NULL,
  bbs_geocode VARCHAR(32) NULL,
  postal_code VARCHAR(16) NULL,
  headquarters_bn VARCHAR(255) NULL,
  lat DECIMAL(10, 7) NULL,
  lng DECIMAL(10, 7) NULL,
  area_sq_km DECIMAL(10, 2) NULL,
  population_2022 BIGINT NULL,
  official_website VARCHAR(255) NULL,
  source VARCHAR(255) NOT NULL,
  verification_status ENUM('verified','provisional','under_review') NOT NULL DEFAULT 'verified',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_parent_name_type (parent_id, name_bn, admin_type),
  FOREIGN KEY (parent_id) REFERENCES administrative_locations(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`;
                  navigator.clipboard.writeText(sql);
                  setCopiedSql(true);
                  setTimeout(() => setCopiedSql(false), 2000);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-semibold text-slate-700 dark:text-slate-300 transition"
              >
                {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSql ? (language === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : (language === 'bn' ? 'SQL কপি করুন' : 'Copy SQL')}</span>
              </button>
            </div>

            <pre className="p-4 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl overflow-x-auto leading-relaxed border border-slate-800">
{`-- Table 1: administrative_locations
CREATE TABLE IF NOT EXISTS administrative_locations (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  parent_id VARCHAR(64) NULL DEFAULT NULL,
  name_bn VARCHAR(191) NOT NULL,
  name_en VARCHAR(191) NOT NULL,
  admin_type ENUM(
    'division', 'district', 'upazila', 'thana',
    'city_corporation', 'municipality', 'union_parishad', 'ward'
  ) NOT NULL,
  bbs_geocode VARCHAR(32) NULL,
  postal_code VARCHAR(16) NULL,
  headquarters_bn VARCHAR(255) NULL,
  lat DECIMAL(10, 7) NULL,
  lng DECIMAL(10, 7) NULL,
  area_sq_km DECIMAL(10, 2) NULL,
  population_2022 BIGINT UNSIGNED NULL,
  official_website VARCHAR(255) NULL,
  chairman_or_admin_bn VARCHAR(255) NULL,
  contact_number VARCHAR(64) NULL,
  source VARCHAR(255) NOT NULL DEFAULT 'বাংলাদেশ জাতীয় তথ্য বাতায়ন',
  verification_status ENUM('verified', 'provisional', 'under_review') NOT NULL DEFAULT 'verified',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uk_parent_name_type (parent_id, name_bn, admin_type),
  INDEX idx_parent_id (parent_id),
  INDEX idx_admin_type (admin_type),
  INDEX idx_bbs_geocode (bbs_geocode),
  FOREIGN KEY (parent_id) REFERENCES administrative_locations(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table 2: location_audit_logs
CREATE TABLE IF NOT EXISTS location_audit_logs (
  id VARCHAR(64) NOT NULL PRIMARY KEY,
  location_id VARCHAR(64) NOT NULL,
  location_name VARCHAR(191) NOT NULL,
  action ENUM('CREATE', 'UPDATE', 'DEACTIVATE', 'ACTIVATE', 'IMPORT') NOT NULL,
  actor_role ENUM('admin', 'editor', 'system') NOT NULL,
  actor_name VARCHAR(128) NOT NULL,
  details_bn TEXT NOT NULL,
  details_en TEXT NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`}
            </pre>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* LOCATION DETAIL INSPECTION DRAWER / MODAL */}
      {/* ========================================================================= */}
      {detailLocation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="p-6 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 shrink-0">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getTypeBadge(detailLocation.adminType).color}`}>
                      {getTypeBadge(detailLocation.adminType).labelBn}
                    </span>
                    {detailLocation.bbsGeocode && (
                      <span className="text-[10px] font-mono font-bold text-slate-500 px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700">
                        BBS: {detailLocation.bbsGeocode}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1.5">
                    {language === 'bn' ? detailLocation.nameBn : detailLocation.nameEn}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {detailLocation.nameEn} · ID: <span className="font-mono">{detailLocation.id}</span>
                  </p>
                </div>

                <button
                  onClick={() => setDetailLocation(null)}
                  className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
              {/* Breadcrumb path */}
              <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center gap-1.5 flex-wrap text-xs">
                <span className="text-slate-400 font-bold">{language === 'bn' ? 'প্রশাসনিক পর্যায়:' : 'Hierarchy:'}</span>
                {locationService.getBreadcrumbs(detailLocation.id).map((crumb, cIdx) => (
                  <React.Fragment key={crumb.id}>
                    {cIdx > 0 && <ChevronRight className="w-3 h-3 text-slate-400" />}
                    <span className="font-semibold text-emerald-800 dark:text-emerald-300">
                      {crumb.nameBn} ({getTypeBadge(crumb.adminType).labelBn})
                    </span>
                  </React.Fragment>
                ))}
              </div>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-500 block">{language === 'bn' ? 'মোট জনসংখ্যা' : 'Population (2022)'}</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                    {detailLocation.population2022 ? detailLocation.population2022.toLocaleString() : '—'}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-500 block">{language === 'bn' ? 'আয়তন' : 'Area (sq km)'}</span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 block">
                    {detailLocation.areaSqKm ? `${detailLocation.areaSqKm} বর্গকিমি` : '—'}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-500 block">{language === 'bn' ? 'পোস্ট কোড' : 'Postal Code'}</span>
                  <span className="text-sm font-bold font-mono text-slate-900 dark:text-white mt-0.5 block">
                    {detailLocation.postalCode || '—'}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] text-slate-500 block">{language === 'bn' ? 'অবস্থা' : 'Status'}</span>
                  <span className="text-sm font-bold text-emerald-600 mt-0.5 block">
                    {detailLocation.isActive ? (language === 'bn' ? 'সক্রিয়' : 'Active') : (language === 'bn' ? 'নিষ্ক্রিয়' : 'Inactive')}
                  </span>
                </div>
              </div>

              {/* Office & Contact Info */}
              <div className="space-y-3 p-4 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-emerald-600" />
                  <span>{language === 'bn' ? 'কার্যালয় ও প্রশাসনিক প্রধান' : 'Office & Administration'}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500 block">{language === 'bn' ? 'সদরদপ্তর কার্যালয়:' : 'Headquarters:'}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {detailLocation.headquartersBn || detailLocation.headquartersEn || '—'}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-500 block">{language === 'bn' ? 'প্রশাসনিক প্রধান / দায়িত্বশীল:' : 'Chairman/Admin:'}</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {detailLocation.chairmanOrAdminBn || '—'}
                    </span>
                  </div>

                  {detailLocation.contactNumber && (
                    <div>
                      <span className="text-slate-500 block">{language === 'bn' ? 'যোগাযোগ নম্বর:' : 'Contact:'}</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200 font-mono">
                        {detailLocation.contactNumber}
                      </span>
                    </div>
                  )}

                  {detailLocation.officialWebsite && (
                    <div>
                      <span className="text-slate-500 block">{language === 'bn' ? 'অফিশিয়াল পোর্টাল:' : 'Portal URL:'}</span>
                      <a
                        href={detailLocation.officialWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-700 dark:text-emerald-400 font-bold hover:underline inline-flex items-center gap-1 mt-0.5"
                      >
                        <span>{detailLocation.officialWebsite}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  )}
                </div>
              </div>

              {/* GPS Coordinates */}
              {detailLocation.lat && detailLocation.lng && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 text-xs">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      {language === 'bn' ? 'ভৌগোলিক স্থানাঙ্ক (GPS): ' : 'GPS: '}
                      <strong className="font-mono">
                        {detailLocation.lat.toFixed(4)}°N, {detailLocation.lng.toFixed(4)}°E
                      </strong>
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(`${detailLocation.lat}, ${detailLocation.lng}`);
                        setCopiedCoords(true);
                        setTimeout(() => setCopiedCoords(false), 2000);
                      }}
                      className="px-2.5 py-1 rounded-lg bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-300 font-mono flex items-center gap-1"
                    >
                      {copiedCoords ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedCoords ? 'Copied' : 'Copy'}</span>
                    </button>

                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${detailLocation.lat},${detailLocation.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold flex items-center gap-1"
                    >
                      <Navigation className="w-3 h-3" />
                      <span>{language === 'bn' ? 'ম্যাপে দেখুন' : 'Navigate'}</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Data Verification Source */}
              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <strong>{language === 'bn' ? 'তথ্যসূত্র: ' : 'Source: '}</strong> {detailLocation.source}
                </div>
                <div>
                  <strong>{language === 'bn' ? 'হালনাগাদ: ' : 'Updated: '}</strong>{' '}
                  {new Date(detailLocation.updatedAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                {currentRole !== 'viewer' && (
                  <>
                    <button
                      onClick={() => {
                        const loc = detailLocation;
                        setDetailLocation(null);
                        handleOpenEditForm(loc);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
                    >
                      <Edit className="w-3.5 h-3.5" />
                      <span>{language === 'bn' ? 'সম্পাদনা' : 'Edit'}</span>
                    </button>

                    {currentRole === 'admin' && (
                      <button
                        onClick={() => {
                          handleToggleActive(detailLocation.id);
                          setDetailLocation(null);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white transition ${
                          detailLocation.isActive ? 'bg-amber-600 hover:bg-amber-700' : 'bg-emerald-600 hover:bg-emerald-700'
                        }`}
                      >
                        {detailLocation.isActive ? (language === 'bn' ? 'নিষ্ক্রিয় করুন' : 'Deactivate') : (language === 'bn' ? 'সক্রিয় করুন' : 'Activate')}
                      </button>
                    )}
                  </>
                )}
              </div>

              <button
                onClick={() => setDetailLocation(null)}
                className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                {language === 'bn' ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ADD / EDIT LOCATION FORM MODAL */}
      {/* ========================================================================= */}
      {isFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden my-6 max-h-[92vh] flex flex-col">
            <div className="p-5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
              <h3 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
                {editingLocation
                  ? (language === 'bn' ? 'প্রশাসনিক লোকেশন সম্পাদনা' : 'Edit Administrative Location')
                  : (language === 'bn' ? 'নতুন প্রশাসনিক লোকেশন অন্তর্ভুক্তি' : 'Add New Administrative Location')}
              </h3>
              <button
                onClick={() => setIsFormModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="p-6 overflow-y-auto space-y-4 flex-1 text-xs">
              {formError && (
                <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-800 dark:text-red-300 rounded-xl flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {formSuccess && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-800 dark:text-emerald-300 rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{formSuccess}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'বাংলা নাম *' : 'Bangla Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formNameBn}
                    onChange={(e) => setFormNameBn(e.target.value)}
                    placeholder="যেমন: মৌচাক"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'ইংরেজি নাম *' : 'English Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formNameEn}
                    onChange={(e) => setFormNameEn(e.target.value)}
                    placeholder="e.g. Mouchak"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={formAdminTypeSelectId} className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'প্রশাসনিক স্তর / ধরন *' : 'Administrative Type *'}
                  </label>
                  <select
                    id={formAdminTypeSelectId}
                    value={formAdminType}
                    onChange={(e) => setFormAdminType(e.target.value as AdminType)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-semibold"
                  >
                    <option value="division">বিভাগ (Division)</option>
                    <option value="district">জেলা (District)</option>
                    <option value="upazila">উপজেলা (Upazila)</option>
                    <option value="city_corporation">সিটি কর্পোরেশন (City Corporation)</option>
                    <option value="municipality">পৌরসভা (Municipality)</option>
                    <option value="thana">থানা (Thana / Police)</option>
                    <option value="union_parishad">ইউনিয়ন পরিষদ (Union Parishad)</option>
                    <option value="ward">ওয়ার্ড / গ্রাম (Ward / Village)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor={formParentSelectId} className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'প্যারেন্ট লোকেশন (অধীনস্থ)' : 'Parent Location'}
                  </label>
                  <select
                    id={formParentSelectId}
                    value={formParentId}
                    onChange={(e) => setFormParentId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium"
                  >
                    <option value="">{language === 'bn' ? '-- শীর্ষ স্তর (কোনো প্যারেন্ট নেই) --' : '-- Top Level (None) --'}</option>
                    {locations.map((loc) => (
                      <option key={loc.id} value={loc.id}>
                        {loc.nameBn} [{getTypeBadge(loc.adminType).labelBn}]
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'বিবিএস জিওকোড' : 'BBS Geocode'}
                  </label>
                  <input
                    type="text"
                    value={formBbsGeocode}
                    onChange={(e) => setFormBbsGeocode(e.target.value)}
                    placeholder="30333201"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'পোস্ট কোড' : 'Postal Code'}
                  </label>
                  <input
                    type="text"
                    value={formPostalCode}
                    onChange={(e) => setFormPostalCode(e.target.value)}
                    placeholder="1751"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label htmlFor={formStatusSelectId} className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'যাচাই স্ট্যাটাস' : 'Status'}
                  </label>
                  <select
                    id={formStatusSelectId}
                    value={formVerificationStatus}
                    onChange={(e) => setFormVerificationStatus(e.target.value as VerificationStatus)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  >
                    <option value="verified">Verified (যাচাইকৃত)</option>
                    <option value="provisional">Provisional (সাময়িক)</option>
                    <option value="under_review">Under Review (যাচাইধীন)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'সদরদপ্তর / কার্যালয়' : 'Headquarters'}
                  </label>
                  <input
                    type="text"
                    value={formHeadquartersBn}
                    onChange={(e) => setFormHeadquartersBn(e.target.value)}
                    placeholder="মৌচাক বাজার, গাজীপুর"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-bold mb-1">
                    {language === 'bn' ? 'অফিশিয়াল ওয়েবসাইট' : 'Official Website'}
                  </label>
                  <input
                    type="url"
                    value={formWebsite}
                    onChange={(e) => setFormWebsite(e.target.value)}
                    placeholder="https://mouchakup.gazipur.gov.bd"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Latitude</label>
                  <input
                    type="number"
                    step="any"
                    value={formLat}
                    onChange={(e) => setFormLat(e.target.value)}
                    placeholder="24.032"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-bold mb-1">Longitude</label>
                  <input
                    type="number"
                    step="any"
                    value={formLng}
                    onChange={(e) => setFormLng(e.target.value)}
                    placeholder="90.285"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-bold mb-1">{language === 'bn' ? 'আয়তন (বর্গকিমি)' : 'Area (sq km)'}</label>
                  <input
                    type="number"
                    step="any"
                    value={formArea}
                    onChange={(e) => setFormArea(e.target.value)}
                    placeholder="34.2"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-bold mb-1">{language === 'bn' ? 'জনসংখ্যা (২০২২)' : 'Population'}</label>
                  <input
                    type="number"
                    value={formPopulation}
                    onChange={(e) => setFormPopulation(e.target.value)}
                    placeholder="78500"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsFormModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-300"
                >
                  {language === 'bn' ? 'বাতিল' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white font-bold transition shadow-sm"
                >
                  {editingLocation ? (language === 'bn' ? 'হালনাগাদ সংরক্ষণ' : 'Save Changes') : (language === 'bn' ? 'যুক্ত করুন' : 'Add Record')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* AUTHENTICATION MODAL */}
      {/* ========================================================================= */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-full max-w-sm rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-emerald-600" />
                <span>{language === 'bn' ? 'অ্যাডমিন এক্সেস প্রমাণীকরণ' : 'Admin Role Access'}</span>
              </h3>
              <button onClick={() => setShowAuthModal(false)} className="text-slate-400">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-500">
              {language === 'bn'
                ? 'অননুমোদিত পরিবর্তন রোধে পিন যাচাই প্রয়োজন। ডেমো পিন: এডমিন: 9999, এডিটর: 1234'
                : 'Enter your authorization security PIN. Demo PIN: Admin: 9999, Editor: 1234.'}
            </p>

            {authError && <div className="p-2 bg-red-50 text-red-700 rounded-lg text-xs font-semibold">{authError}</div>}

            <div>
              <label htmlFor={authPinInputId} className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'নিরাপত্তা পিন (Security PIN)' : 'Security PIN'}
              </label>
              <input
                id={authPinInputId}
                type="password"
                maxLength={8}
                value={authPinInput}
                onChange={(e) => setAuthPinInput(e.target.value)}
                placeholder="****"
                className="w-full px-3 py-2 text-center text-lg font-mono tracking-widest rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                onClick={() => setShowAuthModal(false)}
                className="w-1/2 py-2 text-xs font-semibold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300"
              >
                {language === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                onClick={handleAuthenticate}
                className="w-1/2 py-2 text-xs font-bold rounded-xl bg-[#006A4E] hover:bg-[#00523C] text-white shadow-sm transition"
              >
                {language === 'bn' ? 'যাচাই করুন' : 'Verify'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
