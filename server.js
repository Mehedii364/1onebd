// server.ts
import express from "express";
import cookieParser from "cookie-parser";
import path3 from "path";
import { fileURLToPath } from "url";

// server/db.ts
import fs from "fs";
import path from "path";
import crypto from "crypto";
var DATA_DIR = path.resolve(process.cwd(), "data");
var BACKUPS_DIR = path.resolve(DATA_DIR, "backups");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(BACKUPS_DIR)) {
  fs.mkdirSync(BACKUPS_DIR, { recursive: true });
}
function readJsonFile(filename, defaultValue) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2), "utf-8");
      return defaultValue;
    }
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading ${filename}:`, err);
    return defaultValue;
  }
}
function writeJsonFile(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const tempPath = `${filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), "utf-8");
    fs.renameSync(tempPath, filePath);
  } catch (err) {
    console.error(`Error writing ${filename}:`, err);
  }
}
function hashPassword(password, salt) {
  const userSalt = salt || crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, userSalt, 64).toString("hex");
  return { salt: userSalt, hash };
}
function verifyPassword(password, salt, hash) {
  try {
    const calculated = crypto.scryptSync(password, salt, 64).toString("hex");
    return crypto.timingSafeEqual(Buffer.from(calculated, "hex"), Buffer.from(hash, "hex"));
  } catch {
    return false;
  }
}
var INITIAL_ADMIN_SECRET = process.env.ADMIN_INITIAL_SECRET || "OneBD@SecureAdmin2026!";
var INITIAL_EDITOR_SECRET = process.env.EDITOR_INITIAL_SECRET || "OneBD@EditorVerified2026!";
function initializeDatabase() {
  const users = readJsonFile("users.json", []);
  if (users.length === 0) {
    const adminHash = hashPassword(INITIAL_ADMIN_SECRET);
    const editorHash = hashPassword(INITIAL_EDITOR_SECRET);
    const analystHash = hashPassword("OneBD@Analyst2026!");
    const viewerHash = hashPassword("OneBD@Viewer2026!");
    const initialUsers = [
      {
        id: "usr-superadmin-01",
        username: "superadmin",
        email: "superadmin@onebd.gov.bd",
        displayName: "Md. Mehedi Hasan (Super Admin)",
        role: "super_admin",
        salt: adminHash.salt,
        passwordHash: adminHash.hash,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        isActive: true
      },
      {
        id: "usr-admin-01",
        username: "admin",
        email: "admin@onebd.gov.bd",
        displayName: "ONEBD Operations Admin",
        role: "admin",
        salt: adminHash.salt,
        passwordHash: adminHash.hash,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        isActive: true
      },
      {
        id: "usr-editor-01",
        username: "editor",
        email: "editor@onebd.gov.bd",
        displayName: "Verified Content Editor",
        role: "editor",
        salt: editorHash.salt,
        passwordHash: editorHash.hash,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        isActive: true
      },
      {
        id: "usr-analyst-01",
        username: "analyst",
        email: "analyst@onebd.gov.bd",
        displayName: "Data & Traffic Analyst",
        role: "analyst",
        salt: analystHash.salt,
        passwordHash: analystHash.hash,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        isActive: true
      },
      {
        id: "usr-viewer-01",
        username: "viewer",
        email: "viewer@onebd.gov.bd",
        displayName: "Auditor Read-only Viewer",
        role: "viewer",
        salt: viewerHash.salt,
        passwordHash: viewerHash.hash,
        createdAt: (/* @__PURE__ */ new Date()).toISOString(),
        isActive: true
      }
    ];
    writeJsonFile("users.json", initialUsers);
    console.log("[ONEBD Database] Initialized default user accounts with secure salted hashes.");
  }
}

// server/auth.ts
import crypto3 from "crypto";

// server/security.ts
import crypto2 from "crypto";
function recordSecurityEvent(eventType, severity, ip, userAgent, details, username) {
  const events = readJsonFile("security_events.json", []);
  const event = {
    id: `sec-${Date.now()}-${crypto2.randomBytes(4).toString("hex")}`,
    eventType,
    severity,
    username,
    ip: ip.replace(/^.*:/, ""),
    // clean ipv6 localhost
    userAgent: userAgent || "Unknown",
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    details,
    acknowledged: false
  };
  const updated = [event, ...events].slice(0, 1e3);
  writeJsonFile("security_events.json", updated);
  return event;
}
function recordAuditLog(actor, action, targetResource, outcome, ip, reason, changes) {
  const logs = readJsonFile("audit_logs.json", []);
  const entry = {
    id: `aud-${Date.now()}-${crypto2.randomBytes(4).toString("hex")}`,
    actorId: actor.id,
    actorUsername: actor.username,
    actorRole: actor.role,
    action,
    targetResource,
    outcome,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    ip: ip.replace(/^.*:/, ""),
    reason,
    changes
  };
  const updated = [entry, ...logs].slice(0, 2e3);
  writeJsonFile("audit_logs.json", updated);
  return entry;
}
function getSecurityEvents(limit = 100) {
  const events = readJsonFile("security_events.json", []);
  return events.slice(0, limit);
}
function acknowledgeSecurityAlert(alertId) {
  const events = readJsonFile("security_events.json", []);
  const updated = events.map(
    (ev) => ev.id === alertId ? { ...ev, acknowledged: true } : ev
  );
  writeJsonFile("security_events.json", updated);
  return true;
}
function getAuditLogs(options) {
  let logs = readJsonFile("audit_logs.json", []);
  if (options?.actor) {
    logs = logs.filter((l) => l.actorUsername.toLowerCase().includes(options.actor.toLowerCase()));
  }
  if (options?.action) {
    logs = logs.filter((l) => l.action.toLowerCase().includes(options.action.toLowerCase()));
  }
  return logs.slice(0, options?.limit || 200);
}

// server/auth.ts
var loginAttempts = /* @__PURE__ */ new Map();
var MAX_ATTEMPTS = 5;
var LOCKOUT_MS = 15 * 60 * 1e3;
function checkLoginRateLimit(identifier) {
  const record = loginAttempts.get(identifier);
  if (!record) return { allowed: true };
  const now = Date.now();
  if (record.lockedUntil > now) {
    const waitSeconds = Math.ceil((record.lockedUntil - now) / 1e3);
    return { allowed: false, waitSeconds };
  }
  if (record.lockedUntil <= now && record.attempts >= MAX_ATTEMPTS) {
    loginAttempts.delete(identifier);
    return { allowed: true };
  }
  return { allowed: true };
}
function registerFailedLogin(identifier) {
  const now = Date.now();
  const record = loginAttempts.get(identifier) || {
    attempts: 0,
    lastAttemptTime: now,
    lockedUntil: 0
  };
  record.attempts += 1;
  record.lastAttemptTime = now;
  if (record.attempts >= MAX_ATTEMPTS) {
    record.lockedUntil = now + LOCKOUT_MS;
    loginAttempts.set(identifier, record);
    const waitSeconds = Math.ceil(LOCKOUT_MS / 1e3);
    return { locked: true, waitSeconds };
  }
  loginAttempts.set(identifier, record);
  return { locked: false };
}
function resetLoginAttempts(identifier) {
  loginAttempts.delete(identifier);
}
var activeSessions = /* @__PURE__ */ new Map();
var SESSION_LIFETIME_MS = 24 * 60 * 60 * 1e3;
function createSession(user, ip, userAgent) {
  const sessionId = crypto3.randomBytes(32).toString("hex");
  const session = {
    sessionId,
    userId: user.id,
    username: user.username,
    role: user.role,
    displayName: user.displayName,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_LIFETIME_MS,
    ip: ip.replace(/^.*:/, ""),
    userAgent: userAgent || "Unknown"
  };
  activeSessions.set(sessionId, session);
  return sessionId;
}
function getSession(sessionId) {
  if (!sessionId) return null;
  const session = activeSessions.get(sessionId);
  if (!session) return null;
  if (session.expiresAt < Date.now()) {
    activeSessions.delete(sessionId);
    return null;
  }
  return session;
}
function revokeSession(sessionId) {
  return activeSessions.delete(sessionId);
}
function extractSessionId(req) {
  if (req.cookies && req.cookies.onebd_session) {
    return req.cookies.onebd_session;
  }
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.substring(7).trim();
  }
  return null;
}
function authMiddleware(req, res, next) {
  const sessionId = extractSessionId(req);
  if (sessionId) {
    const session = getSession(sessionId);
    if (session) {
      req.user = session;
    }
  }
  next();
}
function requireAuth(req, res, next) {
  if (!req.user) {
    recordSecurityEvent(
      "UNAUTHORIZED_ACCESS_ATTEMPT",
      "warning",
      req.ip || "127.0.0.1",
      req.headers["user-agent"],
      `Unauthenticated attempt to access protected route ${req.originalUrl}`
    );
    res.status(401).json({ error: "Authentication required" });
    return;
  }
  next();
}
var ROLE_PERMISSIONS = {
  super_admin: [
    "all",
    "view_dashboard",
    "view_analytics",
    "export_analytics",
    "manage_reports",
    "manage_feedbacks",
    "create_audit_log",
    "view_audit_trail",
    "export_audit_trail",
    "view_security_events",
    "acknowledge_alerts",
    "view_system_health",
    "create_backup",
    "restore_backup",
    "run_quality_scan",
    "change_user_role",
    "clear_data"
  ],
  admin: [
    "view_dashboard",
    "view_analytics",
    "export_analytics",
    "manage_reports",
    "manage_feedbacks",
    "create_audit_log",
    "view_audit_trail",
    "export_audit_trail",
    "view_security_events",
    "acknowledge_alerts",
    "view_system_health",
    "create_backup",
    "run_quality_scan",
    "clear_data"
  ],
  editor: [
    "view_dashboard",
    "manage_reports",
    "manage_feedbacks",
    "view_audit_trail",
    "create_audit_log",
    "run_quality_scan"
  ],
  analyst: [
    "view_dashboard",
    "view_analytics",
    "export_analytics",
    "view_system_health",
    "view_audit_trail"
  ],
  viewer: [
    "view_dashboard",
    "view_audit_trail"
  ]
};
function requireRole(allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401).json({ error: "Authentication required" });
      return;
    }
    if (!allowedRoles.includes(req.user.role)) {
      recordSecurityEvent(
        "ACCESS_DENIED_FORBIDDEN_ROLE",
        "warning",
        req.ip || "127.0.0.1",
        req.headers["user-agent"],
        `User ${req.user.username} with role ${req.user.role} denied access to ${req.originalUrl}. Required: ${allowedRoles.join(", ")}`,
        req.user.username
      );
      recordAuditLog(
        { id: req.user.userId, username: req.user.username, role: req.user.role },
        "ACCESS_DENIED",
        req.originalUrl,
        "denied",
        req.ip || "127.0.0.1",
        `Role ${req.user.role} insufficient for route`
      );
      res.status(403).json({
        error: "Forbidden: Insufficient privileges for this operation",
        requiredRoles: allowedRoles
      });
      return;
    }
    next();
  };
}

// server/analytics.ts
import crypto4 from "crypto";
var recentVisitDeduplication = /* @__PURE__ */ new Map();
var recentClickDeduplication = /* @__PURE__ */ new Map();
var ACTIVE_WINDOW_MS = 15 * 60 * 1e3;
function recordVisit(data) {
  const now = Date.now();
  const sessionToken = data.token || crypto4.randomBytes(16).toString("hex");
  const dedupKey = `${sessionToken}:${data.route || "/"}`;
  const lastRecorded = recentVisitDeduplication.get(dedupKey);
  if (lastRecorded && now - lastRecorded < 3e4) {
    return { success: true, sessionToken, isNewVisit: false };
  }
  recentVisitDeduplication.set(dedupKey, now);
  const cleanIp = (data.ip || "127.0.0.1").replace(/^.*:/, "");
  const ipHash = crypto4.createHash("sha256").update(`${cleanIp}-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`).digest("hex").slice(0, 16);
  const ua = (data.userAgent || "").toLowerCase();
  let device = "desktop";
  if (/mobile|android|iphone/i.test(ua)) {
    device = "mobile";
  } else if (/ipad|tablet/i.test(ua)) {
    device = "tablet";
  }
  let browser = "Chrome";
  if (/firefox/i.test(ua)) browser = "Firefox";
  else if (/safari/i.test(ua) && !/chrome/i.test(ua)) browser = "Safari";
  else if (/edg/i.test(ua)) browser = "Edge";
  else if (/opera|opr/i.test(ua)) browser = "Opera";
  const visits = readJsonFile("visits.json", []);
  const newVisit = {
    token: sessionToken,
    ipHash,
    route: data.route || "/",
    device,
    browser,
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    lastActiveAt: now
  };
  const updated = [newVisit, ...visits].slice(0, 5e3);
  writeJsonFile("visits.json", updated);
  return { success: true, sessionToken, isNewVisit: true };
}
function recordClick(data) {
  const now = Date.now();
  const dedupKey = `${data.sessionToken || "anon"}:${data.featureId}`;
  const lastClick = recentClickDeduplication.get(dedupKey);
  if (lastClick && now - lastClick < 350) {
    return { success: true, eventId: "deduped" };
  }
  recentClickDeduplication.set(dedupKey, now);
  const clicks = readJsonFile("clicks.json", []);
  const eventId = `clk-${now}-${crypto4.randomBytes(3).toString("hex")}`;
  const newClick = {
    id: eventId,
    featureId: data.featureId || "unknown.button",
    category: data.category || "general",
    route: data.route || "/",
    timestamp: (/* @__PURE__ */ new Date()).toISOString(),
    sessionToken: data.sessionToken,
    metadata: data.metadata
  };
  const updated = [newClick, ...clicks].slice(0, 1e4);
  writeJsonFile("clicks.json", updated);
  return { success: true, eventId };
}
function getAnalyticsOverview(startDate, endDate) {
  let visits = readJsonFile("visits.json", []);
  let clicks = readJsonFile("clicks.json", []);
  if (startDate) {
    visits = visits.filter((v) => v.timestamp >= startDate);
    clicks = clicks.filter((c) => c.timestamp >= startDate);
  }
  if (endDate) {
    visits = visits.filter((v) => v.timestamp <= endDate);
    clicks = clicks.filter((c) => c.timestamp <= endDate);
  }
  const now = Date.now();
  const todayStr = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  const uniqueIps = /* @__PURE__ */ new Set();
  let activeCount = 0;
  let todayVisits = 0;
  const routeVisits = {};
  const deviceBreakdown = { mobile: 0, desktop: 0, tablet: 0 };
  const browserBreakdown = {};
  visits.forEach((v) => {
    uniqueIps.add(v.ipHash);
    if (now - v.lastActiveAt < ACTIVE_WINDOW_MS) {
      activeCount++;
    }
    if (v.timestamp.startsWith(todayStr)) {
      todayVisits++;
    }
    routeVisits[v.route] = (routeVisits[v.route] || 0) + 1;
    if (v.device in deviceBreakdown) {
      deviceBreakdown[v.device]++;
    }
    browserBreakdown[v.browser] = (browserBreakdown[v.browser] || 0) + 1;
  });
  let todayClicks = 0;
  const featureClicks = {};
  const categoryClicks = {};
  clicks.forEach((c) => {
    if (c.timestamp.startsWith(todayStr)) {
      todayClicks++;
    }
    featureClicks[c.featureId] = (featureClicks[c.featureId] || 0) + 1;
    categoryClicks[c.category] = (categoryClicks[c.category] || 0) + 1;
  });
  const dailyTrends = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now - i * 864e5);
    const dateStr = d.toISOString().slice(0, 10);
    const dayVisits = visits.filter((v) => v.timestamp.startsWith(dateStr));
    const dayClicks = clicks.filter((c) => c.timestamp.startsWith(dateStr));
    const dayUniques = new Set(dayVisits.map((v) => v.ipHash)).size;
    dailyTrends.push({
      date: dateStr,
      visits: dayVisits.length,
      unique: dayUniques,
      clicks: dayClicks.length
    });
  }
  const hourlyVisits = [];
  for (let h = 0; h < 24; h++) {
    const hourLabel = `${h.toString().padStart(2, "0")}:00`;
    const hourPrefix = `${todayStr}T${h.toString().padStart(2, "0")}`;
    const hVisits = visits.filter((v) => v.timestamp.startsWith(hourPrefix)).length;
    const hClicks = clicks.filter((c) => c.timestamp.startsWith(hourPrefix)).length;
    hourlyVisits.push({ hour: hourLabel, visits: hVisits, clicks: hClicks });
  }
  return {
    totalVisits: visits.length,
    totalPageViews: visits.length,
    totalClicks: clicks.length,
    uniqueVisitorsCount: uniqueIps.size,
    activeVisitorsWindow: Math.max(activeCount, 1),
    todayVisits,
    todayClicks,
    routeVisits,
    featureClicks,
    categoryClicks,
    deviceBreakdown,
    browserBreakdown,
    hourlyVisits,
    dailyTrends
  };
}
function getClickEventsList(limit = 100, category, startDate, endDate) {
  let clicks = readJsonFile("clicks.json", []);
  if (category && category !== "all") {
    clicks = clicks.filter((c) => c.category === category);
  }
  if (startDate) {
    clicks = clicks.filter((c) => c.timestamp >= startDate);
  }
  if (endDate) {
    clicks = clicks.filter((c) => c.timestamp <= endDate);
  }
  return clicks.slice(0, limit);
}

// server/health.ts
import os from "os";
var startTime = Date.now();
function logServerError(message, route) {
  const errors = readJsonFile("system_errors.json", []);
  const entry = {
    id: `err-${Date.now()}`,
    message: message.slice(0, 300),
    // sanitize length
    route,
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
  const updated = [entry, ...errors].slice(0, 50);
  writeJsonFile("system_errors.json", updated);
}
function getSystemHealth() {
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1e3);
  const hours = Math.floor(uptimeSeconds / 3600);
  const minutes = Math.floor(uptimeSeconds % 3600 / 60);
  const seconds = uptimeSeconds % 60;
  const uptimeFormatted = `${hours}h ${minutes}m ${seconds}s`;
  const mem = process.memoryUsage();
  const errors = readJsonFile("system_errors.json", []);
  return {
    status: errors.length > 20 ? "degraded" : "healthy",
    uptimeSeconds,
    uptimeFormatted,
    nodeVersion: process.version,
    platform: `${os.type()} ${os.release()} (${os.arch()})`,
    memoryUsageMb: {
      rss: Math.round(mem.rss / (1024 * 1024)),
      heapTotal: Math.round(mem.heapTotal / (1024 * 1024)),
      heapUsed: Math.round(mem.heapUsed / (1024 * 1024))
    },
    totalSystemMemoryGb: Math.round(os.totalmem() / (1024 * 1024 * 1024) * 10) / 10,
    freeSystemMemoryGb: Math.round(os.freemem() / (1024 * 1024 * 1024) * 10) / 10,
    storageStatus: {
      status: "connected",
      dataDir: "data/"
    },
    recentErrorCount: errors.length,
    recentErrors: errors.slice(0, 10),
    timestamp: (/* @__PURE__ */ new Date()).toISOString()
  };
}

// server/backup.ts
import fs2 from "fs";
import path2 from "path";
import crypto5 from "crypto";
var DATA_DIR2 = path2.resolve(process.cwd(), "data");
var BACKUPS_DIR2 = path2.resolve(DATA_DIR2, "backups");
function createDatabaseBackup(actor) {
  const timestamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-");
  const backupId = `backup_${timestamp}`;
  const filename = `${backupId}.json`;
  const backupPath = path2.join(BACKUPS_DIR2, filename);
  const snapshot = {
    version: "1.0",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    creator: actor.username,
    data: {
      visits: readJsonFile("visits.json", []),
      clicks: readJsonFile("clicks.json", []),
      audit_logs: readJsonFile("audit_logs.json", []),
      security_events: readJsonFile("security_events.json", []),
      feedbacks: readJsonFile("onebd_citizen_feedbacks.json", []),
      correction_reports: readJsonFile("onebd_correction_reports.json", []),
      revision_logs: readJsonFile("onebd_revision_logs.json", [])
    }
  };
  const content = JSON.stringify(snapshot, null, 2);
  const checksum = crypto5.createHash("sha256").update(content).digest("hex");
  fs2.writeFileSync(backupPath, content, "utf-8");
  const stats = fs2.statSync(backupPath);
  const metadata = {
    id: backupId,
    filename,
    createdAt: snapshot.createdAt,
    sizeBytes: stats.size,
    checksumSha256: checksum,
    itemCounts: {
      visits: snapshot.data.visits.length,
      clicks: snapshot.data.clicks.length,
      auditLogs: snapshot.data.audit_logs.length,
      securityEvents: snapshot.data.security_events.length,
      feedbacks: snapshot.data.feedbacks.length,
      users: 5
    },
    createdBy: actor.username
  };
  const index = readJsonFile("backups_index.json", []);
  writeJsonFile("backups_index.json", [metadata, ...index]);
  recordAuditLog(
    actor,
    "BACKUP_CREATED",
    filename,
    "success",
    "127.0.0.1",
    `Manual system snapshot created (${stats.size} bytes)`
  );
  return metadata;
}
function listBackups() {
  return readJsonFile("backups_index.json", []);
}
function restoreDatabaseBackup(backupId, actor) {
  const index = readJsonFile("backups_index.json", []);
  const meta = index.find((b) => b.id === backupId);
  if (!meta) {
    return { success: false, message: "Backup file not found in registry" };
  }
  const backupPath = path2.join(BACKUPS_DIR2, meta.filename);
  if (!fs2.existsSync(backupPath)) {
    return { success: false, message: "Physical backup file missing from storage" };
  }
  const content = fs2.readFileSync(backupPath, "utf-8");
  const calculatedChecksum = crypto5.createHash("sha256").update(content).digest("hex");
  if (calculatedChecksum !== meta.checksumSha256) {
    recordSecurityEvent(
      "BACKUP_INTEGRITY_MISMATCH",
      "critical",
      "127.0.0.1",
      "System",
      `Backup checksum mismatch for ${meta.filename}`,
      actor.username
    );
    return { success: false, message: "Backup integrity verification failed: Checksum mismatch!" };
  }
  createDatabaseBackup({ id: "system", username: "system-pre-restore", role: "super_admin" });
  try {
    const snapshot = JSON.parse(content);
    if (snapshot.data) {
      if (snapshot.data.visits) writeJsonFile("visits.json", snapshot.data.visits);
      if (snapshot.data.clicks) writeJsonFile("clicks.json", snapshot.data.clicks);
      if (snapshot.data.audit_logs) writeJsonFile("audit_logs.json", snapshot.data.audit_logs);
      if (snapshot.data.security_events) writeJsonFile("security_events.json", snapshot.data.security_events);
      if (snapshot.data.feedbacks) writeJsonFile("onebd_citizen_feedbacks.json", snapshot.data.feedbacks);
      if (snapshot.data.correction_reports) writeJsonFile("onebd_correction_reports.json", snapshot.data.correction_reports);
      if (snapshot.data.revision_logs) writeJsonFile("onebd_revision_logs.json", snapshot.data.revision_logs);
    }
    recordAuditLog(
      actor,
      "BACKUP_RESTORED",
      meta.filename,
      "success",
      "127.0.0.1",
      `Restored state from backup ${meta.filename}`
    );
    return { success: true, message: `Successfully restored backup from ${meta.createdAt}` };
  } catch (err) {
    return { success: false, message: `Failed to parse or restore data: ${err.message}` };
  }
}

// server/quality.ts
var INTERNAL_APP_ROUTES = [
  "home",
  "emergency",
  "calculators",
  "drafts",
  "services",
  "dailyhub",
  "megahub",
  "tickets",
  "police",
  "representatives",
  "superhub",
  "locations",
  "administration",
  "encyclopedia",
  "directory",
  "statistics",
  "notices",
  "feedback",
  "verifier"
];
function runDataQualityScan() {
  const issues = [];
  const now = (/* @__PURE__ */ new Date()).toISOString();
  INTERNAL_APP_ROUTES.forEach((route) => {
    if (!route || route.length === 0) {
      issues.push({
        id: `iss-route-${route}`,
        type: "broken_route",
        severity: "high",
        resource: `Route /${route}`,
        details: "Route identifier is empty or invalid.",
        suggestedAction: "Ensure route string matches registered App.tsx tab ID.",
        status: "open",
        detectedAt: now
      });
    }
  });
  const citizenFeedbacks = readJsonFile("onebd_citizen_feedbacks.json", []);
  citizenFeedbacks.forEach((fb, idx) => {
    if (!fb.title || fb.title.length < 3) {
      issues.push({
        id: `iss-fb-${fb.id || idx}`,
        type: "schema_violation",
        severity: "medium",
        resource: `Citizen Feedback #${fb.id || idx}`,
        details: "Title is too short or missing in submission.",
        suggestedAction: "Review feedback record and add standard summary.",
        status: "open",
        detectedAt: now
      });
    }
  });
  const logs = readJsonFile("onebd_revision_logs.json", []);
  if (logs.length === 0) {
    issues.push({
      id: "iss-audit-empty",
      type: "stale_verification",
      severity: "medium",
      resource: "Revision Logs Ledger",
      details: "Audit revision logs currently empty; regular ISO gazette re-validation required.",
      suggestedAction: "Perform weekly gazette verification and record new audit log entry.",
      status: "open",
      detectedAt: now
    });
  }
  const existingReport = readJsonFile("quality_report.json", null);
  const resolvedIds = new Set(
    existingReport?.issues.filter((i) => i.status === "resolved").map((i) => i.id) || []
  );
  const mergedIssues = issues.map((iss) => {
    if (resolvedIds.has(iss.id)) {
      return { ...iss, status: "resolved" };
    }
    return iss;
  });
  const criticalCount = mergedIssues.filter((i) => i.severity === "critical" && i.status !== "resolved").length;
  const openCount = mergedIssues.filter((i) => i.status === "open").length;
  const resolvedCount = mergedIssues.filter((i) => i.status === "resolved").length;
  const report = {
    lastScannedAt: now,
    totalIssues: mergedIssues.length,
    criticalCount,
    openCount,
    resolvedCount,
    scannedRoutesCount: INTERNAL_APP_ROUTES.length,
    issues: mergedIssues
  };
  writeJsonFile("quality_report.json", report);
  return report;
}
function getQualityReport() {
  const existing = readJsonFile("quality_report.json", null);
  if (existing) return existing;
  return runDataQualityScan();
}
function resolveQualityIssue(issueId) {
  const report = getQualityReport();
  report.issues = report.issues.map(
    (iss) => iss.id === issueId ? { ...iss, status: "resolved" } : iss
  );
  report.openCount = report.issues.filter((i) => i.status === "open").length;
  report.resolvedCount = report.issues.filter((i) => i.status === "resolved").length;
  writeJsonFile("quality_report.json", report);
  return true;
}

// server.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path3.dirname(__filename);
var app = express();
var PORT = Number(process.env.PORT) || 3e3;
var isProduction = process.env.NODE_ENV === "production";
initializeDatabase();
app.use(express.json({ limit: "10mb" }));
app.use(cookieParser());
app.use(authMiddleware);
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  const ip = req.ip || "127.0.0.1";
  const userAgent = req.headers["user-agent"];
  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required" });
    return;
  }
  const rateCheck = checkLoginRateLimit(ip);
  if (!rateCheck.allowed) {
    recordSecurityEvent(
      "LOGIN_RATE_LIMITED",
      "warning",
      ip,
      userAgent,
      `Too many failed attempts. Temporary lockout for ${rateCheck.waitSeconds}s`,
      username
    );
    res.status(429).json({
      error: `Too many login attempts. Please wait ${rateCheck.waitSeconds} seconds before trying again.`,
      locked: true,
      waitSeconds: rateCheck.waitSeconds
    });
    return;
  }
  const users = readJsonFile("users.json", []);
  const cleanUsername = username.trim().toLowerCase();
  const user = users.find(
    (u) => u.username.toLowerCase() === cleanUsername || u.email.toLowerCase() === cleanUsername
  );
  if (!user || !user.isActive) {
    const failInfo = registerFailedLogin(ip);
    recordSecurityEvent(
      "LOGIN_FAILED_UNKNOWN_USER",
      "warning",
      ip,
      userAgent,
      `Failed login attempt for non-existent or inactive user: ${username}`,
      username
    );
    res.status(401).json({
      error: "Invalid username or password",
      locked: failInfo.locked,
      waitSeconds: failInfo.waitSeconds
    });
    return;
  }
  const isValidPassword = verifyPassword(password, user.salt, user.passwordHash);
  if (!isValidPassword) {
    const failInfo = registerFailedLogin(ip);
    recordSecurityEvent(
      "LOGIN_FAILED_INCORRECT_PASSWORD",
      "warning",
      ip,
      userAgent,
      `Incorrect password entered for user: ${user.username}`,
      user.username
    );
    res.status(401).json({
      error: "Invalid username or password",
      locked: failInfo.locked,
      waitSeconds: failInfo.waitSeconds
    });
    return;
  }
  resetLoginAttempts(ip);
  user.lastLoginAt = (/* @__PURE__ */ new Date()).toISOString();
  writeJsonFile("users.json", users);
  const sessionId = createSession(user, ip, userAgent);
  res.cookie("onebd_session", sessionId, {
    httpOnly: true,
    secure: isProduction,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1e3
    // 24 hours
  });
  recordSecurityEvent(
    "LOGIN_SUCCESS",
    "info",
    ip,
    userAgent,
    `User ${user.username} logged in successfully with role: ${user.role}`,
    user.username
  );
  recordAuditLog(
    { id: user.id, username: user.username, role: user.role },
    "LOGIN",
    "auth/session",
    "success",
    ip,
    "User logged in successfully"
  );
  res.json({
    success: true,
    sessionToken: sessionId,
    // Bearer fallback
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      displayName: user.displayName,
      role: user.role,
      permissions: ROLE_PERMISSIONS[user.role]
    }
  });
});
app.post("/api/auth/logout", (req, res) => {
  const sessionId = extractSessionId(req);
  if (sessionId) {
    if (req.user) {
      recordAuditLog(
        { id: req.user.userId, username: req.user.username, role: req.user.role },
        "LOGOUT",
        "auth/session",
        "success",
        req.ip || "127.0.0.1",
        "User logged out"
      );
    }
    revokeSession(sessionId);
  }
  res.clearCookie("onebd_session");
  res.json({ success: true, message: "Logged out successfully" });
});
app.get("/api/auth/me", (req, res) => {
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
      permissions: ROLE_PERMISSIONS[req.user.role]
    }
  });
});
app.post("/api/analytics/visit", (req, res) => {
  const { token, route } = req.body;
  const result = recordVisit({
    token,
    route: route || "/",
    userAgent: req.headers["user-agent"],
    ip: req.ip,
    referrer: req.headers.referer
  });
  res.json(result);
});
app.post("/api/analytics/click", (req, res) => {
  const { featureId, category, route, sessionToken, metadata } = req.body;
  if (!featureId) {
    res.status(400).json({ error: "featureId is required" });
    return;
  }
  const result = recordClick({
    featureId,
    category: category || "general",
    route: route || "/",
    sessionToken,
    metadata
  });
  res.json(result);
});
app.get("/api/analytics/stats", (req, res) => {
  const startDate = req.query.startDate;
  const endDate = req.query.endDate;
  const stats = getAnalyticsOverview(startDate, endDate);
  res.json(stats);
});
app.get(
  "/api/analytics/clicks",
  requireAuth,
  requireRole(["super_admin", "admin", "editor", "analyst"]),
  (req, res) => {
    const category = req.query.category;
    const limit = parseInt(req.query.limit || "100", 10);
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;
    const clicks = getClickEventsList(limit, category, startDate, endDate);
    res.json(clicks);
  }
);
app.get(
  "/api/analytics/export",
  requireAuth,
  requireRole(["super_admin", "admin", "editor", "analyst"]),
  (req, res) => {
    const startDate = req.query.startDate;
    const endDate = req.query.endDate;
    const clicks = getClickEventsList(1e4, void 0, startDate, endDate);
    const csvHeader = "ID,Feature ID,Category,Route,Timestamp\n";
    const csvRows = clicks.map(
      (c) => `"${c.id}","${c.featureId}","${c.category}","${c.route}","${c.timestamp}"`
    ).join("\n");
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="onebd_analytics_${Date.now()}.csv"`
    );
    res.send("\uFEFF" + csvHeader + csvRows);
  }
);
app.get(
  "/api/security/events",
  requireAuth,
  requireRole(["super_admin", "admin"]),
  (req, res) => {
    const events = getSecurityEvents(100);
    res.json(events);
  }
);
app.post(
  "/api/security/alerts/acknowledge",
  requireAuth,
  requireRole(["super_admin", "admin"]),
  (req, res) => {
    const { alertId } = req.body;
    if (!alertId) {
      res.status(400).json({ error: "alertId is required" });
      return;
    }
    acknowledgeSecurityAlert(alertId);
    res.json({ success: true });
  }
);
app.get(
  "/api/audit/logs",
  requireAuth,
  (req, res) => {
    const actor = req.query.actor;
    const action = req.query.action;
    const limit = parseInt(req.query.limit || "200", 10);
    const logs = getAuditLogs({ actor, action, limit });
    res.json(logs);
  }
);
app.post(
  "/api/audit/log",
  requireAuth,
  requireRole(["super_admin", "admin", "editor"]),
  (req, res) => {
    const { action, targetResource, notes, changes } = req.body;
    if (!action || !targetResource) {
      res.status(400).json({ error: "action and targetResource are required" });
      return;
    }
    const entry = recordAuditLog(
      { id: req.user.userId, username: req.user.username, role: req.user.role },
      action,
      targetResource,
      "success",
      req.ip || "127.0.0.1",
      notes,
      changes
    );
    res.json(entry);
  }
);
app.get(
  "/api/audit/export",
  requireAuth,
  requireRole(["super_admin", "admin", "analyst"]),
  (req, res) => {
    const format = req.query.format === "json" ? "json" : "csv";
    const logs = getAuditLogs({ limit: 5e3 });
    if (format === "json") {
      res.setHeader("Content-Type", "application/json");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="onebd_audit_trail_${Date.now()}.json"`
      );
      res.send(JSON.stringify(logs, null, 2));
      return;
    }
    const csvHeader = "ID,Actor,Role,Action,Target,Outcome,Timestamp,IP,Reason\n";
    const csvRows = logs.map(
      (l) => `"${l.id}","${l.actorUsername}","${l.actorRole}","${l.action}","${l.targetResource}","${l.outcome}","${l.timestamp}","${l.ip}","${(l.reason || "").replace(/"/g, '""')}"`
    ).join("\n");
    res.setHeader("Content-Type", "text/csv");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="onebd_audit_trail_${Date.now()}.csv"`
    );
    res.send(csvHeader + csvRows);
  }
);
app.get("/api/system/health", (req, res) => {
  const health = getSystemHealth();
  res.json(health);
});
app.post(
  "/api/admin/backup/create",
  requireAuth,
  requireRole(["super_admin", "admin"]),
  (req, res) => {
    const meta = createDatabaseBackup({
      id: req.user.userId,
      username: req.user.username,
      role: req.user.role
    });
    res.json(meta);
  }
);
app.get(
  "/api/admin/backup/list",
  requireAuth,
  requireRole(["super_admin", "admin"]),
  (req, res) => {
    const list = listBackups();
    res.json(list);
  }
);
app.post(
  "/api/admin/backup/restore",
  requireAuth,
  requireRole(["super_admin"]),
  (req, res) => {
    const { backupId } = req.body;
    if (!backupId) {
      res.status(400).json({ error: "backupId is required" });
      return;
    }
    const result = restoreDatabaseBackup(backupId, {
      id: req.user.userId,
      username: req.user.username,
      role: req.user.role
    });
    if (!result.success) {
      res.status(400).json(result);
      return;
    }
    res.json(result);
  }
);
app.post(
  "/api/admin/quality/scan",
  requireAuth,
  requireRole(["super_admin", "admin", "editor"]),
  (req, res) => {
    const report = runDataQualityScan();
    res.json(report);
  }
);
app.get(
  "/api/admin/quality/report",
  requireAuth,
  (req, res) => {
    const report = getQualityReport();
    res.json(report);
  }
);
app.post(
  "/api/admin/quality/resolve",
  requireAuth,
  requireRole(["super_admin", "admin", "editor"]),
  (req, res) => {
    const { issueId } = req.body;
    if (!issueId) {
      res.status(400).json({ error: "issueId is required" });
      return;
    }
    resolveQualityIssue(issueId);
    res.json({ success: true });
  }
);
app.get("/api/admin/reports", (req, res) => {
  const reports = readJsonFile("onebd_correction_reports.json", []);
  const feedbacks = readJsonFile("onebd_citizen_feedbacks.json", []);
  const revisionLogs = readJsonFile("onebd_revision_logs.json", []);
  res.json({ reports, feedbacks, revisionLogs });
});
app.post(
  "/api/admin/reports/:id/status",
  requireAuth,
  requireRole(["super_admin", "admin", "editor"]),
  (req, res) => {
    const { id } = req.params;
    const { status, type } = req.body;
    if (type === "correction") {
      const reports = readJsonFile("onebd_correction_reports.json", []);
      const updated = reports.map(
        (r) => r.id === id ? { ...r, status } : r
      );
      writeJsonFile("onebd_correction_reports.json", updated);
    } else {
      const feedbacks = readJsonFile("onebd_citizen_feedbacks.json", []);
      const updated = feedbacks.map(
        (f) => f.id === id ? {
          ...f,
          status,
          adminNote: `${req.user?.displayName || req.user?.username} \u09A6\u09CD\u09AC\u09BE\u09B0\u09BE \u0985\u09A8\u09C1\u09AE\u09CB\u09A6\u09BF\u09A4\u0964`
        } : f
      );
      writeJsonFile("onebd_citizen_feedbacks.json", updated);
    }
    recordAuditLog(
      { id: req.user.userId, username: req.user.username, role: req.user.role },
      "REPORT_STATUS_UPDATED",
      id,
      "success",
      req.ip || "127.0.0.1",
      `Changed status to ${status}`
    );
    res.json({ success: true, id, status });
  }
);
app.delete(
  "/api/admin/reports",
  requireAuth,
  requireRole(["super_admin", "admin"]),
  (req, res) => {
    writeJsonFile("onebd_correction_reports.json", []);
    recordAuditLog(
      { id: req.user.userId, username: req.user.username, role: req.user.role },
      "REPORTS_CLEARED",
      "correction_reports",
      "success",
      req.ip || "127.0.0.1",
      "Purged all correction reports"
    );
    res.json({ success: true });
  }
);
async function startServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path3.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path3.resolve(distPath, "index.html"));
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[ONEBD Server] Full-Stack server running securely at http://0.0.0.0:${PORT}`);
  });
}
startServer().catch((err) => {
  console.error("Failed to start server:", err);
  logServerError(err.message);
});
