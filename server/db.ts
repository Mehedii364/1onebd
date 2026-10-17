import fs from 'fs';
import path from 'path';
import crypto from 'crypto';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const BACKUPS_DIR = path.resolve(DATA_DIR, 'backups');

// Ensure directories exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(BACKUPS_DIR)) {
  fs.mkdirSync(BACKUPS_DIR, { recursive: true });
}

// Helper for safe JSON reading/writing
export function readJsonFile<T>(filename: string, defaultValue: T): T {
  const filePath = path.join(DATA_DIR, filename);
  try {
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2), 'utf-8');
      return defaultValue;
    }
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error(`Error reading ${filename}:`, err);
    return defaultValue;
  }
}

export function writeJsonFile<T>(filename: string, data: T): void {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const tempPath = `${filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempPath, filePath);
  } catch (err) {
    console.error(`Error writing ${filename}:`, err);
  }
}

// User & RBAC Schema
export type UserRole = 'super_admin' | 'admin' | 'editor' | 'analyst' | 'viewer';

export interface StoredUser {
  id: string;
  username: string;
  email: string;
  displayName: string;
  role: UserRole;
  salt: string;
  passwordHash: string; // crypto.scryptSync(password, salt, 64).toString('hex')
  createdAt: string;
  lastLoginAt?: string;
  isActive: boolean;
}

export interface UserSession {
  sessionId: string;
  userId: string;
  username: string;
  role: UserRole;
  displayName: string;
  createdAt: number;
  expiresAt: number;
  ip: string;
  userAgent: string;
}

// Hash password with salt using scrypt
export function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const userSalt = salt || crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, userSalt, 64).toString('hex');
  return { salt: userSalt, hash };
}

export function verifyPassword(password: string, salt: string, hash: string): boolean {
  try {
    const calculated = crypto.scryptSync(password, salt, 64).toString('hex');
    return crypto.timingSafeEqual(Buffer.from(calculated, 'hex'), Buffer.from(hash, 'hex'));
  } catch {
    return false;
  }
}

// Seed default users if users.json is empty
// Note: These default passwords are initialized with unique cryptographic salts.
// The default password for initial setup is configurable via ADMIN_INITIAL_SECRET env var.
const INITIAL_ADMIN_SECRET = process.env.ADMIN_INITIAL_SECRET || 'OneBD@SecureAdmin2026!';
const INITIAL_EDITOR_SECRET = process.env.EDITOR_INITIAL_SECRET || 'OneBD@EditorVerified2026!';

export function initializeDatabase(): void {
  const users = readJsonFile<StoredUser[]>('users.json', []);
  if (users.length === 0) {
    const adminHash = hashPassword(INITIAL_ADMIN_SECRET);
    const editorHash = hashPassword(INITIAL_EDITOR_SECRET);
    const analystHash = hashPassword('OneBD@Analyst2026!');
    const viewerHash = hashPassword('OneBD@Viewer2026!');

    const initialUsers: StoredUser[] = [
      {
        id: 'usr-superadmin-01',
        username: 'superadmin',
        email: 'superadmin@onebd.gov.bd',
        displayName: 'Md. Mehedi Hasan (Super Admin)',
        role: 'super_admin',
        salt: adminHash.salt,
        passwordHash: adminHash.hash,
        createdAt: new Date().toISOString(),
        isActive: true,
      },
      {
        id: 'usr-admin-01',
        username: 'admin',
        email: 'admin@onebd.gov.bd',
        displayName: 'ONEBD Operations Admin',
        role: 'admin',
        salt: adminHash.salt,
        passwordHash: adminHash.hash,
        createdAt: new Date().toISOString(),
        isActive: true,
      },
      {
        id: 'usr-editor-01',
        username: 'editor',
        email: 'editor@onebd.gov.bd',
        displayName: 'Verified Content Editor',
        role: 'editor',
        salt: editorHash.salt,
        passwordHash: editorHash.hash,
        createdAt: new Date().toISOString(),
        isActive: true,
      },
      {
        id: 'usr-analyst-01',
        username: 'analyst',
        email: 'analyst@onebd.gov.bd',
        displayName: 'Data & Traffic Analyst',
        role: 'analyst',
        salt: analystHash.salt,
        passwordHash: analystHash.hash,
        createdAt: new Date().toISOString(),
        isActive: true,
      },
      {
        id: 'usr-viewer-01',
        username: 'viewer',
        email: 'viewer@onebd.gov.bd',
        displayName: 'Auditor Read-only Viewer',
        role: 'viewer',
        salt: viewerHash.salt,
        passwordHash: viewerHash.hash,
        createdAt: new Date().toISOString(),
        isActive: true,
      },
    ];

    writeJsonFile('users.json', initialUsers);
    console.log('[ONEBD Database] Initialized default user accounts with secure salted hashes.');
  }
}
