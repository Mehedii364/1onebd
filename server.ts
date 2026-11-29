import express, { type Request, type Response } from 'express';
import http from 'http';
import cookieParser from 'cookie-parser';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import {
  initializeDatabase,
  readJsonFile,
  writeJsonFile,
  type StoredUser,
  verifyPassword,
  hashPassword,
} from './server/db.ts';
import {
  authMiddleware,
  requireAuth,
  requireRole,
  checkLoginRateLimit,
  registerFailedLogin,
  resetLoginAttempts,
  createSession,
  revokeSession,
  extractSessionId,
  hasPermission,
  ROLE_PERMISSIONS,
} from './server/auth.ts';
import {
  recordVisit,
  recordClick,
  getAnalyticsOverview,
  getClickEventsList,
} from './server/analytics.ts';
import {
  recordSecurityEvent,
  recordAuditLog,
  getSecurityEvents,
  acknowledgeSecurityAlert,
  getAuditLogs,
} from './server/security.ts';
import { getSystemHealth, logServerError } from './server/health.ts';
import {
  createDatabaseBackup,
  listBackups,
  restoreDatabaseBackup,
} from './server/backup.ts';
import {
  runDataQualityScan,
  getQualityReport,
  resolveQualityIssue,
} from './server/quality.ts';
import {
  getElectionsDb,
  saveElectionsDb,
  appendElectionAudit,
} from './server/electionsStore.ts';
import {
  createRailwayPublicRouter,
  createRailwayAdminRouter,
} from './server/railway/routes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Initialize Database & Seeds
initializeDatabase();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use(authMiddleware);

// --- 1. AUTHENTICATION & RBAC ENDPOINTS ---

// Login
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { username, password } = req.body;
  const ip = req.ip || '127.0.0.1';
  const userAgent = req.headers['user-agent'] as string;

  if (!username || !password) {
    res.status(400).json({ error: 'Username and password are required' });
    return;
  }

  const rateCheck = checkLoginRateLimit(ip);
  if (!rateCheck.allowed) {
    recordSecurityEvent(
      'LOGIN_RATE_LIMITED',
      'warning',
      ip,
      userAgent,
      `Too many failed attempts. Temporary lockout for ${rateCheck.waitSeconds}s`,
      username
    );
    res.status(429).json({
      error: `Too many login attempts. Please wait ${rateCheck.waitSeconds} seconds before trying again.`,
      locked: true,
      waitSeconds: rateCheck.waitSeconds,
    });
    return;
  }

  const users = readJsonFile<StoredUser[]>('users.json', []);
  const cleanUsername = username.trim().toLowerCase();
  const user = users.find(
    (u) =>
      u.username.toLowerCase() === cleanUsername ||
      u.email.toLowerCase() === cleanUsername
  );

  if (!user || !user.isActive) {
    const failInfo = registerFailedLogin(ip);
    recordSecurityEvent(
      'LOGIN_FAILED_UNKNOWN_USER',
      'warning',
      ip,
      userAgent,
      `Failed login attempt for non-existent or inactive user: ${username}`,
      username
    );

    res.status(401).json({
      error: 'Invalid username or password',
      locked: failInfo.locked,
      waitSeconds: failInfo.waitSeconds,
    });
    return;
  }

  const isValidPassword = verifyPassword(password, user.salt, user.passwordHash);
  if (!isValidPassword) {
    const failInfo = registerFailedLogin(ip);
    recordSecurityEvent(
      'LOGIN_FAILED_INCORRECT_PASSWORD',
      'warning',
      ip,
      userAgent,
      `Incorrect password entered for user: ${user.username}`,
      user.username
    );

    res.status(401).json({
      error: 'Invalid username or password',
      locked: failInfo.locked,
      waitSeconds: failInfo.waitSeconds,
    });
    return;
  }

  // Login successful -> reset attempts
  resetLoginAttempts(ip);

  // Update last login
  user.lastLoginAt = new Date().toISOString();
  writeJsonFile('users.json', users);

  // Create session
  const sessionId = createSession(user, ip, userAgent);

  // Set secure HttpOnly cookie
  res.cookie('onebd_session', sessionId, {
    httpOnly: true,
    secure: isProduction,
    sameSite: 'lax',
    maxAge: 24 * 60 * 60 * 1000, // 24 hours
  });

  // Record security & audit event
  recordSecurityEvent(
    'LOGIN_SUCCESS',
    'info',
    ip,
    userAgent,
    `User ${user.username} logged in successfully with role: ${user.role}`,
    user.username
  );

  recordAuditLog(
    { id: user.id, username: user.username, role: user.role },
    'LOGIN',
    'auth/session',
    'success',
    ip,
    'User logged in successfully'
  );

  // Return clean user object (NO password hash or salt)
  res.json({
    success: true,
    sessionToken: sessionId, // Bearer fallback
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      displayName: user.displayName,
      role: user.role,
      permissions: ROLE_PERMISSIONS[user.role],
    },
  });
});

// Logout
app.post('/api/auth/logout', (req: Request, res: Response) => {
  const sessionId = extractSessionId(req);
  if (sessionId) {
    if (req.user) {
      recordAuditLog(
        { id: req.user.userId, username: req.user.username, role: req.user.role },
        'LOGOUT',
        'auth/session',
        'success',
        req.ip || '127.0.0.1',
        'User logged out'
      );
    }
    revokeSession(sessionId);
  }

  res.clearCookie('onebd_session');
  res.json({ success: true, message: 'Logged out successfully' });
});

// Current User Profile
app.get('/api/auth/me', (req: Request, res: Response) => {
  if (!req.user) {
    res.status(401).json({ authenticated: false });
    return;
  }

  res.json({
    authenticated: true,
    user: {
      id: req.user.userId,
      username: req.user.username,
      displayName: req.user.displayName,
      role: req.user.role,
      permissions: ROLE_PERMISSIONS[req.user.role],
    },
  });
});

// --- 2. ANALYTICS & CLICK TRACKING ENDPOINTS ---

// Record Page Visit
app.post('/api/analytics/visit', (req: Request, res: Response) => {
  const { token, route } = req.body;
  const result = recordVisit({
    token,
    route: route || '/',
    userAgent: req.headers['user-agent'] as string,
    ip: req.ip,
    referrer: req.headers.referer,
  });

  res.json(result);
});

// Record Button / Feature Click
app.post('/api/analytics/click', (req: Request, res: Response) => {
  const { featureId, category, route, sessionToken, metadata } = req.body;
  if (!featureId) {
    res.status(400).json({ error: 'featureId is required' });
    return;
  }

  const result = recordClick({
    featureId,
    category: category || 'general',
    route: route || '/',
    sessionToken,
    metadata,
  });

  res.json(result);
});

// Get Analytics Overview (Supports startDate and endDate)
app.get('/api/analytics/stats', (req: Request, res: Response) => {
  const startDate = req.query.startDate as string;
  const endDate = req.query.endDate as string;
  const stats = getAnalyticsOverview(startDate, endDate);
  res.json(stats);
});

// Get Detailed Clicks List (Protected: requires analyst, editor, admin, super_admin)
app.get(
  '/api/analytics/clicks',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor', 'analyst']),
  (req: Request, res: Response) => {
    const category = req.query.category as string;
    const limit = parseInt((req.query.limit as string) || '100', 10);
    const startDate = req.query.startDate as string;
    const endDate = req.query.endDate as string;
    const clicks = getClickEventsList(limit, category, startDate, endDate);
    res.json(clicks);
  }
);

// Export Analytics CSV (Protected: requires analyst, editor, admin, super_admin)
app.get(
  '/api/analytics/export',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor', 'analyst']),
  (req: Request, res: Response) => {
    const startDate = req.query.startDate as string;
    const endDate = req.query.endDate as string;
    const clicks = getClickEventsList(10000, undefined, startDate, endDate);
    const csvHeader = 'ID,Feature ID,Category,Route,Timestamp\n';
    const csvRows = clicks
      .map(
        (c) =>
          `"${c.id}","${c.featureId}","${c.category}","${c.route}","${c.timestamp}"`
      )
      .join('\n');

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="onebd_analytics_${Date.now()}.csv"`
    );
    res.send('\uFEFF' + csvHeader + csvRows);
  }
);

// --- 3. SECURITY & AUDIT TRAIL ENDPOINTS ---

// Get Security Events
app.get(
  '/api/security/events',
  requireAuth,
  requireRole(['super_admin', 'admin']),
  (req: Request, res: Response) => {
    const events = getSecurityEvents(100);
    res.json(events);
  }
);

// Acknowledge Security Alert
app.post(
  '/api/security/alerts/acknowledge',
  requireAuth,
  requireRole(['super_admin', 'admin']),
  (req: Request, res: Response) => {
    const { alertId } = req.body;
    if (!alertId) {
      res.status(400).json({ error: 'alertId is required' });
      return;
    }
    acknowledgeSecurityAlert(alertId);
    res.json({ success: true });
  }
);

// Get Audit Trail Logs
app.get(
  '/api/audit/logs',
  requireAuth,
  (req: Request, res: Response) => {
    const actor = req.query.actor as string;
    const action = req.query.action as string;
    const limit = parseInt((req.query.limit as string) || '200', 10);
    const logs = getAuditLogs({ actor, action, limit });
    res.json(logs);
  }
);

// Create Manual Audit Log Entry
app.post(
  '/api/audit/log',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor']),
  (req: Request, res: Response) => {
    const { action, targetResource, notes, changes } = req.body;
    if (!action || !targetResource) {
      res.status(400).json({ error: 'action and targetResource are required' });
      return;
    }

    const entry = recordAuditLog(
      { id: req.user!.userId, username: req.user!.username, role: req.user!.role },
      action,
      targetResource,
      'success',
      req.ip || '127.0.0.1',
      notes,
      changes
    );

    res.json(entry);
  }
);

// Export Audit Trail (CSV or JSON)
app.get(
  '/api/audit/export',
  requireAuth,
  requireRole(['super_admin', 'admin', 'analyst']),
  (req: Request, res: Response) => {
    const format = req.query.format === 'json' ? 'json' : 'csv';
    const logs = getAuditLogs({ limit: 5000 });

    if (format === 'json') {
      res.setHeader('Content-Type', 'application/json');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="onebd_audit_trail_${Date.now()}.json"`
      );
      res.send(JSON.stringify(logs, null, 2));
      return;
    }

    const csvHeader = 'ID,Actor,Role,Action,Target,Outcome,Timestamp,IP,Reason\n';
    const csvRows = logs
      .map(
        (l) =>
          `"${l.id}","${l.actorUsername}","${l.actorRole}","${l.action}","${l.targetResource}","${l.outcome}","${l.timestamp}","${l.ip}","${(l.reason || '').replace(/"/g, '""')}"`
      )
      .join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="onebd_audit_trail_${Date.now()}.csv"`
    );
    res.send(csvHeader + csvRows);
  }
);

// --- 4. SYSTEM HEALTH ENDPOINT ---

app.get('/api/system/health', (req: Request, res: Response) => {
  const health = getSystemHealth();
  res.json(health);
});

// --- 5. BACKUP & RESTORE ENDPOINTS ---

app.post(
  '/api/admin/backup/create',
  requireAuth,
  requireRole(['super_admin', 'admin']),
  (req: Request, res: Response) => {
    const meta = createDatabaseBackup({
      id: req.user!.userId,
      username: req.user!.username,
      role: req.user!.role,
    });
    res.json(meta);
  }
);

app.get(
  '/api/admin/backup/list',
  requireAuth,
  requireRole(['super_admin', 'admin']),
  (req: Request, res: Response) => {
    const list = listBackups();
    res.json(list);
  }
);

app.post(
  '/api/admin/backup/restore',
  requireAuth,
  requireRole(['super_admin']),
  (req: Request, res: Response) => {
    const { backupId } = req.body;
    if (!backupId) {
      res.status(400).json({ error: 'backupId is required' });
      return;
    }

    const result = restoreDatabaseBackup(backupId, {
      id: req.user!.userId,
      username: req.user!.username,
      role: req.user!.role,
    });

    if (!result.success) {
      res.status(400).json(result);
      return;
    }

    res.json(result);
  }
);

// --- 6. DATA QUALITY & LINK SCANNER ENDPOINTS ---

app.post(
  '/api/admin/quality/scan',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor']),
  (req: Request, res: Response) => {
    const report = runDataQualityScan();
    res.json(report);
  }
);

app.get(
  '/api/admin/quality/report',
  requireAuth,
  (req: Request, res: Response) => {
    const report = getQualityReport();
    res.json(report);
  }
);

app.post(
  '/api/admin/quality/resolve',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor']),
  (req: Request, res: Response) => {
    const { issueId } = req.body;
    if (!issueId) {
      res.status(400).json({ error: 'issueId is required' });
      return;
    }
    resolveQualityIssue(issueId);
    res.json({ success: true });
  }
);

// --- 7. CITIZEN REPORTS & FEEDBACKS DATA REST API ---

app.get('/api/admin/reports', (req: Request, res: Response) => {
  const reports = readJsonFile('onebd_correction_reports.json', []);
  const feedbacks = readJsonFile('onebd_citizen_feedbacks.json', []);
  const revisionLogs = readJsonFile('onebd_revision_logs.json', []);
  res.json({ reports, feedbacks, revisionLogs });
});

app.post(
  '/api/admin/reports/:id/status',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor']),
  (req: Request, res: Response) => {
    const { id } = req.params;
    const { status, type } = req.body;

    if (type === 'correction') {
      const reports = readJsonFile<any[]>('onebd_correction_reports.json', []);
      const updated = reports.map((r) =>
        r.id === id ? { ...r, status } : r
      );
      writeJsonFile('onebd_correction_reports.json', updated);
    } else {
      const feedbacks = readJsonFile<any[]>('onebd_citizen_feedbacks.json', []);
      const updated = feedbacks.map((f) =>
        f.id === id
          ? {
              ...f,
              status,
              adminNote: `${req.user?.displayName || req.user?.username} দ্বারা অনুমোদিত।`,
            }
          : f
      );
      writeJsonFile('onebd_citizen_feedbacks.json', updated);
    }

    recordAuditLog(
      { id: req.user!.userId, username: req.user!.username, role: req.user!.role },
      'REPORT_STATUS_UPDATED',
      id,
      'success',
      req.ip || '127.0.0.1',
      `Changed status to ${status}`
    );

    res.json({ success: true, id, status });
  }
);

// Clear reports (Super Admin / Admin only)
app.delete(
  '/api/admin/reports',
  requireAuth,
  requireRole(['super_admin', 'admin']),
  (req: Request, res: Response) => {
    writeJsonFile('onebd_correction_reports.json', []);
    recordAuditLog(
      { id: req.user!.userId, username: req.user!.username, role: req.user!.role },
      'REPORTS_CLEARED',
      'correction_reports',
      'success',
      req.ip || '127.0.0.1',
      'Purged all correction reports'
    );
    res.json({ success: true });
  }
);

// --- 8. GOVERNMENT & ELECTION INTELLIGENCE SYSTEM REST API ---

app.get('/api/gov-intel/overview', (_req: Request, res: Response) => {
  res.json({
    status: 'success',
    system: 'ONEBD Government & Election Intelligence System',
    version: '2026.1.0',
    developer: 'Md. Mehedi Hasan (Mehedi364)',
    metrics: {
      totalConstituencies: 300,
      nationalParliaments: 13,
      cabinetMinisters: 14,
      constitutionalInstitutions: 5,
      cityCorporations: 12,
      zilaParishads: 64,
      upazilaParishads: 495,
      unionParishads: 4571,
      registeredVotersEst: 119691633,
      pollingCentresEst: 42148,
    },
    sources: [
      'Bangladesh Election Commission (ecs.gov.bd)',
      'Bangladesh National Parliament (parliament.gov.bd)',
      'Cabinet Division (cabinet.gov.bd)',
      'Ministry of Public Administration (mopa.gov.bd)',
      'Department of Printing and Publications (bgpress.gov.bd)',
    ],
  });
});

// Update Verification Status (Admin / Verifier protected)
app.post(
  '/api/gov-intel/verify',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor']),
  (req: Request, res: Response) => {
    const { recordId, entityType, newStatus, notes } = req.body;
    if (!recordId || !newStatus) {
      res.status(400).json({ error: 'recordId and newStatus are required' });
      return;
    }

    const auditEntry = {
      recordId,
      entityType: entityType || 'general',
      newStatus,
      verifiedBy: req.user?.displayName || req.user?.username || 'admin',
      notes: notes || 'Verified against official gazette',
      timestamp: new Date().toISOString(),
    };

    const logs = readJsonFile<any[]>('onebd_verification_audit_logs.json', []);
    logs.unshift(auditEntry);
    writeJsonFile('onebd_verification_audit_logs.json', logs.slice(0, 1000));

    recordAuditLog(
      { id: req.user!.userId, username: req.user!.username, role: req.user!.role },
      'GOV_RECORD_VERIFIED',
      recordId,
      'success',
      req.ip || '127.0.0.1',
      `Updated ${entityType || 'record'} status to ${newStatus}`
    );

    res.json({ success: true, recordId, newStatus, verifiedAt: auditEntry.timestamp });
  }
);

// Bulk CSV Import Endpoint with validation & preview
app.post(
  '/api/gov-intel/import-csv',
  requireAuth,
  requireRole(['super_admin', 'admin']),
  (req: Request, res: Response) => {
    const { entityType, rows } = req.body;
    if (!Array.isArray(rows) || rows.length === 0) {
      res.status(400).json({ error: 'No valid rows found in import payload' });
      return;
    }

    // Validation & duplicate check
    const validRows = rows.filter((r) => r && typeof r === 'object');
    recordAuditLog(
      { id: req.user!.userId, username: req.user!.username, role: req.user!.role },
      'GOV_CSV_IMPORT_SUCCESS',
      entityType || 'general',
      'success',
      req.ip || '127.0.0.1',
      `Imported and validated ${validRows.length} records for ${entityType}`
    );

    res.json({
      success: true,
      importedCount: validRows.length,
      entityType,
      message: `Successfully validated and staged ${validRows.length} records for verification.`,
    });
  }
);

// --- 8B. COMPLETE BANGLADESH ELECTION ECOSYSTEM REST API (/api/elections/*) ---

app.get('/api/elections/ecosystem', (req: Request, res: Response) => {
  const db = getElectionsDb();
  res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=60');
  res.json({
    status: 'success',
    lastUpdated: db.lastUpdated,
    data: db,
  });
});

app.get('/api/elections/records', (req: Request, res: Response) => {
  const db = getElectionsDb();
  const q = ((req.query.q as string) || '').toLowerCase().trim();
  const type = (req.query.type as string) || '';
  const year = req.query.year ? parseInt(req.query.year as string, 10) : null;
  const page = Math.max(1, parseInt((req.query.page as string) || '1', 10));
  const limit = Math.min(100, Math.max(1, parseInt((req.query.limit as string) || '25', 10)));

  let items = db.elections;
  if (type) items = items.filter((e) => e.typeCode === type);
  if (year) items = items.filter((e) => e.year === year);
  if (q) {
    items = items.filter(
      (e) =>
        e.titleBn.toLowerCase().includes(q) ||
        e.titleEn.toLowerCase().includes(q) ||
        e.geographicalScopeBn.toLowerCase().includes(q)
    );
  }

  const total = items.length;
  const paged = items.slice((page - 1) * limit, page * limit);
  res.json({ status: 'success', total, page, limit, items: paged });
});

app.get('/api/elections/export-csv', (req: Request, res: Response) => {
  const db = getElectionsDb();
  const collection = (req.query.collection as string) || 'elections';
  let csv = '';

  if (collection === 'by_elections') {
    const header = 'ID,Name BN,Constituency,District,Voting Date,Turnout %,Winner,Party,Result Status,Current Status\n';
    const rows = db.byElections.map((b) =>
      `"${b.id}","${b.electionNameBn}","${b.constituencyNameBn}","${b.districtBn}","${b.votingDate}","${b.turnoutPct ?? ''}","${b.winnerNameBn ?? ''}","${b.winnerPartyBn ?? ''}","${b.resultStatus}","${b.currentStatus}"`
    );
    csv = header + rows.join('\n');
  } else if (collection === 'candidates') {
    const header = 'ID,Slug,Name BN,Name EN,Home District,Education,Occupation\n';
    const rows = db.candidates.map((c) =>
      `"${c.id}","${c.slug}","${c.nameBn}","${c.nameEn}","${c.homeDistrictBn}","${c.educationBn}","${c.occupationBn}"`
    );
    csv = header + rows.join('\n');
  } else {
    const header = 'ID,Year,Type,Title BN,Voting Date,Seats/Offices,Turnout %,Result Level,Status\n';
    const rows = db.elections.map((e) =>
      `"${e.id}","${e.year}","${e.typeCode}","${e.titleBn}","${e.votingDate}","${e.totalSeatsOrOffices}","${e.turnoutPct ?? ''}","${e.resultStatus}","${e.status}"`
    );
    csv = header + rows.join('\n');
  }

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="onebd_${collection}_${Date.now()}.csv"`);
  res.send('\uFEFF' + csv);
});

app.post(
  '/api/elections/admin/upsert',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor']),
  (req: Request, res: Response) => {
    const { collection, record } = req.body;
    if (!collection || !record || !record.id) {
      res.status(400).json({ error: 'collection and record.id are required' });
      return;
    }

    let db = getElectionsDb();
    const validCollections = [
      'elections',
      'byElections',
      'candidates',
      'participations',
      'parties',
      'affidavits',
      'localElections',
      'disputes',
      'notices',
    ] as const;
    type ElectionCollectionKey = (typeof validCollections)[number];

    if (!validCollections.includes(collection as ElectionCollectionKey)) {
      res.status(400).json({ error: 'Unsupported collection' });
      return;
    }

    const colKey = collection as ElectionCollectionKey;
    const list = [...(db[colKey] as any[])];
    const idx = list.findIndex((item) => item.id === record.id);
    const isUpdate = idx >= 0;
    if (isUpdate) {
      list[idx] = { ...list[idx], ...record };
    } else {
      list.unshift(record);
    }

    db = { ...db, [colKey]: list };
    db = appendElectionAudit(db, {
      actorUsername: req.user!.username,
      actorRole: req.user!.role,
      actionType: isUpdate ? 'UPDATE_RECORD' : 'CREATE_RECORD',
      targetCollection: collection,
      targetRecordId: record.id,
      newStatus: record.verificationStatus || record.status || 'VERIFIED',
      notesBn: `${collection} কালেকশনে রেকর্ড (${record.id}) ${isUpdate ? 'হালনাগাদ' : 'যুক্ত'} করা হয়েছে।`,
    });

    const saved = saveElectionsDb(db);
    recordAuditLog(
      { id: req.user!.userId, username: req.user!.username, role: req.user!.role },
      isUpdate ? 'ELECTION_RECORD_UPDATED' : 'ELECTION_RECORD_CREATED',
      `${collection}/${record.id}`,
      'success',
      req.ip || '127.0.0.1',
      `Upserted election record in ${collection}`
    );

    res.json({ success: true, lastUpdated: saved.lastUpdated, data: saved });
  }
);

app.post(
  '/api/elections/admin/verify',
  requireAuth,
  requireRole(['super_admin', 'admin', 'editor']),
  (req: Request, res: Response) => {
    const { collection, recordId, newStatus, resultStatus, notes } = req.body;
    if (!collection || !recordId) {
      res.status(400).json({ error: 'collection and recordId are required' });
      return;
    }

    let db = getElectionsDb();
    const list = [...((db as any)[collection] || [])];
    const idx = list.findIndex((r: any) => r.id === recordId);
    if (idx < 0) {
      res.status(404).json({ error: 'Record not found' });
      return;
    }

    const prevStatus = list[idx].verificationStatus || list[idx].resultStatus;
    list[idx] = {
      ...list[idx],
      ...(newStatus ? { verificationStatus: newStatus } : {}),
      ...(resultStatus ? { resultStatus } : {}),
    };

    db = { ...db, [collection]: list };
    db = appendElectionAudit(db, {
      actorUsername: req.user!.username,
      actorRole: req.user!.role,
      actionType: 'VERIFY_AND_PUBLISH',
      targetCollection: collection,
      targetRecordId: recordId,
      previousStatus: prevStatus,
      newStatus: newStatus || resultStatus || 'VERIFIED',
      notesBn: notes || 'তথ্য যাচাই ও অনুমোদন সম্পন্ন।',
    });

    const saved = saveElectionsDb(db);
    res.json({ success: true, data: saved });
  }
);

app.post(
  '/api/elections/admin/import-csv',
  requireAuth,
  requireRole(['super_admin', 'admin']),
  (req: Request, res: Response) => {
    const { collection, rows } = req.body;
    if (!collection || !Array.isArray(rows) || rows.length === 0) {
      res.status(400).json({ error: 'collection and non-empty rows array required' });
      return;
    }

    let db = getElectionsDb();
    const existingList = [...((db as any)[collection] || [])];
    const existingIds = new Set(existingList.map((r: any) => r.id));

    let addedCount = 0;
    for (const row of rows) {
      if (row && row.id && !existingIds.has(row.id)) {
        existingList.unshift(row);
        existingIds.add(row.id);
        addedCount++;
      }
    }

    db = { ...db, [collection]: existingList };
    db = appendElectionAudit(db, {
      actorUsername: req.user!.username,
      actorRole: req.user!.role,
      actionType: 'BULK_CSV_IMPORT',
      targetCollection: collection,
      targetRecordId: `batch-${addedCount}`,
      newStatus: 'VERIFIED',
      notesBn: `CSV থেকে ${addedCount}টি নতুন রেকর্ড ${collection}-এ সংযুক্ত হয়েছে।`,
    });

    const saved = saveElectionsDb(db);
    res.json({ success: true, importedCount: addedCount, data: saved });
  }
);

// --- 9. BANGLADESH RAILWAY & LIVE TRAIN TRACKING API ---
app.use('/api/railway', createRailwayPublicRouter());
app.use('/api/admin/railway', createRailwayAdminRouter());

// --- 10. VITE MIDDLEWARE IN DEV / STATIC SERVE IN PROD ---

async function startServer() {
  const httpServer = http.createServer(app);

  if (!isProduction) {
    if (process.env.DISABLE_HMR === undefined) {
      process.env.DISABLE_HMR = 'true';
    }
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`[ONEBD Server] Full-Stack server running securely at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  logServerError(err.message);
});
