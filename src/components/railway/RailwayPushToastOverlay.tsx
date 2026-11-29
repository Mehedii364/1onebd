import React from 'react';
import { AlertTriangle, BellRing, Clock, MapPin, TrainFront, X } from 'lucide-react';
import type { Language } from '../../types';
import type { RailwayPushInboxItem } from '../../types/railwayTypes';

interface RailwayPushToastOverlayProps {
  language: Language;
  toasts: RailwayPushInboxItem[];
  onDismiss: (id: string) => void;
  onOpenTrain: (trainId: string | null, toastId: string) => void;
}

export const RailwayPushToastOverlay: React.FC<RailwayPushToastOverlayProps> = ({
  language,
  toasts,
  onDismiss,
  onOpenTrain,
}) => {
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed top-20 right-4 z-50 flex flex-col gap-2.5 w-[min(360px,calc(100vw-2rem))]"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const isCritical = toast.severity === 'critical';
        const isWarning = toast.severity === 'warning';
        const Icon = isCritical
          ? AlertTriangle
          : toast.eventType === 'station_update' || toast.eventType === 'approaching_station'
            ? MapPin
            : toast.eventType === 'delay_update'
              ? Clock
              : BellRing;

        return (
          <div
            key={toast.id}
            className={`rounded-2xl border p-4 shadow-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-transform ${
              isCritical
                ? 'border-red-300 dark:border-red-800'
                : isWarning
                  ? 'border-amber-300 dark:border-amber-800'
                  : 'border-emerald-300 dark:border-emerald-800'
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isCritical
                      ? 'text-red-600 dark:text-red-400'
                      : isWarning
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-[#006A4E] dark:text-emerald-400'
                  }`}
                />
                <span className="line-clamp-1">
                  {language === 'bn' ? 'রেলওয়ে স্ট্যাটাস অ্যালার্ট' : 'Railway Status Alert'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onDismiss(toast.id)}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label={language === 'bn' ? 'বন্ধ করুন' : 'Dismiss'}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-1.5 text-sm font-bold leading-snug">
              {language === 'bn' ? toast.titleBn : toast.titleEn}
            </div>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'bn' ? toast.messageBn : toast.messageEn}
            </p>

            <div className="mt-3 flex items-center justify-between gap-2 text-[11px] text-slate-500">
              <span className="truncate">{toast.sourceName}</span>
              <button
                type="button"
                onClick={() => onOpenTrain(toast.trainId, toast.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#006A4E] text-white font-bold whitespace-nowrap shrink-0 cursor-pointer hover:bg-[#00553e]"
              >
                <TrainFront className="w-3 h-3" />
                <span>{language === 'bn' ? 'ট্রেন দেখুন' : 'Inspect'}</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
