import crypto from 'crypto';
import type {
  RailwayLivePosition,
  RailwayNotice,
  RailwayStation,
  RailwayStatusEvent,
  RailwayTrain,
} from '../../src/types/railwayTypes.ts';

type EventSubscriber = (event: RailwayStatusEvent) => void;

const subscribers = new Set<EventSubscriber>();

export function subscribeRailwayEvents(cb: EventSubscriber): () => void {
  subscribers.add(cb);
  return () => {
    subscribers.delete(cb);
  };
}

export function emitRailwayStatusEvents(events: RailwayStatusEvent[]): void {
  if (events.length === 0) return;
  for (const ev of events) {
    for (const cb of subscribers) {
      try {
        cb(ev);
      } catch {
        // Ignore individual stream write failures
      }
    }
  }
}

export function detectTrainPositionChangeEvent(params: {
  train: RailwayTrain;
  stationsMap: Map<string, RailwayStation>;
  prevPos?: RailwayLivePosition;
  nextPos: RailwayLivePosition;
}): RailwayStatusEvent | null {
  const { train, stationsMap, prevPos, nextPos } = params;
  const prevState = prevPos?.trackingState || 'DATA_UNAVAILABLE';
  const nextState = nextPos.trackingState;
  const prevDelay = prevPos?.delayMinutes ?? null;
  const nextDelay = nextPos.delayMinutes ?? null;
  const prevStationId = prevPos?.currentStationId ?? null;
  const nextStationId = nextPos.currentStationId ?? null;

  const stateChanged = prevState !== nextState;
  const delayChanged = prevDelay !== nextDelay && nextDelay !== null;
  const stationChanged = Boolean(nextStationId) && prevStationId !== nextStationId;
  const locationChanged =
    Boolean(nextPos.lastReportedLocation) &&
    nextPos.lastReportedLocation !== (prevPos?.lastReportedLocation ?? null);

  if (!stateChanged && !delayChanged && !stationChanged && !locationChanged) {
    return null;
  }

  const station = nextStationId ? stationsMap.get(nextStationId) || null : null;
  const stationNameBn = station?.nameBn || null;
  const stationNameEn = station?.nameEn || null;
  const nowIso = new Date().toISOString();
  const id = `rwe-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;

  // 1. Delay or Major Delay escalation
  const isDelayEvent =
    (nextState === 'DELAYED' && (stateChanged || delayChanged || stationChanged)) ||
    (delayChanged && (nextDelay ?? 0) > 0 && (prevDelay === null || nextDelay! > prevDelay));

  if (isDelayEvent) {
    const mins = nextDelay ?? 0;
    const isMajor = mins >= 15 || mins === 0;
    const locSuffixEn = stationNameEn
      ? ` near ${stationNameEn}`
      : nextPos.lastReportedLocation
        ? ` (${nextPos.lastReportedLocation})`
        : '';
    const locSuffixBn = stationNameBn
      ? ` (${stationNameBn})`
      : nextPos.lastReportedLocation
        ? ` (${nextPos.lastReportedLocation})`
        : '';

    return {
      id,
      trainId: train.id,
      trainNumber: train.trainNumber,
      trainNameBn: train.nameBn,
      trainNameEn: train.nameEn,
      eventType: isMajor ? 'major_delay' : 'delay_update',
      severity: isMajor ? 'critical' : 'warning',
      previousState: prevState,
      newState: nextState,
      delayMinutes: nextDelay,
      previousDelayMinutes: prevDelay,
      stationId: nextStationId,
      stationNameBn,
      stationNameEn,
      titleBn:
        mins > 0
          ? `${isMajor ? 'বড় বিলম্ব' : 'বিলম্ব আপডেট'}: ${train.nameBn} (#${train.trainNumber}) +${mins} মিনিট`
          : `বিলম্ব সতর্কতা: ${train.nameBn} (#${train.trainNumber})`,
      titleEn:
        mins > 0
          ? `${isMajor ? 'Major Delay' : 'Delay Update'}: ${train.nameEn} (#${train.trainNumber}) +${mins} min`
          : `Delay Alert: ${train.nameEn} (#${train.trainNumber})`,
      messageBn:
        mins > 0
          ? `${train.nameBn} (#${train.trainNumber}) ট্রেনটি বর্তমানে ${mins} মিনিট বিলম্বে চলছে${locSuffixBn}। উৎস: ${nextPos.sourceName}।`
          : `${train.nameBn} (#${train.trainNumber}) ট্রেনটির চলাচলে বিলম্ব রিপোর্ট করা হয়েছে${locSuffixBn}।`,
      messageEn:
        mins > 0
          ? `${train.nameEn} (#${train.trainNumber}) is currently delayed by ${mins} min${locSuffixEn}. Source: ${nextPos.sourceName}.`
          : `${train.nameEn} (#${train.trainNumber}) is currently reported DELAYED${locSuffixEn}. Source: ${nextPos.sourceName}.`,
      sourceName: nextPos.sourceName,
      sourceUrl: nextPos.sourceUrl,
      createdAt: nowIso,
    };
  }

  // 2. Station Arrival / Approaching / Station Change
  if (
    nextState === 'AT_STATION' ||
    nextState === 'APPROACHING_STATION' ||
    stationChanged
  ) {
    const isApproaching = nextState === 'APPROACHING_STATION';
    const placeBn = stationNameBn || nextPos.lastReportedLocation || 'নির্ধারিত স্টেশন';
    const placeEn = stationNameEn || nextPos.lastReportedLocation || 'scheduled station';

    return {
      id,
      trainId: train.id,
      trainNumber: train.trainNumber,
      trainNameBn: train.nameBn,
      trainNameEn: train.nameEn,
      eventType: isApproaching ? 'approaching_station' : 'station_update',
      severity: 'info',
      previousState: prevState,
      newState: nextState,
      delayMinutes: nextDelay,
      previousDelayMinutes: prevDelay,
      stationId: nextStationId,
      stationNameBn,
      stationNameEn,
      titleBn: isApproaching
        ? `স্টেশনের নিকটবর্তী: ${train.nameBn} (#${train.trainNumber}) → ${placeBn}`
        : `স্টেশন আপডেট: ${train.nameBn} (#${train.trainNumber}) · ${placeBn}`,
      titleEn: isApproaching
        ? `Approaching Station: ${train.nameEn} (#${train.trainNumber}) → ${placeEn}`
        : `Station Update: ${train.nameEn} (#${train.trainNumber}) · ${placeEn}`,
      messageBn: isApproaching
        ? `${train.nameBn} (#${train.trainNumber}) শীঘ্রই ${placeBn} স্টেশনে পৌঁছাবে।`
        : `${train.nameBn} (#${train.trainNumber}) বর্তমানে ${placeBn} অবস্থানে/স্টেশনে রিপোর্ট করা হয়েছে।`,
      messageEn: isApproaching
        ? `${train.nameEn} (#${train.trainNumber}) is approaching ${placeEn}.`
        : `${train.nameEn} (#${train.trainNumber}) updated at ${placeEn}.`,
      sourceName: nextPos.sourceName,
      sourceUrl: nextPos.sourceUrl,
      createdAt: nowIso,
    };
  }

  // 3. Live / On-Time recovery or activation
  if ((nextState === 'LIVE' || nextState === 'ON_TIME') && stateChanged) {
    const locEn = nextPos.lastReportedLocation ? ` (${nextPos.lastReportedLocation})` : '';
    const locBn = nextPos.lastReportedLocation ? ` (${nextPos.lastReportedLocation})` : '';
    return {
      id,
      trainId: train.id,
      trainNumber: train.trainNumber,
      trainNameBn: train.nameBn,
      trainNameEn: train.nameEn,
      eventType: 'live_active',
      severity: 'info',
      previousState: prevState,
      newState: nextState,
      delayMinutes: nextDelay,
      previousDelayMinutes: prevDelay,
      stationId: nextStationId,
      stationNameBn,
      stationNameEn,
      titleBn:
        nextState === 'ON_TIME'
          ? `নির্ধারিত সময়ে: ${train.nameBn} (#${train.trainNumber})`
          : `লাইভ ট্র্যাকিং সক্রিয়: ${train.nameBn} (#${train.trainNumber})`,
      titleEn:
        nextState === 'ON_TIME'
          ? `On Time: ${train.nameEn} (#${train.trainNumber})`
          : `Live Signal Active: ${train.nameEn} (#${train.trainNumber})`,
      messageBn: `${train.nameBn} (#${train.trainNumber}) এর অবস্থান এখন ${nextState === 'ON_TIME' ? 'নির্ধারিত সময়ে' : 'লাইভ'}${locBn}।`,
      messageEn: `${train.nameEn} (#${train.trainNumber}) status is now ${nextState}${locEn}.`,
      sourceName: nextPos.sourceName,
      sourceUrl: nextPos.sourceUrl,
      createdAt: nowIso,
    };
  }

  // 4. Stale / Unavailable transition from an active state
  if (
    (nextState === 'STALE_DATA' || nextState === 'DATA_UNAVAILABLE') &&
    stateChanged &&
    prevState !== 'DATA_UNAVAILABLE'
  ) {
    return {
      id,
      trainId: train.id,
      trainNumber: train.trainNumber,
      trainNameBn: train.nameBn,
      trainNameEn: train.nameEn,
      eventType: 'stale_or_unavailable',
      severity: 'warning',
      previousState: prevState,
      newState: nextState,
      delayMinutes: nextDelay,
      previousDelayMinutes: prevDelay,
      stationId: nextStationId,
      stationNameBn,
      stationNameEn,
      titleBn:
        nextState === 'STALE_DATA'
          ? `পুরোনো টেলিমেট্রি: ${train.nameBn} (#${train.trainNumber})`
          : `লাইভ ডেটা অনুপলব্ধ: ${train.nameBn} (#${train.trainNumber})`,
      titleEn:
        nextState === 'STALE_DATA'
          ? `Stale Telemetry: ${train.nameEn} (#${train.trainNumber})`
          : `Live Tracking Unavailable: ${train.nameEn} (#${train.trainNumber})`,
      messageBn: nextPos.unavailableReasonBn || `${train.nameBn} (#${train.trainNumber}) এর লাইভ সিগন্যাল বর্তমানে অনুপলব্ধ বা পুরোনো।`,
      messageEn: nextPos.unavailableReasonEn || `Live telemetry for ${train.nameEn} (#${train.trainNumber}) is now ${nextState}.`,
      sourceName: nextPos.sourceName,
      sourceUrl: nextPos.sourceUrl,
      createdAt: nowIso,
    };
  }

  return null;
}

export function createScheduleChangeEvent(params: {
  prevTrain: RailwayTrain;
  nextTrain: RailwayTrain;
}): RailwayStatusEvent | null {
  const { prevTrain, nextTrain } = params;
  const changesEn: string[] = [];
  const changesBn: string[] = [];

  if (prevTrain.departureTime !== nextTrain.departureTime) {
    changesEn.push(`Departure ${prevTrain.departureTime} → ${nextTrain.departureTime}`);
    changesBn.push(`প্রস্থান ${prevTrain.departureTime} → ${nextTrain.departureTime}`);
  }
  if (prevTrain.arrivalTime !== nextTrain.arrivalTime) {
    changesEn.push(`Arrival ${prevTrain.arrivalTime} → ${nextTrain.arrivalTime}`);
    changesBn.push(`আগমন ${prevTrain.arrivalTime} → ${nextTrain.arrivalTime}`);
  }
  if (prevTrain.offDayEn !== nextTrain.offDayEn) {
    changesEn.push(`Off-day: ${nextTrain.offDayEn}`);
    changesBn.push(`সাপ্তাহিক ছুটি: ${nextTrain.offDayBn}`);
  }
  if (prevTrain.isActive !== nextTrain.isActive) {
    changesEn.push(nextTrain.isActive ? 'Service Reactivated' : 'Service Suspended');
    changesBn.push(nextTrain.isActive ? 'সার্ভিস পুনঃচালু' : 'সার্ভিস সাময়িক বন্ধ');
  }

  if (changesEn.length === 0) return null;

  return {
    id: `rwe-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    trainId: nextTrain.id,
    trainNumber: nextTrain.trainNumber,
    trainNameBn: nextTrain.nameBn,
    trainNameEn: nextTrain.nameEn,
    eventType: 'schedule_change',
    severity: nextTrain.isActive ? 'warning' : 'critical',
    previousState: null,
    newState: null,
    delayMinutes: null,
    previousDelayMinutes: null,
    stationId: nextTrain.originStationId,
    stationNameBn: null,
    stationNameEn: null,
    titleBn: `সময়সূচি পরিবর্তন: ${nextTrain.nameBn} (#${nextTrain.trainNumber})`,
    titleEn: `Schedule Update: ${nextTrain.nameEn} (#${nextTrain.trainNumber})`,
    messageBn: `${nextTrain.nameBn} (#${nextTrain.trainNumber}): ${changesBn.join(' · ')}।`,
    messageEn: `${nextTrain.nameEn} (#${nextTrain.trainNumber}): ${changesEn.join(' · ')}.`,
    sourceName: nextTrain.sourceName,
    sourceUrl: nextTrain.sourceUrl,
    createdAt: new Date().toISOString(),
  };
}

export function createNoticeStatusEvent(notice: RailwayNotice): RailwayStatusEvent {
  return {
    id: `rwe-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
    trainId: null,
    trainNumber: null,
    trainNameBn: null,
    trainNameEn: null,
    eventType: 'official_notice',
    severity: notice.severity,
    previousState: null,
    newState: null,
    delayMinutes: null,
    previousDelayMinutes: null,
    stationId: null,
    stationNameBn: null,
    stationNameEn: null,
    titleBn: `রেলওয়ে বিজ্ঞপ্তি: ${notice.titleBn}`,
    titleEn: `Railway Notice: ${notice.titleEn}`,
    messageBn: notice.summaryBn,
    messageEn: notice.summaryEn,
    sourceName: notice.sourceName,
    sourceUrl: notice.sourceUrl,
    createdAt: notice.publishedAt || new Date().toISOString(),
  };
}
