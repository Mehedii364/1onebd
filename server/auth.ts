import crypto from 'crypto';
import type { Request, Response, NextFunction } from 'express';
import {
  readJsonFile,
  writeJsonFile,
  type StoredUser,
  type UserSession,
  type UserRole,
  verifyPassword,
  hashPassword,
} from './db.ts';
import { recordSecurityEvent, recordAuditLog } from './security.ts';

// Extend Express Request
declare global {
  namespace Express {
    interface Request {
      user?: UserSession;
    }
  }
}

// In-memory Rate Limiting for Login Attempts
interface LoginAttemptRecord {
  attempts: number;
  lastAttemptTime: number;
  lockedUntil: number;
}
const loginAttempts = new Map<string, LoginAttemptRecord>();

const MAX_ATTEMPTS = 5;
const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes lockout after 5 failed tries

export function checkLoginRateLimit(identifier: string): { allowed: boolean; waitSeconds?: number } {
  const record = loginAttempts.get(identifier);
  if (!record) return { allowed: true };

  const now = Date.now();
  if (record.lockedUntil > now) {
    const waitSeconds = Math.ceil((record.lockedUntil - now) / 1000);
    return { allowed: false, waitSeconds };
  }

  // Reset if lockout expired
  if (record.lockedUntil <= now && record.attempts >= MAX_ATTEMPTS) {
    loginAttempts.delete(identifier);
    return { allowed: true };
  }

  return { allowed: true };
}

export function registerFailedLogin(identifier: string): { locked: boolean; waitSeconds?: number } {
  const now = Date.now();
  const record = loginAttempts.get(identifier) || {
    attempts: 0,
    lastAttemptTime: now,
    lockedUntil: 0,
  };

  record.attempts += 1;
  record.lastAttemptTime = now;

  if (record.attempts >= MAX_ATTEMPTS) {
    record.lockedUntil = now + LOCKOUT_MS;
    loginAttempts.set(identifier, record);
    const waitSeconds = Math.ceil(LOCKOUT_MS / 1000);
    return { locked: true, waitSeconds };
  }

  loginAttempts.set(identifier, record);
  return { locked: false };
}

export function resetLoginAttempts(identifier: string): void {
  loginAttempts.delete(identifier);
}

// In-memory active sessions backed by session store
const activeSessions = new Map<string, UserSession>();
const SESSION_LIFETIME_MS = 24 * 60 * 60 * 1000; // 24 hours

export function createSession(user: StoredUser, ip: string, userAgent: string): string {
  const sessionId = crypto.randomBytes(32).toString('hex');
  const session: UserSession = {
    sessionId,
    userId: user.id,
    username: user.username,
    role: user.role,
    displayName: user.displayName,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_LIFETIME_MS,
    ip: ip.replace(/^.*:/, ''),
    userAgent: userAgent || 'Unknown',
  };

  activeSessions.set(sessionId, session);
  return sessionId;
}

export function getSession(sessionId: string): UserSession | null {
  if (!sessionId) return null;
  const session = activeSessions.get(sessionId);
  if (!session) return null;

  if (session.expiresAt < Date.now()) {
    activeSessions.delete(sessionId);
    return null;
  }

  return session;
}

export function revokeSession(sessionId: string): boolean {
  return activeSessions.delete(sessionId);
}

// Extract session token from cookie or Authorization header
export function extractSessionId(req: Request): string | null {
  // 1. From HttpOnly Cookie
  if (req.cookies && req.cookies.onebd_session) {
    return req.cookies.onebd_session;
  }
  // 2. From Authorization Header (Bearer token fallback)
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.substring(7).trim();
  }
  return null;
}

// Authentication Middleware
export function authMiddleware(req: Request, res: Response, next: NextFunction): void {
  const sessionId = extractSessionId(req);
  if (sessionId) {
    const session = getSession(sessionId);
    if (session) {
      req.user = session;
    }
  }
  next();
}

// Require Authenticated User
export function requireAuth(req: Request, res: Response, next: NextFunction): void {
  if (!req.user) {
    recordSecurityEvent(
      'UNAUTHORIZED_ACCESS_ATTEMPT',
      'warning',
      req.ip || '127.0.0.1',
      req.headers['user-agent'] as string,
      `Unauthenticated attempt to access protected route ${req.originalUrl}`
    );
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  next();
}

// Role Hierarchy & Permission Checker
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  super_admin: [
    'all',
    'view_dashboard',
    'view_analytics',
    'export_analytics',
    'manage_reports',
    'manage_feedbacks',
    'create_audit_log',
    'view_audit_trail',
    'export_audit_trail',
    'view_security_events',
    'acknowledge_alerts',
    'view_system_health',
    'create_backup',
    'restore_backup',
    'run_quality_scan',
    'change_user_role',
    'clear_data',
  ],
  admin: [
    'view_dashboard',
    'view_analytics',
    'export_analytics',
    'manage_reports',
    'manage_feedbacks',
    'create_audit_log',
    'view_audit_trail',
    'export_audit_trail',
    'view_security_events',
    'acknowledge_alerts',
    'view_system_health',
    'create_backup',
    'run_quality_scan',
    'clear_data',
  ],
  editor: [
    'view_dashboard',
    'manage_reports',
    'manage_feedbacks',
    'view_audit_trail',
    'create_audit_log',
    'run_quality_scan',
  ],
  analyst: [
    'view_dashboard',
    'view_analytics',
    'export_analytics',
    'view_system_health',
    'view_audit_trail',
  ],
  viewer: [
    'view_dashboard',
    'view_audit_trail',
  ],
};

export function hasPermission(role: UserRole, permission: string): boolean {
  const perms = ROLE_PERMISSIONS[role] || [];
  return perms.includes('all') || perms.includes(permission);
}

// RBAC Middleware
export function requireRole(allowedRoles: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Authentication required' });
      return;
    }

    if (!allowedRoles.includes(req.user.role)) {
      recordSecurityEvent(
        'ACCESS_DENIED_FORBIDDEN_ROLE',
        'warning',
        req.ip || '127.0.0.1',
        req.headers['user-agent'] as string,
        `User ${req.user.username} with role ${req.user.role} denied access to ${req.originalUrl}. Required: ${allowedRoles.join(', ')}`,
        req.user.username
      );

      recordAuditLog(
        { id: req.user.userId, username: req.user.username, role: req.user.role },
        'ACCESS_DENIED',
        req.originalUrl,
        'denied',
        req.ip || '127.0.0.1',
        `Role ${req.user.role} insufficient for route`
      );

      res.status(403).json({
        error: 'Forbidden: Insufficient privileges for this operation',
        requiredRoles: allowedRoles,
      });
      return;
    }

    next();
  };
}
