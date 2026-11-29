import React, { useState } from 'react';
import {
  X,
  Shield,
  ShieldAlert,
  UserCheck,
  Edit3,
  CheckCircle2,
  Lock,
  Unlock,
  Key,
  Sparkles,
  ArrowRight,
  Info,
} from 'lucide-react';
import { Language, UserRole } from '../types';
import { USER_ROLES } from '../hooks/useUserRole';

interface RoleSwitcherModalProps {
  language: Language;
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
  onNavigateToConsole?: () => void;
}

export const RoleSwitcherModal: React.FC<RoleSwitcherModalProps> = ({
  language,
  isOpen,
  onClose,
  currentRole,
  onSelectRole,
  onNavigateToConsole,
}) => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentRole);
  const [passkeyInput, setPasskeyInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [showQuickPass, setShowQuickPass] = useState(false);

  if (!isOpen) return null;

  const roleList: UserRole[] = ['user', 'editor', 'moderator', 'admin'];

  const getRoleIcon = (role: UserRole) => {
    switch (role) {
      case 'user':
        return <UserCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 'editor':
        return <Edit3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />;
      case 'moderator':
        return <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      case 'admin':
        return <ShieldAlert className="w-5 h-5 text-rose-600 dark:text-rose-400" />;
    }
  };

  const handleApplyRole = (roleToApply: UserRole) => {
    setAuthError('');
    onSelectRole(roleToApply);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-6">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white p-5 sm:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center border border-white/20">
                <Shield className="w-5 h-5 text-emerald-300" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-black tracking-tight">
                  {language === 'bn' ? 'ব্যবহারকারী ভূমিকা নির্বাচন' : 'Citizen Portal Role Switcher'}
                </h3>
                <p className="text-xs text-emerald-200/90 mt-0.5">
                  {language === 'bn'
                    ? 'নাগরিক, সম্পাদক, মডারেটর অথবা অ্যাডমিন রোলে সুইচ করুন'
                    : 'Switch between Citizen, Editor, Moderator, or Admin roles'}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {roleList.map((r) => {
              const info = USER_ROLES[r];
              const isSelected = selectedRole === r;
              const isCurrent = currentRole === r;

              return (
                <div
                  key={r}
                  onClick={() => setSelectedRole(r)}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition relative flex flex-col justify-between ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/50 dark:bg-emerald-950/30 shadow-md'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getRoleIcon(r)}
                        <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                          {language === 'bn' ? info.badgeBn : info.badgeEn}
                        </span>
                      </div>
                      {isCurrent && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                          {language === 'bn' ? 'বর্তমান' : 'Active'}
                        </span>
                      )}
                    </div>
                    <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 mb-1">
                      {language === 'bn' ? info.labelBn : info.labelEn}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">
                      {language === 'bn' ? info.descriptionBn : info.descriptionEn}
                    </p>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                    <span className="text-[10px] font-medium text-slate-500 block truncate">
                      {language === 'bn'
                        ? `অনুমতি: ${info.permissionsBn[0]}`
                        : `Scope: ${info.permissionsEn[0]}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Role Details and Quick Activation */}
          <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-bold text-slate-900 dark:text-white">
                  {language === 'bn' ? 'নির্বাচিত রোলের সক্ষমতা:' : 'Selected Role Capabilities:'}
                </span>
              </div>
              <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${USER_ROLES[selectedRole].color}`}>
                {language === 'bn' ? USER_ROLES[selectedRole].badgeBn : USER_ROLES[selectedRole].badgeEn}
              </span>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300">
              {(language === 'bn'
                ? USER_ROLES[selectedRole].permissionsBn
                : USER_ROLES[selectedRole].permissionsEn
              ).map((perm, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span className="truncate">{perm}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 sm:p-6 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            {language === 'bn'
              ? 'যেকোনো সময় কোনো অতিরিক্ত বাধা ছাড়াই রোল পরিবর্তন করা যাবে।'
              : 'Switch roles anytime instantly for testing or management.'}
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {language === 'bn' ? 'বাতিল' : 'Cancel'}
            </button>
            <button
              onClick={() => handleApplyRole(selectedRole)}
              className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-[#006A4E] hover:bg-[#00543E] text-white text-xs font-bold transition shadow-md flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>
                {language === 'bn'
                  ? `${USER_ROLES[selectedRole].badgeBn} মোড চালু করুন`
                  : `Activate ${USER_ROLES[selectedRole].badgeEn}`}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
