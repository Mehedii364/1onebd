import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { readJsonFile, writeJsonFile } from './db.ts';
import { recordAuditLog, recordSecurityEvent } from './security.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const BACKUPS_DIR = path.resolve(DATA_DIR, 'backups');

export interface BackupMetadata {
  id: string;
  filename: string;
  createdAt: string;
  sizeBytes: number;
  checksumSha256: string;
  itemCounts: {
    visits: number;
    clicks: number;
    auditLogs: number;
    securityEvents: number;
    feedbacks: number;
    users: number;
  };
  createdBy: string;
}

export function createDatabaseBackup(actor: { id: string; username: string; role: string }): BackupMetadata {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupId = `backup_${timestamp}`;
  const filename = `${backupId}.json`;
  const backupPath = path.join(BACKUPS_DIR, filename);

  const snapshot = {
    version: '1.0',
    createdAt: new Date().toISOString(),
    creator: actor.username,
    data: {
      visits: readJsonFile('visits.json', []),
      clicks: readJsonFile('clicks.json', []),
      audit_logs: readJsonFile('audit_logs.json', []),
      security_events: readJsonFile('security_events.json', []),
      feedbacks: readJsonFile('onebd_citizen_feedbacks.json', []),
      correction_reports: readJsonFile('onebd_correction_reports.json', []),
      revision_logs: readJsonFile('onebd_revision_logs.json', []),
    },
  };

  const content = JSON.stringify(snapshot, null, 2);
  const checksum = crypto.createHash('sha256').update(content).digest('hex');

  fs.writeFileSync(backupPath, content, 'utf-8');
  const stats = fs.statSync(backupPath);

  const metadata: BackupMetadata = {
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
      users: 5,
    },
    createdBy: actor.username,
  };

  // Record in backup index
  const index = readJsonFile<BackupMetadata[]>('backups_index.json', []);
  writeJsonFile('backups_index.json', [metadata, ...index]);

  recordAuditLog(
    actor,
    'BACKUP_CREATED',
    filename,
    'success',
    '127.0.0.1',
    `Manual system snapshot created (${stats.size} bytes)`
  );

  return metadata;
}

export function listBackups(): BackupMetadata[] {
  return readJsonFile<BackupMetadata[]>('backups_index.json', []);
}

export function restoreDatabaseBackup(
  backupId: string,
  actor: { id: string; username: string; role: string }
): { success: boolean; message: string } {
  const index = readJsonFile<BackupMetadata[]>('backups_index.json', []);
  const meta = index.find((b) => b.id === backupId);
  if (!meta) {
    return { success: false, message: 'Backup file not found in registry' };
  }

  const backupPath = path.join(BACKUPS_DIR, meta.filename);
  if (!fs.existsSync(backupPath)) {
    return { success: false, message: 'Physical backup file missing from storage' };
  }

  // 1. Validate Integrity checksum
  const content = fs.readFileSync(backupPath, 'utf-8');
  const calculatedChecksum = crypto.createHash('sha256').update(content).digest('hex');
  if (calculatedChecksum !== meta.checksumSha256) {
    recordSecurityEvent(
      'BACKUP_INTEGRITY_MISMATCH',
      'critical',
      '127.0.0.1',
      'System',
      `Backup checksum mismatch for ${meta.filename}`,
      actor.username
    );
    return { success: false, message: 'Backup integrity verification failed: Checksum mismatch!' };
  }

  // 2. Pre-restore automatic safety backup
  createDatabaseBackup({ id: 'system', username: 'system-pre-restore', role: 'super_admin' });

  // 3. Restore data files safely
  try {
    const snapshot = JSON.parse(content);
    if (snapshot.data) {
      if (snapshot.data.visits) writeJsonFile('visits.json', snapshot.data.visits);
      if (snapshot.data.clicks) writeJsonFile('clicks.json', snapshot.data.clicks);
      if (snapshot.data.audit_logs) writeJsonFile('audit_logs.json', snapshot.data.audit_logs);
      if (snapshot.data.security_events) writeJsonFile('security_events.json', snapshot.data.security_events);
      if (snapshot.data.feedbacks) writeJsonFile('onebd_citizen_feedbacks.json', snapshot.data.feedbacks);
      if (snapshot.data.correction_reports) writeJsonFile('onebd_correction_reports.json', snapshot.data.correction_reports);
      if (snapshot.data.revision_logs) writeJsonFile('onebd_revision_logs.json', snapshot.data.revision_logs);
    }

    recordAuditLog(
      actor,
      'BACKUP_RESTORED',
      meta.filename,
      'success',
      '127.0.0.1',
      `Restored state from backup ${meta.filename}`
    );

    return { success: true, message: `Successfully restored backup from ${meta.createdAt}` };
  } catch (err: any) {
    return { success: false, message: `Failed to parse or restore data: ${err.message}` };
  }
}
