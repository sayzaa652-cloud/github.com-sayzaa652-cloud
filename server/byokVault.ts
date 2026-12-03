import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { sanitizeAccountStudentId } from './studentAuth.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, '..', '.data');
const VAULT_FILE = path.join(DATA_DIR, 'byok_vault.json');
const MASTER_KEY_FILE = path.join(DATA_DIR, '.byok_master.key');

export type ByokConnectionStatus = 'not_configured' | 'connected' | 'disconnected' | 'invalid';

export interface SanitizedByokErrorEntry {
  timestamp: string;
  feature: string;
  statusCode: number;
  message: string;
}

export interface ByokUsageMetrics {
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  quotaExceededCount: number;
  authErrorCount: number;
  lastRequestAt: string | null;
  featureCounts: Record<string, number>;
}

interface EncryptedByokVaultRecord {
  studentId: string;
  provider: 'google_gemini';
  status: Exclude<ByokConnectionStatus, 'not_configured'>;
  encryptedKey: string;
  iv: string;
  authTag: string;
  keyLast4: string;
  keyPrefix: string;
  configuredAt: string;
  updatedAt: string;
  lastTestedAt: string | null;
  lastTestOk: boolean | null;
  lastTestMessage: string;
  supportedModelsChecked: string[];
  usage: ByokUsageMetrics;
  recentErrors: SanitizedByokErrorEntry[];
}

export interface PublicByokStatusPayload {
  connected: boolean;
  hasStoredKey: boolean;
  status: ByokConnectionStatus;
  provider: 'google_gemini';
  providerLabel: string;
  maskedKey: string | null;
  configuredAt: string | null;
  updatedAt: string | null;
  lastTestedAt: string | null;
  lastTestOk: boolean | null;
  lastTestMessage: string | null;
  supportedModelsChecked: string[];
  usage: ByokUsageMetrics;
  recentErrors: SanitizedByokErrorEntry[];
  quotaNote: string;
}

export class ByokAccessError extends Error {
  status: number;
  isApiKeyMissing?: boolean;
  isApiKeyInvalid?: boolean;
  isQuotaExceeded?: boolean;

  constructor(
    status: number,
    message: string,
    flags: { isApiKeyMissing?: boolean; isApiKeyInvalid?: boolean; isQuotaExceeded?: boolean } = {}
  ) {
    super(message);
    this.status = status;
    this.isApiKeyMissing = flags.isApiKeyMissing;
    this.isApiKeyInvalid = flags.isApiKeyInvalid;
    this.isQuotaExceeded = flags.isQuotaExceeded;
  }
}

let cachedDerivedAesKey: Buffer | null = null;

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function getMasterEncryptionKey(): Buffer {
  if (cachedDerivedAesKey) return cachedDerivedAesKey;

  const envKey = process.env.BYOK_ENCRYPTION_KEY?.trim();
  if (envKey && envKey.length >= 16) {
    cachedDerivedAesKey = crypto.scryptSync(envKey, 'pathfinder-byok-vault-salt-v1', 32);
    return cachedDerivedAesKey;
  }

  // Fallback for local runtime outside git-tracked files when BYOK_ENCRYPTION_KEY env var is not configured
  try {
    ensureDataDir();
    let hexMaterial = '';
    if (fs.existsSync(MASTER_KEY_FILE)) {
      hexMaterial = fs.readFileSync(MASTER_KEY_FILE, 'utf-8').trim();
    }
    if (!/^[0-9a-f]{64}$/i.test(hexMaterial)) {
      hexMaterial = crypto.randomBytes(32).toString('hex');
      fs.writeFileSync(MASTER_KEY_FILE, hexMaterial, { encoding: 'utf-8', mode: 0o600 });
    }
    cachedDerivedAesKey = crypto.scryptSync(hexMaterial, 'pathfinder-byok-vault-salt-v1', 32);
    return cachedDerivedAesKey;
  } catch {
    cachedDerivedAesKey = crypto.randomBytes(32);
    return cachedDerivedAesKey;
  }
}

export function sanitizeSecretString(raw: unknown, knownSecret?: string): string {
  const base = typeof raw === 'string' ? raw : raw instanceof Error ? raw.message : String(raw || '');
  let cleaned = base
    .replace(/AIza[0-9A-Za-z_-]{8,}/g, '[REDACTED_API_KEY]')
    .replace(/(Bearer\s+)[A-Za-z0-9._~+/-]+/gi, '$1[REDACTED_TOKEN]')
    .replace(/([?&]key=)[^&\s]+/gi, '$1[REDACTED_API_KEY]');

  if (knownSecret && knownSecret.length >= 8) {
    cleaned = cleaned.split(knownSecret).join('[REDACTED_API_KEY]');
  }
  return cleaned.replace(/[\r\n]+/g, ' ').trim().slice(0, 260);
}

function encryptStudentApiKey(studentId: string, plainApiKey: string): {
  encryptedKey: string;
  iv: string;
  authTag: string;
} {
  const key = getMasterEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(studentId, 'utf8'));
  const encrypted = Buffer.concat([cipher.update(plainApiKey, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return {
    encryptedKey: encrypted.toString('base64'),
    iv: iv.toString('base64'),
    authTag: authTag.toString('base64'),
  };
}

function decryptStudentApiKey(studentId: string, record: EncryptedByokVaultRecord): string {
  const key = getMasterEncryptionKey();
  const iv = Buffer.from(record.iv, 'base64');
  const authTag = Buffer.from(record.authTag, 'base64');
  const encryptedBuf = Buffer.from(record.encryptedKey, 'base64');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAAD(Buffer.from(studentId, 'utf8'));
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([decipher.update(encryptedBuf), decipher.final()]);
  return decrypted.toString('utf8');
}

function readVaultStore(): Record<string, EncryptedByokVaultRecord> {
  try {
    if (!fs.existsSync(VAULT_FILE)) return {};
    const raw = fs.readFileSync(VAULT_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (err) {
    console.warn('Could not read BYOK vault store:', sanitizeSecretString(err));
    return {};
  }
}

function writeVaultStore(store: Record<string, EncryptedByokVaultRecord>): void {
  ensureDataDir();
  const tmpFile = `${VAULT_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), { encoding: 'utf-8', mode: 0o600 });
  fs.renameSync(tmpFile, VAULT_FILE);
}

function createDefaultUsage(): ByokUsageMetrics {
  return {
    totalRequests: 0,
    successfulRequests: 0,
    failedRequests: 0,
    quotaExceededCount: 0,
    authErrorCount: 0,
    lastRequestAt: null,
    featureCounts: {},
  };
}

export function validateGeminiApiKeyFormat(raw: unknown): {
  valid: boolean;
  cleanKey: string;
  error?: string;
} {
  if (typeof raw !== 'string') {
    return { valid: false, cleanKey: '', error: 'Please paste your Google Gemini API key.' };
  }
  const cleanKey = raw.trim();
  if (!cleanKey) {
    return { valid: false, cleanKey: '', error: 'Gemini API key cannot be empty.' };
  }
  if (/\s/.test(cleanKey)) {
    return { valid: false, cleanKey: '', error: 'Gemini API key must not contain spaces or line breaks.' };
  }
  if (!/^AIza[0-9A-Za-z_-]{20,120}$/.test(cleanKey)) {
    return {
      valid: false,
      cleanKey: '',
      error: 'Invalid Gemini API key format. Google Gemini keys from Google AI Studio begin with "AIza" followed by at least 20 characters.',
    };
  }
  return { valid: true, cleanKey };
}

export async function testGeminiKeyConnection(candidateKey: string): Promise<{
  ok: boolean;
  statusCode: number;
  message: string;
  supportedModelsChecked: string[];
  isInvalidKey?: boolean;
  isQuotaExceeded?: boolean;
}> {
  try {
    const client = new GoogleGenAI({
      apiKey: candidateKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const listPromise = client.models.list({ config: { pageSize: 12 } });
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Gemini API verification request timed out after 10s.')), 10000)
    );

    const pager: any = await Promise.race([listPromise, timeoutPromise]);
    const collectedModels: string[] = [];
    const pageItems = Array.isArray(pager?.page) ? pager.page : [];
    for (const m of pageItems) {
      const name = typeof m?.name === 'string' ? m.name.replace(/^models\//, '') : '';
      if (name && collectedModels.length < 8) {
        collectedModels.push(name);
      }
    }

    return {
      ok: true,
      statusCode: 200,
      message: 'Connection verified with Google Gemini using your personal API key.',
      supportedModelsChecked: collectedModels,
    };
  } catch (err: any) {
    const sanitizedMsg = sanitizeSecretString(err, candidateKey);
    const rawStatus = Number(err?.status) || 0;
    const isInvalidKey =
      rawStatus === 400 ||
      rawStatus === 401 ||
      rawStatus === 403 ||
      /API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(sanitizedMsg);
    const isQuotaExceeded =
      rawStatus === 429 || /RESOURCE_EXHAUSTED|Quota exceeded|429/i.test(sanitizedMsg);

    return {
      ok: false,
      statusCode: isInvalidKey ? 403 : isQuotaExceeded ? 429 : 502,
      message: isInvalidKey
        ? 'Google Gemini rejected this API key as invalid or lacking permission. Verify you copied the complete active key from Google AI Studio.'
        : isQuotaExceeded
        ? 'Your Google Gemini API key is recognized, but its current Google Cloud quota or rate limit was reached.'
        : `Connection check could not complete: ${sanitizedMsg || 'Network or service timeout.'}`,
      supportedModelsChecked: [],
      isInvalidKey,
      isQuotaExceeded,
    };
  }
}

export async function saveStudentByokKey(params: {
  studentId: string;
  rawApiKey: unknown;
  verifyConnection?: boolean;
}): Promise<{ ok: true; status: PublicByokStatusPayload; testWarning?: string } | { ok: false; statusCode: number; error: string }> {
  const cleanId = sanitizeAccountStudentId(params.studentId);
  if (!cleanId) {
    return { ok: false, statusCode: 400, error: 'Valid student account session is required.' };
  }

  const formatCheck = validateGeminiApiKeyFormat(params.rawApiKey);
  if (!formatCheck.valid) {
    return { ok: false, statusCode: 400, error: formatCheck.error || 'Invalid API key format.' };
  }

  const plainKey = formatCheck.cleanKey;
  let lastTestedAt: string | null = null;
  let lastTestOk: boolean | null = null;
  let lastTestMessage = 'Key saved and encrypted.';
  let supportedModelsChecked: string[] = [];
  let recordStatus: Exclude<ByokConnectionStatus, 'not_configured'> = 'connected';
  let testWarning: string | undefined;

  if (params.verifyConnection !== false) {
    const check = await testGeminiKeyConnection(plainKey);
    lastTestedAt = new Date().toISOString();
    lastTestOk = check.ok;
    lastTestMessage = check.message;
    supportedModelsChecked = check.supportedModelsChecked;

    if (check.isInvalidKey) {
      return {
        ok: false,
        statusCode: 400,
        error: check.message,
      };
    }

    if (!check.ok) {
      // Allow saving if quota-limited or transient network error, while recording honest diagnostic
      testWarning = check.message;
    }
  }

  const store = readVaultStore();
  const existing = store[cleanId];
  const now = new Date().toISOString();
  const encrypted = encryptStudentApiKey(cleanId, plainKey);

  store[cleanId] = {
    studentId: cleanId,
    provider: 'google_gemini',
    status: recordStatus,
    encryptedKey: encrypted.encryptedKey,
    iv: encrypted.iv,
    authTag: encrypted.authTag,
    keyLast4: plainKey.slice(-4),
    keyPrefix: plainKey.slice(0, 4),
    configuredAt: existing?.configuredAt || now,
    updatedAt: now,
    lastTestedAt,
    lastTestOk,
    lastTestMessage,
    supportedModelsChecked,
    usage: existing?.usage || createDefaultUsage(),
    recentErrors: existing?.recentErrors || [],
  };

  writeVaultStore(store);

  return {
    ok: true,
    status: getStudentByokStatus(cleanId),
    testWarning,
  };
}

export async function testStoredStudentByokKey(studentId: string): Promise<{
  ok: boolean;
  statusCode: number;
  message: string;
  byokStatus: PublicByokStatusPayload;
}> {
  const cleanId = sanitizeAccountStudentId(studentId);
  const store = readVaultStore();
  const existing = store[cleanId];

  if (!existing) {
    return {
      ok: false,
      statusCode: 404,
      message: 'No Gemini API key is saved for your account yet. Add your key first.',
      byokStatus: getStudentByokStatus(cleanId),
    };
  }

  let plainKey = '';
  try {
    plainKey = decryptStudentApiKey(cleanId, existing);
  } catch {
    existing.status = 'invalid';
    existing.lastTestedAt = new Date().toISOString();
    existing.lastTestOk = false;
    existing.lastTestMessage = 'Stored encrypted key could not be decrypted with the current server encryption key. Please re-enter and save your Gemini API key.';
    writeVaultStore(store);
    return {
      ok: false,
      statusCode: 400,
      message: existing.lastTestMessage,
      byokStatus: getStudentByokStatus(cleanId),
    };
  }

  const check = await testGeminiKeyConnection(plainKey);
  existing.lastTestedAt = new Date().toISOString();
  existing.lastTestOk = check.ok;
  existing.lastTestMessage = check.message;
  existing.supportedModelsChecked = check.supportedModelsChecked;
  existing.status = check.ok ? 'connected' : check.isInvalidKey ? 'invalid' : existing.status;

  if (!check.ok) {
    existing.recentErrors = [
      {
        timestamp: existing.lastTestedAt,
        feature: 'connection_test',
        statusCode: check.statusCode,
        message: sanitizeSecretString(check.message, plainKey),
      },
      ...(existing.recentErrors || []),
    ].slice(0, 10);
  }

  writeVaultStore(store);

  return {
    ok: check.ok,
    statusCode: check.statusCode,
    message: check.message,
    byokStatus: getStudentByokStatus(cleanId),
  };
}

export function setStudentByokConnectionState(
  studentId: string,
  action: 'disconnect' | 'reconnect'
): { ok: true; byokStatus: PublicByokStatusPayload } | { ok: false; statusCode: number; error: string } {
  const cleanId = sanitizeAccountStudentId(studentId);
  const store = readVaultStore();
  const existing = store[cleanId];
  if (!existing) {
    return { ok: false, statusCode: 404, error: 'No stored Gemini API key found for your account.' };
  }

  if (action === 'disconnect') {
    existing.status = 'disconnected';
    existing.updatedAt = new Date().toISOString();
    existing.lastTestMessage = 'API key disconnected by student. No AI requests can run until reconnected.';
  } else {
    existing.status = 'connected';
    existing.updatedAt = new Date().toISOString();
    existing.lastTestMessage = 'API key reconnected. Click Test Connection to verify.';
  }

  writeVaultStore(store);
  return { ok: true, byokStatus: getStudentByokStatus(cleanId) };
}

export function deleteStudentByokKey(studentId: string): PublicByokStatusPayload {
  const cleanId = sanitizeAccountStudentId(studentId);
  const store = readVaultStore();
  if (Object.prototype.hasOwnProperty.call(store, cleanId)) {
    delete store[cleanId];
    writeVaultStore(store);
  }
  return getStudentByokStatus(cleanId);
}

export function hasAnyByokRecord(studentId: string): boolean {
  const cleanId = sanitizeAccountStudentId(studentId);
  if (!cleanId) return false;
  const store = readVaultStore();
  return Boolean(store[cleanId]);
}

export function getStudentByokStatus(studentId: string): PublicByokStatusPayload {
  const cleanId = sanitizeAccountStudentId(studentId);
  const store = readVaultStore();
  const record = cleanId ? store[cleanId] : undefined;

  if (!record) {
    return {
      connected: false,
      hasStoredKey: false,
      status: 'not_configured',
      provider: 'google_gemini',
      providerLabel: 'Google Gemini (Your Personal API Key)',
      maskedKey: null,
      configuredAt: null,
      updatedAt: null,
      lastTestedAt: null,
      lastTestOk: null,
      lastTestMessage: null,
      supportedModelsChecked: [],
      usage: createDefaultUsage(),
      recentErrors: [],
      quotaNote:
        'Connect your own Google Gemini API key in Account Settings -> API Configuration. AI requests use your Google account quota and billing limits directly.',
    };
  }

  return {
    connected: record.status === 'connected',
    hasStoredKey: true,
    status: record.status,
    provider: 'google_gemini',
    providerLabel: 'Google Gemini (Your Personal API Key)',
    maskedKey: `${record.keyPrefix || 'AIza'}••••••••••••${record.keyLast4 || '****'}`,
    configuredAt: record.configuredAt,
    updatedAt: record.updatedAt,
    lastTestedAt: record.lastTestedAt,
    lastTestOk: record.lastTestOk,
    lastTestMessage: record.lastTestMessage || null,
    supportedModelsChecked: Array.isArray(record.supportedModelsChecked) ? record.supportedModelsChecked : [],
    usage: record.usage || createDefaultUsage(),
    recentErrors: Array.isArray(record.recentErrors) ? record.recentErrors : [],
    quotaNote:
      'Your personal Google Gemini API key is encrypted at rest and isolated to your student account. Quota, rate limits, and any billing belong to your Google account.',
  };
}

export function recordStudentByokUsage(params: {
  studentId: string;
  feature: string;
  ok: boolean;
  statusCode?: number;
  errorMessage?: string;
  secretKeyUsed?: string;
}): void {
  const cleanId = sanitizeAccountStudentId(params.studentId);
  if (!cleanId) return;

  const store = readVaultStore();
  const record = store[cleanId];
  if (!record) return;

  const usage = record.usage || createDefaultUsage();
  usage.totalRequests += 1;
  usage.lastRequestAt = new Date().toISOString();
  usage.featureCounts[params.feature] = (usage.featureCounts[params.feature] || 0) + 1;

  if (params.ok) {
    usage.successfulRequests += 1;
    if (record.status === 'invalid') {
      record.status = 'connected';
    }
  } else {
    usage.failedRequests += 1;
    const cleanedMsg = sanitizeSecretString(params.errorMessage || 'API request failed.', params.secretKeyUsed);
    const code = Number(params.statusCode) || 500;
    const isQuota = code === 429 || /RESOURCE_EXHAUSTED|Quota exceeded|429/i.test(cleanedMsg);
    const isAuthErr = code === 401 || code === 403 || /API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(cleanedMsg);

    if (isQuota) usage.quotaExceededCount += 1;
    if (isAuthErr) {
      usage.authErrorCount += 1;
      record.status = 'invalid';
      record.lastTestMessage = 'Gemini rejected your saved API key. Please check or replace it in API Configuration.';
    }

    record.recentErrors = [
      {
        timestamp: usage.lastRequestAt,
        feature: params.feature,
        statusCode: isQuota ? 429 : isAuthErr ? 403 : code,
        message: cleanedMsg,
      },
      ...(record.recentErrors || []),
    ].slice(0, 10);
  }

  record.usage = usage;
  writeVaultStore(store);
}

/**
 * Resolves a fresh per-student GoogleGenAI client using ONLY the authenticated student's
 * own encrypted Gemini API key. Never uses or falls back to any developer key.
 */
export function resolveStudentGeminiClient(studentId: string, feature: string): {
  ai: GoogleGenAI;
  apiKey: string;
  recordSuccess: () => void;
  recordFailure: (err: unknown, statusCode?: number) => void;
} {
  const cleanId = sanitizeAccountStudentId(studentId);
  if (!cleanId) {
    throw new ByokAccessError(
      401,
      'Please sign in to your student account before using AI features.',
      { isApiKeyMissing: true }
    );
  }

  const store = readVaultStore();
  const record = store[cleanId];

  if (!record) {
    throw new ByokAccessError(
      403,
      'No personal Gemini API key is configured for your account. Open Account Settings -> API Configuration to connect your own Google Gemini API key.',
      { isApiKeyMissing: true }
    );
  }

  if (record.status === 'disconnected') {
    throw new ByokAccessError(
      403,
      'Your Gemini API key is currently disconnected. Reconnect your key in Account Settings -> API Configuration to continue.',
      { isApiKeyMissing: true }
    );
  }

  let plainKey = '';
  try {
    plainKey = decryptStudentApiKey(cleanId, record);
  } catch {
    throw new ByokAccessError(
      403,
      'Your stored Gemini API key could not be decrypted. Please re-enter and save your key in Account Settings -> API Configuration.',
      { isApiKeyInvalid: true }
    );
  }

  if (!plainKey) {
    throw new ByokAccessError(
      403,
      'No valid Gemini API key found for your account. Please add your key in Account Settings -> API Configuration.',
      { isApiKeyMissing: true }
    );
  }

  const ai = new GoogleGenAI({
    apiKey: plainKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  return {
    ai,
    apiKey: plainKey,
    recordSuccess: () => {
      recordStudentByokUsage({ studentId: cleanId, feature, ok: true });
    },
    recordFailure: (err: unknown, statusCode?: number) => {
      recordStudentByokUsage({
        studentId: cleanId,
        feature,
        ok: false,
        statusCode,
        errorMessage: sanitizeSecretString(err, plainKey),
        secretKeyUsed: plainKey,
      });
    },
  };
}
