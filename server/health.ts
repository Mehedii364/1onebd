import os from 'os';
import { readJsonFile, writeJsonFile } from './db.js';

export interface SystemHealthMetrics {
  status: 'healthy' | 'degraded' | 'unhealthy';
  uptimeSeconds: number;
  uptimeFormatted: string;
  nodeVersion: string;
  platform: string;
  memoryUsageMb: {
    rss: number;
    heapTotal: number;
    heapUsed: number;
  };
  totalSystemMemoryGb: number;
  freeSystemMemoryGb: number;
  storageStatus: {
    status: 'connected' | 'error';
    dataDir: string;
  };
  recentErrorCount: number;
  recentErrors: {
    id: string;
    message: string;
    timestamp: string;
    route?: string;
  }[];
  timestamp: string;
}

const startTime = Date.now();

export function logServerError(message: string, route?: string): void {
  const errors = readJsonFile<any[]>('system_errors.json', []);
  const entry = {
    id: `err-${Date.now()}`,
    message: message.slice(0, 300), // sanitize length
    route,
    timestamp: new Date().toISOString(),
  };
  const updated = [entry, ...errors].slice(0, 50);
  writeJsonFile('system_errors.json', updated);
}

export function getSystemHealth(): SystemHealthMetrics {
  const uptimeSeconds = Math.floor((Date.now() - startTime) / 1000);
  const hours = Math.floor(uptimeSeconds / 3600);
  const minutes = Math.floor((uptimeSeconds % 3600) / 60);
  const seconds = uptimeSeconds % 60;
  const uptimeFormatted = `${hours}h ${minutes}m ${seconds}s`;

  const mem = process.memoryUsage();
  const errors = readJsonFile<any[]>('system_errors.json', []);

  return {
    status: errors.length > 20 ? 'degraded' : 'healthy',
    uptimeSeconds,
    uptimeFormatted,
    nodeVersion: process.version,
    platform: `${os.type()} ${os.release()} (${os.arch()})`,
    memoryUsageMb: {
      rss: Math.round(mem.rss / (1024 * 1024)),
      heapTotal: Math.round(mem.heapTotal / (1024 * 1024)),
      heapUsed: Math.round(mem.heapUsed / (1024 * 1024)),
    },
    totalSystemMemoryGb: Math.round((os.totalmem() / (1024 * 1024 * 1024)) * 10) / 10,
    freeSystemMemoryGb: Math.round((os.freemem() / (1024 * 1024 * 1024)) * 10) / 10,
    storageStatus: {
      status: 'connected',
      dataDir: 'data/',
    },
    recentErrorCount: errors.length,
    recentErrors: errors.slice(0, 10),
    timestamp: new Date().toISOString(),
  };
}
