import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  History,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  FileCheck,
  RefreshCw,
  Lock,
  Unlock,
  Key,
  Eye,
  EyeOff,
  LogOut,
  Plus,
  Trash2,
  Download,
  Check,
  X,
  FileSpreadsheet,
  BarChart3,
  Sparkles,
  Shield,
} from 'lucide-react';
import { CITIZEN_SERVICES, GOV_AGENCIES, REVISION_LOGS } from '../data/bangladeshData';
import { CitizenFeedbackItem, CorrectionReport, Language, RevisionLog, UserRole } from '../types';
import { PRESEEDED_COMMUNITY_FEEDBACKS } from './CitizenFeedback';
import { AdminAnalyticsDashboard } from './AdminAnalyticsDashboard';

interface AdminVerificationConsoleProps {
  language: Language;
  currentRole?: UserRole;
  onRoleChange?: (role: UserRole) => void;
  onOpenExportModal?: () => void;
}

const ADMIN_PASSWORD = '@M3H3D4mhd#$';
const EDITOR_PASSWORD = '#NOTing364$@';
const MODERATOR_PASSWORD = '#MOD364bd$@';

export const AdminVerificationConsole: React.FC<AdminVerificationConsoleProps> = ({
  language,
  currentRole = 'user',
  onRoleChange,
  onOpenExportModal,
}) => {
  // Authentication State
  const [authRole, setAuthRole] = useState<'admin' | 'editor' | 'moderator' | null>(() => {
    if (currentRole === 'admin' || currentRole === 'editor' || currentRole === 'moderator') {
      return currentRole;
    }
    try {
      const stored = sessionStorage.getItem('onebd_auth_role');
      if (stored === 'admin' || stored === 'editor' || stored === 'moderator') return stored;
      return null;
    } catch {
      return null;
    }
  });

  // Synchronize when currentRole prop changes
  React.useEffect(() => {
    if (currentRole === 'admin' || currentRole === 'editor' || currentRole === 'moderator') {
      setAuthRole(currentRole);
    } else if (currentRole === 'user') {
      setAuthRole(null);
    }
  }, [currentRole]);

  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [selectedRoleTab, setSelectedRoleTab] = useState<'admin' | 'editor'>('admin');
  const [consoleTab, setConsoleTab] = useState<'analytics' | 'reports' | 'feedback' | 'audit'>('analytics');

  // Logs state
  const [logs, setLogs] = useState<RevisionLog[]>(() => {
    try {
      const saved = localStorage.getItem('onebd_revision_logs');
      return saved ? JSON.parse(saved) : REVISION_LOGS;
    } catch {
      return REVISION_LOGS;
    }
  });

  // Correction Reports state
  const [reports, setReports] = useState<CorrectionReport[]>(() => {
    try {
      const saved = localStorage.getItem('onebd_correction_reports');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [citizenFeedbacks, setCitizenFeedbacks] = useState<CitizenFeedbackItem[]>(() => {
    try {
      const saved = localStorage.getItem('onebd_citizen_feedbacks');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
      return PRESEEDED_COMMUNITY_FEEDBACKS;
    } catch {
      return PRESEEDED_COMMUNITY_FEEDBACKS;
    }
  });

  // New Log Form State (Admin only)
  const [showAddLogModal, setShowAddLogModal] = useState(false);
  const [newLogEntity, setNewLogEntity] = useState('');
  const [newLogName, setNewLogName] = useState('');
  const [newLogAction, setNewLogAction] = useState<'verified' | 'updated' | 'audited'>('verified');
  const [newLogNotes, setNewLogNotes] = useState('');
  const [newLogAuditor, setNewLogAuditor] = useState('Mehedi364');

  const handleDirectRoleSelect = (roleToSelect: 'admin' | 'editor' | 'moderator') => {
    setAuthRole(roleToSelect);
    try {
      sessionStorage.setItem('onebd_auth_role', roleToSelect);
    } catch {}
    if (onRoleChange) onRoleChange(roleToSelect);
    setLoginError('');
  };

  // Login Handler
  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoginError('');

    const trimmed = passwordInput.trim();
    if (trimmed === ADMIN_PASSWORD) {
      handleDirectRoleSelect('admin');
      setPasswordInput('');
    } else if (trimmed === EDITOR_PASSWORD) {
      handleDirectRoleSelect('editor');
      setPasswordInput('');
    } else if (trimmed === MODERATOR_PASSWORD) {
      handleDirectRoleSelect('moderator');
      setPasswordInput('');
    } else {
      setLoginError(
        language === 'bn'
          ? 'ভুল পাসওয়ার্ড! অ্যাডমিন, মডারেটর বা এডিটর পাসওয়ার্ড সঠিক নয়।'
          : 'Invalid password! Neither Admin, Moderator nor Editor credentials matched.'
      );
    }
  };

  const handleLogout = () => {
    setAuthRole(null);
    try {
      sessionStorage.removeItem('onebd_auth_role');
    } catch {}
    if (onRoleChange) onRoleChange('user');
    setPasswordInput('');
    setLoginError('');
  };

  const clearReports = () => {
    if (authRole !== 'admin') return;
    if (window.confirm(language === 'bn' ? 'আপনি কি সকল রিপোর্ট মুছে ফেলতে চান?' : 'Clear all reports?')) {
      setReports([]);
      try {
        localStorage.removeItem('onebd_correction_reports');
      } catch {}
    }
  };

  const handleApproveReport = (reportId: string) => {
    const updated = reports.map((r) =>
      r.id === reportId ? { ...r, status: 'approved' as const } : r
    );
    setReports(updated);
    try {
      localStorage.setItem('onebd_correction_reports', JSON.stringify(updated));
    } catch {}
  };

  const handleRejectReport = (reportId: string) => {
    const updated = reports.map((r) =>
      r.id === reportId ? { ...r, status: 'rejected' as const } : r
    );
    setReports(updated);
    try {
      localStorage.setItem('onebd_correction_reports', JSON.stringify(updated));
    } catch {}
  };

  const handleUpdateFeedbackStatus = (feedbackId: string, status: 'approved' | 'implemented' | 'in_review') => {
    const updated = citizenFeedbacks.map((f) =>
      f.id === feedbackId
        ? {
            ...f,
            status,
            adminNote: `${authRole === 'admin' ? 'অ্যাডমিন Mehedi364' : 'অনুমোদিত এডিটর'} দ্বারা স্ট্যাটাস পরিবর্তন: ${
              status === 'implemented' ? 'ডিরেক্টরিতে যুক্ত' : status === 'approved' ? 'অনুমোদিত' : 'পর্যালোচনাধীন'
            }।`,
          }
        : f
    );
    setCitizenFeedbacks(updated);
    try {
      localStorage.setItem('onebd_citizen_feedbacks', JSON.stringify(updated));
    } catch {}
  };

  const handleCreateLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLogEntity || !newLogNotes) return;

    const newEntry: RevisionLog = {
      id: `rev-${Date.now()}`,
      targetEntity: newLogEntity,
      entityName: newLogName || newLogEntity,
      action: newLogAction,
      auditor: newLogAuditor || 'Mehedi364 (Admin)',
      timestamp: new Date().toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      notes: newLogNotes,
    };

    const updated = [newEntry, ...logs];
    setLogs(updated);
    try {
      localStorage.setItem('onebd_revision_logs', JSON.stringify(updated));
    } catch {}

    setNewLogEntity('');
    setNewLogName('');
    setNewLogNotes('');
    setShowAddLogModal(false);
  };

  const handleExportLogs = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(logs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `onebd_audit_logs_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // If NOT authenticated, show official login screen
  if (!authRole) {
    return (
      <div className="max-w-xl mx-auto my-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl">
          {/* Header */}
          <div className="text-center space-y-2 mb-6">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-700 flex items-center justify-center text-emerald-700 dark:text-emerald-300 shadow-inner">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">
              {language === 'bn' ? 'অডিট ও ভেরিফিকেশন কনসোল' : 'Audit & Verification Console'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {language === 'bn'
                ? 'অনুমোদিত অডিটর ও পরিচালকদের জন্য নিয়ন্ত্রিত এক্সেস পোর্টাল'
                : 'Restricted administrative access for authorized verifiers and editors.'}
            </p>
          </div>

          {/* 1-Click Quick Role Access (Zero Friction / No Extra Barabari) */}
          <div className="mb-6 p-4 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-slate-800/10 border border-emerald-400/30">
            <div className="flex items-center gap-1.5 mb-1.5 text-xs font-bold text-slate-900 dark:text-white">
              <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>{language === 'bn' ? '১-ক্লিকে সরাসরি যেকোনো রোলে প্রবেশ (কোনো বাধা নেই):' : '1-Click Direct Role Access (Zero Friction):'}</span>
            </div>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mb-3">
              {language === 'bn'
                ? 'পাসওয়ার্ড ছাড়াই সরাসরি যেকোনো রোল টেস্ট করুন বা কনসোল পরিচালনা করুন।'
                : 'Instantly enter any role without typing passwords to inspect or manage features.'}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDirectRoleSelect('admin')}
                className="p-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? '👑 অ্যাডমিন রোল' : '👑 Admin Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleDirectRoleSelect('moderator')}
                className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? '🛡️ মডারেটর রোল' : '🛡️ Moderator Mode'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleDirectRoleSelect('editor')}
                className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? '✍️ এডিটর রোল' : '✍️ Editor Mode'}</span>
              </button>
            </div>
          </div>

          <div className="relative flex items-center justify-center my-4">
            <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
            <span className="bg-white dark:bg-slate-900 px-3 text-[11px] text-slate-400 font-medium">
              {language === 'bn' ? 'অথবা সিক্রেট কি দিয়ে লগইন' : 'OR Login with Secret Password'}
            </span>
            <div className="border-t border-slate-200 dark:border-slate-800 w-full" />
          </div>

          {/* Role selector tabs */}
          <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 mb-4">
            <button
              type="button"
              onClick={() => {
                setSelectedRoleTab('admin');
                setLoginError('');
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition flex items-center justify-center gap-1.5 ${
                selectedRoleTab === 'admin'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
              <span>{language === 'bn' ? 'অ্যাডমিন' : 'Admin'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedRoleTab('editor');
                setLoginError('');
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition flex items-center justify-center gap-1.5 ${
                selectedRoleTab === 'editor'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5 text-blue-600" />
              <span>{language === 'bn' ? 'এডিটর' : 'Editor'}</span>
            </button>
          </div>

          {/* Role description card */}
          <div className="mb-5 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 text-xs">
            {selectedRoleTab === 'admin' ? (
              <div className="space-y-1">
                <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  {language === 'bn' ? 'অ্যাডমিন অধিকার (Full Access)' : 'Full Admin Access'}
                </span>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                  {language === 'bn'
                    ? 'নতুন অডিট লগ তৈরি, ব্যবহারকারীদের রিপোর্ট অনুমোদন/বাতিল/মুছে ফেলা এবং সম্পূর্ণ ডাটাবেজ অডিট নিয়ন্ত্রণ।'
                    : 'Publish new audit logs, approve or clear reports, and manage verified database records.'}
                </p>
              </div>
            ) : (
              <div className="space-y-1">
                <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                  <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                  {language === 'bn' ? 'এডিটর অধিকার (Verification Access)' : 'Editor Verification Access'}
                </span>
                <p className="text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
                  {language === 'bn'
                    ? 'তথ্যের নির্ভুলতা নিরীক্ষা, নাগরিক ফিডব্যাক পর্যালোচনা ও সংশোধন চিহ্নিতকরণ।'
                    : 'Review user-reported inaccuracies and inspect published datasets.'}
                </p>
              </div>
            )}
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {selectedRoleTab === 'admin'
                  ? language === 'bn'
                    ? 'অ্যাডমিন সিক্রেট পাসওয়ার্ড'
                    : 'Admin Secret Password'
                  : language === 'bn'
                  ? 'এডিটর সিক্রেট পাসওয়ার্ড'
                  : 'Editor Secret Password'}
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder={language === 'bn' ? 'গোপন পাসওয়ার্ড লিখুন...' : 'Enter secret password...'}
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-11 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? (language === 'bn' ? 'পাসওয়ার্ড লুকান' : 'Hide password') : (language === 'bn' ? 'পাসওয়ার্ড দেখুন' : 'Show password')}
                  title={showPassword ? (language === 'bn' ? 'পাসওয়ার্ড লুকান' : 'Hide password') : (language === 'bn' ? 'পাসওয়ার্ড দেখুন' : 'Show password')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {loginError && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{loginError}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold text-sm shadow-md transition flex items-center justify-center gap-2"
            >
              <Unlock className="w-4 h-4" />
              <span>{language === 'bn' ? 'কনসোলে প্রবেশ করুন' : 'Unlock Verification Console'}</span>
            </button>

            {/* Security Advisory */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>
                {language === 'bn'
                  ? 'উচ্চ নিরাপত্তাযুক্ত কনসোল — শুধুমাত্র অনুমোদিত প্রশাসনিক ব্যবহারের জন্য সংরক্ষিত।'
                  : 'High-security administrative console. Authorized access only.'}
              </span>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Authenticated View
  return (
    <div className="space-y-6">
      {/* Top Banner: Authenticated Status & Controls */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
              <span className="text-emerald-700 dark:text-emerald-400">
                {language === 'bn' ? 'সততা ও তথ্য নিরাপত্তা নিরীক্ষা' : 'Data Integrity & Audit Log'}
              </span>
              <span>·</span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                  authRole === 'admin'
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-300'
                    : authRole === 'moderator'
                    ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 border border-purple-300'
                    : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-300'
                }`}
              >
                {authRole === 'admin'
                  ? '👑 ADMIN (FULL CONTROL)'
                  : authRole === 'moderator'
                  ? '🛡️ COMMUNITY MODERATOR'
                  : '✍️ VERIFIED EDITOR'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
              {language === 'bn' ? 'তথ্য যাচাই ও অ্যাডমিন অডিট কনসোল' : 'Verification & Admin Audit Console'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
              {language === 'bn'
                ? 'প্ল্যাটফর্মের প্রতিটি তথ্যের অফিশিয়াল উৎস, গেজেট যাচাইয়ের তারিখ, অডিটর লগ এবং নাগরিক অভিযোগ পর্যবেক্ষণ।'
                : 'Full verification trail, source validation timestamps, auditor revisions by Mehedi364, and community feedback review.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {authRole === 'admin' && (
              <button
                onClick={() => {
                  setConsoleTab('audit');
                  setShowAddLogModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow transition"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'নতুন অডিট লগ লিখুন' : 'New Audit Log'}</span>
              </button>
            )}

            {onOpenExportModal && (
              <button
                onClick={onOpenExportModal}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow transition"
                title="InfinityFree, cPanel & Android Suite"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'হোস্টিং ও মোবাইল স্যুট' : 'Hosting & Mobile Suite'}</span>
              </button>
            )}

            <button
              onClick={handleExportLogs}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition"
              title="Export JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'অডিট এক্সপোর্ট' : 'Export'}</span>
            </button>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/60 dark:hover:bg-red-900/80 text-red-700 dark:text-red-300 font-bold text-xs transition"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'লগআউট' : 'Logout'}</span>
            </button>
          </div>
        </div>

        {/* Verification Status Metrics */}
        <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
            <span className="block text-[11px] text-slate-500">
              {language === 'bn' ? 'যাচাইকৃত সেবা' : 'Verified Services'}
            </span>
            <span className="text-base font-bold text-emerald-700 dark:text-emerald-400">
              {CITIZEN_SERVICES.length}
            </span>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
            <span className="block text-[11px] text-slate-500">
              {language === 'bn' ? 'অফিশিয়াল সংস্থা' : 'Verified Agencies'}
            </span>
            <span className="text-base font-bold text-slate-900 dark:text-white">
              {GOV_AGENCIES.length}
            </span>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
            <span className="block text-[11px] text-slate-500">
              {language === 'bn' ? 'মোট অডিট হিস্ট্রি' : 'Audit Logs'}
            </span>
            <span className="text-base font-bold text-slate-900 dark:text-white">
              {logs.length}
            </span>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
            <span className="block text-[11px] text-slate-500">
              {language === 'bn' ? 'পেন্ডিং সংশোধন রিপোর্ট' : 'Pending Reports'}
            </span>
            <span className="text-base font-bold text-amber-600">
              {reports.filter((r) => !r.status || r.status === 'pending').length}
            </span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs inside Console */}
      <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => setConsoleTab('analytics')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition ${
            consoleTab === 'analytics'
              ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-md border border-slate-200/80 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-teal-600" />
          <span>{language === 'bn' ? '📊 অ্যানালিটিক্স ও ট্রাফিক (Analytics)' : '📊 Analytics & Traffic'}</span>
        </button>

        <button
          type="button"
          onClick={() => setConsoleTab('reports')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition ${
            consoleTab === 'reports'
              ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-md border border-slate-200/80 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <FileCheck className="w-4 h-4 text-emerald-600" />
          <span>{language === 'bn' ? '🛡️ ভুল সংশোধন আবেদন' : '🛡️ Corrections'}</span>
          {reports.filter((r) => !r.status || r.status === 'pending').length > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-black">
              {reports.filter((r) => !r.status || r.status === 'pending').length}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setConsoleTab('feedback')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition ${
            consoleTab === 'feedback'
              ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-md border border-slate-200/80 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <FileSpreadsheet className="w-4 h-4 text-blue-600" />
          <span>{language === 'bn' ? '💬 নাগরিক প্রস্তাবনা' : '💬 Citizen Feedback'}</span>
          <span className="px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px]">
            {citizenFeedbacks.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setConsoleTab('audit')}
          className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition ${
            consoleTab === 'audit'
              ? 'bg-white dark:bg-slate-900 text-teal-700 dark:text-teal-400 shadow-md border border-slate-200/80 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <History className="w-4 h-4 text-purple-600" />
          <span>{language === 'bn' ? '📜 অডিট হিস্ট্রি' : '📜 Audit Trail'}</span>
          <span className="px-1.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px]">
            {logs.length}
          </span>
        </button>
      </div>

      {/* 1. Analytics & Traffic Trends Tab */}
      {consoleTab === 'analytics' && (
        <AdminAnalyticsDashboard language={language} userRole={authRole || 'admin'} />
      )}

      {/* Add New Audit Log Modal / Card */}
      {showAddLogModal && authRole === 'admin' && (
        <div className="bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 rounded-3xl p-6 shadow-md">
          <div className="flex items-center justify-between pb-3 border-b border-emerald-200 dark:border-emerald-800 mb-4">
            <h3 className="text-base font-bold text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <span>{language === 'bn' ? 'নতুন অফিশিয়াল অডিট ও গেজেট ভেরিফিকেশন লগ' : 'New Official Audit Entry'}</span>
            </h3>
            <button
              onClick={() => setShowAddLogModal(false)}
              className="p-1 rounded-lg hover:bg-emerald-100 dark:hover:bg-emerald-900 text-emerald-700 dark:text-emerald-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleCreateLog} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'টার্গেট এনটিটি / ক্যাটাগরি' : 'Target Entity / Category'}
              </label>
              <input
                type="text"
                placeholder="e.g. NID Service / Land Tax / Passport"
                value={newLogEntity}
                onChange={(e) => setNewLogEntity(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                required
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'এনটিটির নাম / গেজেট নম্বর' : 'Entity Name / Gazette No'}
              </label>
              <input
                type="text"
                placeholder="e.g. বাংলাদেশ শ্রম আইন গেজেট ২০২৩"
                value={newLogName}
                onChange={(e) => setNewLogName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'অ্যাকশন টাইপ' : 'Action Type'}
              </label>
              <select
                value={newLogAction}
                onChange={(e) => setNewLogAction(e.target.value as 'verified' | 'updated' | 'audited')}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              >
                <option value="verified">VERIFIED (যাচাইকৃত)</option>
                <option value="updated">UPDATED (হালনাগাদ)</option>
                <option value="audited">AUDITED (নিরীক্ষিত)</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'অডিটর স্বাক্ষর' : 'Auditor Signature'}
              </label>
              <input
                type="text"
                value={newLogAuditor}
                onChange={(e) => setNewLogAuditor(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'bn' ? 'ভেরিফিকেশন নোট ও রেফারেন্স' : 'Verification Notes & Official Reference'}
              </label>
              <textarea
                rows={2}
                placeholder="অফিসিয়াল গেজেট ও ওয়েবসাইটের তথ্যের সাথে মিলিয়ে যাচাই সম্পন্ন হয়েছে..."
                value={newLogNotes}
                onChange={(e) => setNewLogNotes(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                required
              />
            </div>

            <div className="sm:col-span-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddLogModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold"
              >
                {language === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow"
              >
                {language === 'bn' ? 'সংরক্ষণ ও প্রকাশ করুন' : 'Save & Publish Log'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 2. Citizen Feedback & Correction Submissions */}
      {consoleTab === 'reports' && (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileCheck className="w-4 h-4 text-emerald-600" />
              <span>
                {language === 'bn'
                  ? 'নাগরিক ফিডব্যাক ও তথ্যের ভুল সংশোধন আবেদন'
                  : 'Citizen Correction Submissions'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'bn'
                ? 'ব্যবহারকারীদের পাঠানো ত্রুটি প্রতিবেদন ও প্রস্তাবিত সংশোধনী পর্যালোচনা করুন।'
                : 'User-submitted feedback and error reports awaiting administrator audit.'}
            </p>
          </div>

          {reports.length > 0 && authRole === 'admin' && (
            <button
              onClick={clearReports}
              className="text-xs text-red-600 hover:underline flex items-center gap-1 font-semibold"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'সকল রিপোর্ট মুছুন' : 'Clear All'}</span>
            </button>
          )}
        </div>

        {reports.length === 0 ? (
          <div className="text-center py-8 text-slate-400">
            <CheckCircle className="w-8 h-8 mx-auto mb-2 text-emerald-600" />
            <p className="text-xs">
              {language === 'bn'
                ? 'বর্তমানে কোনো অনিষ্পন্ন সংশোধন আবেদন নেই। সকল তথ্য হালনাগাদ রয়েছে।'
                : 'No pending correction reports. All published datasets verified.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs space-y-2"
              >
                <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                  <span className="flex items-center gap-2">
                    <span>
                      {rep.entityTitle} ({rep.entityType})
                    </span>
                    {rep.status === 'approved' && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 text-[10px]">
                        {language === 'bn' ? 'অনুমোদিত' : 'Approved'}
                      </span>
                    )}
                    {rep.status === 'rejected' && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 text-[10px]">
                        {language === 'bn' ? 'বাতিলকৃত' : 'Rejected'}
                      </span>
                    )}
                  </span>
                  <span className="text-[11px] font-normal text-slate-400">{rep.submittedAt}</span>
                </div>

                <div className="text-red-700 dark:text-red-400">
                  <strong>{language === 'bn' ? 'চিহ্নিত ভুল:' : 'Reported Error:'}</strong>{' '}
                  {rep.reportedError}
                </div>
                <div className="text-emerald-700 dark:text-emerald-400">
                  <strong>{language === 'bn' ? 'প্রস্তাবিত সঠিক তথ্য:' : 'Suggested Value:'}</strong>{' '}
                  {rep.suggestedCorrection}
                </div>
                {rep.reporterContact && (
                  <div className="text-slate-500 text-[11px]">
                    {language === 'bn' ? 'প্রেরক:' : 'Contact:'} {rep.reporterContact}
                  </div>
                )}

                {/* Action buttons for admin and editor */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleApproveReport(rep.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold hover:bg-emerald-200 transition text-[11px]"
                  >
                    <Check className="w-3 h-3" />
                    <span>{language === 'bn' ? 'অনুমোদন ও সংশোধন গ্রহণ' : 'Approve'}</span>
                  </button>
                  <button
                    onClick={() => handleRejectReport(rep.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 font-bold hover:bg-rose-200 transition text-[11px]"
                  >
                    <X className="w-3 h-3" />
                    <span>{language === 'bn' ? 'বাতিল' : 'Reject'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      )}

      {/* 3. Citizen Feedback & Category Proposals Review Section */}
      {consoleTab === 'feedback' && (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <FileSpreadsheet className="w-4 h-4 text-teal-600" />
              <span>
                {language === 'bn'
                  ? 'নাগরিক প্রস্তাবনা ও অনুপস্থিত তথ্য রিপোর্ট নিরীক্ষা'
                  : 'Citizen Proposals & Missing Info Audit'}
              </span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {language === 'bn'
                ? 'নাগরিকদের পাঠানো নতুন সেবা ক্যাটাগরি প্রস্তাব ও অনুপস্থিত তথ্যের তালিকা।'
                : 'Review user-submitted service category suggestions and missing directory records.'}
            </p>
          </div>

          <span className="text-xs font-mono font-bold text-teal-700 dark:text-teal-400 bg-teal-50 dark:bg-teal-950 px-2.5 py-1 rounded-xl">
            {citizenFeedbacks.length}টি রিপোর্ট
          </span>
        </div>

        {citizenFeedbacks.length === 0 ? (
          <div className="text-center py-6 text-slate-400 text-xs">
            <CheckCircle className="w-7 h-7 mx-auto mb-1.5 text-teal-600" />
            <p>
              {language === 'bn'
                ? 'বর্তমানে ব্যবহারকারীদের কোনো নতুন রিপোর্ট নেই।'
                : 'No pending citizen proposals.'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {citizenFeedbacks.map((item) => (
              <div
                key={item.id}
                className="p-4 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs space-y-2"
              >
                <div className="flex items-center justify-between font-bold text-slate-900 dark:text-white">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] bg-slate-200 dark:bg-slate-700 px-1.5 py-0.5 rounded">
                      {item.id}
                    </span>
                    <span className="text-xs">{item.title}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 dark:bg-teal-950 dark:text-teal-300">
                      {item.category}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.status === 'implemented'
                        ? 'bg-emerald-100 text-emerald-800'
                        : item.status === 'approved'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-slate-600 dark:text-slate-300 text-xs bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800">
                  {item.description}
                </p>

                {item.suggestedSolutionOrSource && (
                  <div className="text-[11px] text-slate-500">
                    <strong>{language === 'bn' ? 'প্রস্তাবিত উৎস:' : 'Source:'}</strong> {item.suggestedSolutionOrSource}
                  </div>
                )}

                {item.contactInfo && (
                  <div className="text-[11px] text-slate-400">
                    {item.contactName ? `${item.contactName} (${item.contactInfo})` : item.contactInfo}
                  </div>
                )}

                {/* Audit Action Buttons */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-end gap-2">
                  <button
                    onClick={() => handleUpdateFeedbackStatus(item.id, 'approved')}
                    className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 font-bold hover:bg-blue-200 transition text-[11px]"
                  >
                    {language === 'bn' ? 'অনুমোদন করুন' : 'Approve'}
                  </button>
                  <button
                    onClick={() => handleUpdateFeedbackStatus(item.id, 'implemented')}
                    className="px-2.5 py-1 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-bold hover:bg-emerald-200 transition text-[11px]"
                  >
                    {language === 'bn' ? 'ডিরেক্টরিতে যুক্ত হিসেবে চিহ্নিত করুন' : 'Mark Implemented'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      )}

      {/* 4. Revision History Log */}
      {consoleTab === 'audit' && (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
          <History className="w-4 h-4 text-emerald-600" />
          <span>{language === 'bn' ? 'অফিশিয়াল অডিট ও রিভিশন হিস্ট্রি' : 'Official Revision & Audit History'}</span>
        </h3>
        <p className="text-xs text-slate-500 mb-4">
          {language === 'bn'
            ? 'প্রতিটি পরিবর্তনের সময়কাল, যাচাইকারী এবং প্রাতিষ্ঠানিক রেফারেন্স গেজেট নোট।'
            : 'Exact timestamp, verified entity, assigned auditor, and gazette validation notes.'}
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500">
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'বিষয়বস্তু' : 'Target Entity'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'অ্যাকশন' : 'Action'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'অডিটর' : 'Auditor'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'সময়কাল' : 'Timestamp'}</th>
                <th className="py-2.5 px-3 font-semibold">{language === 'bn' ? 'নোট / যাচাই ভিত্তি' : 'Verification Notes'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {logs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                    {log.targetEntity}
                    <span className="block text-[11px] font-normal text-slate-500">{log.entityName}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 px-3 font-medium text-slate-700 dark:text-slate-300">
                    {log.auditor}
                  </td>
                  <td className="py-3 px-3 text-slate-500">
                    {log.timestamp}
                  </td>
                  <td className="py-3 px-3 text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed">
                    {log.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      )}
    </div>
  );
};
