import { readJsonFile, writeJsonFile } from './db.ts';

export interface QualityIssue {
  id: string;
  type: 'broken_route' | 'missing_source' | 'duplicate_id' | 'stale_verification' | 'schema_violation';
  severity: 'low' | 'medium' | 'high' | 'critical';
  resource: string;
  details: string;
  suggestedAction: string;
  status: 'open' | 'reviewed' | 'resolved';
  detectedAt: string;
}

export interface QualityReport {
  lastScannedAt: string;
  totalIssues: number;
  criticalCount: number;
  openCount: number;
  resolvedCount: number;
  scannedRoutesCount: number;
  issues: QualityIssue[];
}

// Permitted internal routes to verify
const INTERNAL_APP_ROUTES = [
  'home',
  'emergency',
  'calculators',
  'drafts',
  'services',
  'dailyhub',
  'megahub',
  'tickets',
  'police',
  'representatives',
  'superhub',
  'locations',
  'administration',
  'encyclopedia',
  'directory',
  'statistics',
  'notices',
  'feedback',
  'verifier',
];

export function runDataQualityScan(): QualityReport {
  const issues: QualityIssue[] = [];
  const now = new Date().toISOString();

  // 1. Verify Internal Routes
  INTERNAL_APP_ROUTES.forEach((route) => {
    // Basic route syntax test
    if (!route || route.length === 0) {
      issues.push({
        id: `iss-route-${route}`,
        type: 'broken_route',
        severity: 'high',
        resource: `Route /${route}`,
        details: 'Route identifier is empty or invalid.',
        suggestedAction: 'Ensure route string matches registered App.tsx tab ID.',
        status: 'open',
        detectedAt: now,
      });
    }
  });

  // 2. Data Quality Checks on Citizen Services & Hotlines
  const citizenFeedbacks = readJsonFile<any[]>('onebd_citizen_feedbacks.json', []);
  citizenFeedbacks.forEach((fb, idx) => {
    if (!fb.title || fb.title.length < 3) {
      issues.push({
        id: `iss-fb-${fb.id || idx}`,
        type: 'schema_violation',
        severity: 'medium',
        resource: `Citizen Feedback #${fb.id || idx}`,
        details: 'Title is too short or missing in submission.',
        suggestedAction: 'Review feedback record and add standard summary.',
        status: 'open',
        detectedAt: now,
      });
    }
  });

  // 3. Check for any stale verification logs
  const logs = readJsonFile<any[]>('onebd_revision_logs.json', []);
  if (logs.length === 0) {
    issues.push({
      id: 'iss-audit-empty',
      type: 'stale_verification',
      severity: 'medium',
      resource: 'Revision Logs Ledger',
      details: 'Audit revision logs currently empty; regular ISO gazette re-validation required.',
      suggestedAction: 'Perform weekly gazette verification and record new audit log entry.',
      status: 'open',
      detectedAt: now,
    });
  }

  // Read existing resolved issues to preserve user actions
  const existingReport = readJsonFile<QualityReport | null>('quality_report.json', null);
  const resolvedIds = new Set(
    existingReport?.issues.filter((i) => i.status === 'resolved').map((i) => i.id) || []
  );

  const mergedIssues = issues.map((iss) => {
    if (resolvedIds.has(iss.id)) {
      return { ...iss, status: 'resolved' as const };
    }
    return iss;
  });

  const criticalCount = mergedIssues.filter((i) => i.severity === 'critical' && i.status !== 'resolved').length;
  const openCount = mergedIssues.filter((i) => i.status === 'open').length;
  const resolvedCount = mergedIssues.filter((i) => i.status === 'resolved').length;

  const report: QualityReport = {
    lastScannedAt: now,
    totalIssues: mergedIssues.length,
    criticalCount,
    openCount,
    resolvedCount,
    scannedRoutesCount: INTERNAL_APP_ROUTES.length,
    issues: mergedIssues,
  };

  writeJsonFile('quality_report.json', report);
  return report;
}

export function getQualityReport(): QualityReport {
  const existing = readJsonFile<QualityReport | null>('quality_report.json', null);
  if (existing) return existing;
  return runDataQualityScan();
}

export function resolveQualityIssue(issueId: string): boolean {
  const report = getQualityReport();
  report.issues = report.issues.map((iss) =>
    iss.id === issueId ? { ...iss, status: 'resolved' } : iss
  );
  report.openCount = report.issues.filter((i) => i.status === 'open').length;
  report.resolvedCount = report.issues.filter((i) => i.status === 'resolved').length;
  writeJsonFile('quality_report.json', report);
  return true;
}
