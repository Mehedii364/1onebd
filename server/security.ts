import crypto from 'crypto';
import { readJsonFile, writeJsonFile } from './db.js';

export type SecuritySeverity = 'info' | 'warning' | 'critical';

export interface SecurityEvent {
  id: string;
  eventType: string;
  severity: SecuritySeverity;
  username?: string;
  ip: string;
  userAgent: string;
  timestamp: string;
  details: string;
  acknowledged?: boolean;
}

export interface AuditLogEntry {
  id: string;
  actorId: string;
  actorUsername: string;
  actorRole: string;
  action: string;
  targetResource: string;
  outcome: 'success' | 'failure' | 'denied';
  timestamp: string;
  ip: string;
  reason?: string;
  changes?: Record<string, any>;
}

// Log Security Event
export function recordSecurityEvent(
  eventType: string,
  severity: SecuritySeverity,
  ip: string,
  userAgent: string,
  details: string,
  username?: string
): SecurityEvent {
  const events = readJsonFile<SecurityEvent[]>('security_events.json', []);
  const event: SecurityEvent = {
    id: `sec-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`,
    eventType,
    severity,
    username,
    ip: ip.replace(/^.*:/, ''), // clean ipv6 localhost
    userAgent: userAgent || 'Unknown',
    timestamp: new Date().toISOString(),
    details,
    acknowledged: false,
  };

  // Keep last 1000 events to avoid unbounded file growth
  const updated = [event, ...events].slice(0, 1000);
  writeJsonFile('security_events.json', updated);
  return event;
}

// Log Audit Trail Entry (Append-only)
export function recordAuditLog(
  actor: { id: string; username: string; role: string },
  action: string,
  targetResource: string,
  outcome: 'success' | 'failure' | 'denied',
  ip: string,
  reason?: string,
  changes?: Record<string, any>
): AuditLogEntry {
  const logs = readJsonFile<AuditLogEntry[]>('audit_logs.json', []);
  const entry: AuditLogEntry = {
    id: `aud-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`,
    actorId: actor.id,
    actorUsername: actor.username,
    actorRole: actor.role,
    action,
    targetResource,
    outcome,
    timestamp: new Date().toISOString(),
    ip: ip.replace(/^.*:/, ''),
    reason,
    changes,
  };

  const updated = [entry, ...logs].slice(0, 2000);
  writeJsonFile('audit_logs.json', updated);
  return entry;
}

export function getSecurityEvents(limit = 100): SecurityEvent[] {
  const events = readJsonFile<SecurityEvent[]>('security_events.json', []);
  return events.slice(0, limit);
}

export function acknowledgeSecurityAlert(alertId: string): boolean {
  const events = readJsonFile<SecurityEvent[]>('security_events.json', []);
  const updated = events.map((ev) =>
    ev.id === alertId ? { ...ev, acknowledged: true } : ev
  );
  writeJsonFile('security_events.json', updated);
  return true;
}

export function getAuditLogs(options?: {
  actor?: string;
  action?: string;
  limit?: number;
}): AuditLogEntry[] {
  let logs = readJsonFile<AuditLogEntry[]>('audit_logs.json', []);
  if (options?.actor) {
    logs = logs.filter((l) => l.actorUsername.toLowerCase().includes(options.actor!.toLowerCase()));
  }
  if (options?.action) {
    logs = logs.filter((l) => l.action.toLowerCase().includes(options.action!.toLowerCase()));
  }
  return logs.slice(0, options?.limit || 200);
}
