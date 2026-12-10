import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  getStudentComplianceState,
  isMinor13To17Compliance,
  isMinorUnder13Compliance,
  sanitizeAccountStudentId,
} from './studentAuth.ts';
import {
  BYOK_PROVIDER_CATALOG,
  BYOK_PROVIDER_ORDER,
  type ByokProviderId,
  isValidByokProviderId,
  normalizeAndValidateGeminiApiKey,
  normalizeAndValidateProviderApiKey,
} from '../src/utils/geminiKeyValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.resolve(__dirname, '..', '.data');
const VAULT_FILE = path.join(DATA_DIR, 'byok_vault.json');
const MASTER_KEY_FILE = path.join(DATA_DIR, '.byok_master.key');

export type ByokConnectionStatus =
  | 'not_configured'
  | 'untested'
  | 'connected'
  | 'disconnected'
  | 'invalid';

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
  provider: ByokProviderId;
  status: Exclude<ByokConnectionStatus, 'not_configured'>;
  encryptedKey: string;
  iv: string;
  authTag: string;
  aadScope?: 'student' | 'student_provider';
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

interface StudentVaultBucket {
  studentId: string;
  activeProvider: ByokProviderId;
  records: Partial<Record<ByokProviderId, EncryptedByokVaultRecord>>;
}

export interface ProviderByokSlotStatus {
  provider: ByokProviderId;
  providerLabel: string;
  connected: boolean;
  hasStoredKey: boolean;
  status: ByokConnectionStatus;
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

export interface PublicByokStatusPayload extends ProviderByokSlotStatus {
  activeProvider: ByokProviderId;
  providers: Record<ByokProviderId, ProviderByokSlotStatus>;
  totalConnectedProviders: number;
  pathfinderCostNote: string;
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

function validateKeyVaultSecret(raw: string | undefined, secretName: string): string {
  if (!raw || typeof raw !== 'string') {
    throw new Error(`Missing ${secretName}. Environment variable is required.`);
  }
  const trimmed = raw.trim();
  const lower = trimmed.toLowerCase();
  if (
    trimmed.length < 32 ||
    lower.includes('my_session_secret') ||
    lower.includes('my_byok_encryption_key') ||
    lower.includes('changeme') ||
    lower.includes('example')
  ) {
    throw new Error(
      `Invalid ${secretName}. Must be a secure random secret of at least 32 characters without placeholder words (e.g. changeme, example, MY_BYOK_ENCRYPTION_KEY).`
    );
  }
  return trimmed;
}

function getMasterEncryptionKey(): Buffer {
  if (cachedDerivedAesKey) return cachedDerivedAesKey;

  const envKey = process.env.BYOK_ENCRYPTION_KEY;
  const trimmed = typeof envKey === 'string' ? envKey.trim() : '';
  const lower = trimmed.toLowerCase();
  const isPlaceholder =
    lower.includes('my_session_secret') ||
    lower.includes('my_byok_encryption_key') ||
    lower.includes('changeme') ||
    lower.includes('example');

  if (trimmed && !isPlaceholder) {
    if (trimmed.length < 32) {
      console.warn('BYOK_ENCRYPTION_KEY is shorter than 32 characters; stretching via scrypt for AES-256-GCM encryption.');
    }
    cachedDerivedAesKey = crypto.scryptSync(trimmed, 'pathfinder-byok-vault-salt-v1', 32);
    return cachedDerivedAesKey;
  }

  if (process.env.NODE_ENV === 'production') {
    console.warn(
      trimmed
        ? 'Placeholder BYOK_ENCRYPTION_KEY detected in environment; using server-generated persisted random master key.'
        : 'BYOK_ENCRYPTION_KEY not set in environment; using server-generated persisted random master key.'
    );
  }

  // Generate cryptographically random master key material inside DATA_DIR (with in-memory fallback)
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
    cachedDerivedAesKey = crypto.scryptSync(
      crypto.randomBytes(32).toString('hex'),
      'pathfinder-byok-vault-salt-v1',
      32
    );
    return cachedDerivedAesKey;
  }
}

export function assertByokVaultKeyConfigured(): void {
  getMasterEncryptionKey();
}

export function sanitizeSecretString(raw: unknown, knownSecret?: string): string {
  const base =
    typeof raw === 'string' ? raw : raw instanceof Error ? raw.message : String(raw || '');
  let cleaned = base
    .replace(/AIza[0-9A-Za-z_-]{8,}/g, '[REDACTED_GEMINI_KEY]')
    .replace(/xai-[0-9A-Za-z_-]{8,}/g, '[REDACTED_XAI_KEY]')
    .replace(/sk-ant-[0-9A-Za-z_-]{8,}/g, '[REDACTED_ANTHROPIC_KEY]')
    .replace(/sk-(?:proj-|svcacct-|live-|test-)?[0-9A-Za-z_-]{10,}/g, '[REDACTED_OPENAI_KEY]')
    .replace(/gsk_[0-9A-Za-z_-]{8,}/g, '[REDACTED_GROQ_KEY]')
    .replace(/(Bearer\s+)[A-Za-z0-9._~+/-]+/gi, '$1[REDACTED_TOKEN]')
    .replace(/(x-api-key[:=]\s*)[A-Za-z0-9._~+/-]+/gi, '$1[REDACTED_API_KEY]')
    .replace(/([?&]key=)[^&\s]+/gi, '$1[REDACTED_API_KEY]');

  if (knownSecret && knownSecret.length >= 4) {
    cleaned = cleaned.split(knownSecret).join('[REDACTED_API_KEY]');
    try {
      const encoded = encodeURIComponent(knownSecret);
      if (encoded && encoded !== knownSecret) {
        cleaned = cleaned.split(encoded).join('[REDACTED_API_KEY]');
      }
    } catch {
      // ignore URI encoding errors
    }
  }
  return cleaned.replace(/[\r\n]+/g, ' ').trim().slice(0, 320);
}

function extractUpstreamApiErrorMessage(
  rawErr: unknown,
  fallback: string,
  candidateKey?: string
): string {
  const rawText =
    typeof rawErr === 'string'
      ? rawErr
      : rawErr instanceof Error
      ? rawErr.message
      : rawErr && typeof rawErr === 'object'
      ? JSON.stringify(rawErr)
      : '';

  let extracted = rawText;
  const trimmed = rawText.trim();
  const jsonStart = trimmed.indexOf('{');
  if (jsonStart >= 0) {
    try {
      const parsed = JSON.parse(trimmed.slice(jsonStart));
      const innerMsg = parsed?.error?.message || parsed?.message;
      const innerStatus = parsed?.error?.status;
      if (typeof innerMsg === 'string' && innerMsg.trim()) {
        extracted =
          typeof innerStatus === 'string' && innerStatus.trim()
            ? `${innerMsg.trim()} [${innerStatus.trim()}]`
            : innerMsg.trim();
      }
    } catch {
      // Keep original text if not JSON
    }
  }

  return sanitizeSecretString(extracted || fallback, candidateKey) || fallback;
}

function buildAadString(
  studentId: string,
  provider: ByokProviderId,
  aadScope?: 'student' | 'student_provider'
): string {
  return aadScope === 'student_provider' ? `${studentId}:${provider}` : studentId;
}

function encryptStudentApiKey(
  studentId: string,
  provider: ByokProviderId,
  plainApiKey: string
): {
  encryptedKey: string;
  iv: string;
  authTag: string;
  aadScope: 'student_provider';
} {
  const key = getMasterEncryptionKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  cipher.setAAD(Buffer.from(buildAadString(studentId, provider, 'student_provider'), 'utf-8'));

  const encrypted = Buffer.concat([cipher.update(plainApiKey, 'utf-8'), cipher.final()]);
  const authTag = cipher.getAuthTag();

  return {
    encryptedKey: encrypted.toString('base64'),
    iv: iv.toString('base64'),
    authTag: authTag.toString('base64'),
    aadScope: 'student_provider',
  };
}

function decryptStudentApiKey(studentId: string, record: EncryptedByokVaultRecord): string {
  const key = getMasterEncryptionKey();
  const iv = Buffer.from(record.iv, 'base64');
  const authTag = Buffer.from(record.authTag, 'base64');
  const encrypted = Buffer.from(record.encryptedKey, 'base64');

  const aadStr = buildAadString(studentId, record.provider, record.aadScope);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAAD(Buffer.from(aadStr, 'utf-8'));
  decipher.setAuthTag(authTag);

  const decrypted = Buffer.concat([decipher.update(encrypted), decipher.final()]);
  return decrypted.toString('utf-8');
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

function normalizeLegacyOrBucketEntry(
  studentId: string,
  rawEntry: any
): StudentVaultBucket | null {
  if (!rawEntry || typeof rawEntry !== 'object' || Array.isArray(rawEntry)) {
    return null;
  }

  // Already migrated multi-provider bucket shape
  if (rawEntry.records && typeof rawEntry.records === 'object') {
    const cleanRecords: Partial<Record<ByokProviderId, EncryptedByokVaultRecord>> = {};
    for (const pid of BYOK_PROVIDER_ORDER) {
      const rec = rawEntry.records[pid];
      if (rec && typeof rec === 'object' && typeof rec.encryptedKey === 'string') {
        cleanRecords[pid] = {
          ...rec,
          studentId,
          provider: pid,
          aadScope: rec.aadScope || 'student_provider',
        };
      }
    }
    const active: ByokProviderId = isValidByokProviderId(rawEntry.activeProvider)
      ? rawEntry.activeProvider
      : 'google_gemini';
    return {
      studentId,
      activeProvider: active,
      records: cleanRecords,
    };
  }

  // Legacy single-record Gemini vault entry (preserving existing accounts/keys transparently)
  if (typeof rawEntry.encryptedKey === 'string' && typeof rawEntry.iv === 'string') {
    const legacyRecord: EncryptedByokVaultRecord = {
      studentId,
      provider: 'google_gemini',
      status: rawEntry.status || 'connected',
      encryptedKey: rawEntry.encryptedKey,
      iv: rawEntry.iv,
      authTag: rawEntry.authTag,
      aadScope: rawEntry.aadScope || 'student',
      keyLast4: rawEntry.keyLast4 || '****',
      keyPrefix: rawEntry.keyPrefix || 'AIza',
      configuredAt: rawEntry.configuredAt || new Date().toISOString(),
      updatedAt: rawEntry.updatedAt || new Date().toISOString(),
      lastTestedAt: rawEntry.lastTestedAt || null,
      lastTestOk: rawEntry.lastTestOk ?? null,
      lastTestMessage: rawEntry.lastTestMessage || 'Migrated Google Gemini key.',
      supportedModelsChecked: Array.isArray(rawEntry.supportedModelsChecked)
        ? rawEntry.supportedModelsChecked
        : [],
      usage: rawEntry.usage || createDefaultUsage(),
      recentErrors: Array.isArray(rawEntry.recentErrors) ? rawEntry.recentErrors : [],
    };
    return {
      studentId,
      activeProvider: 'google_gemini',
      records: { google_gemini: legacyRecord },
    };
  }

  return null;
}

function readAllVaultBuckets(): Record<string, StudentVaultBucket> {
  try {
    if (!fs.existsSync(VAULT_FILE)) return {};
    const raw = fs.readFileSync(VAULT_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    const buckets: Record<string, StudentVaultBucket> = {};
    for (const [sid, val] of Object.entries(parsed)) {
      const normalized = normalizeLegacyOrBucketEntry(sid, val);
      if (normalized) {
        buckets[sid] = normalized;
      }
    }
    return buckets;
  } catch (err) {
    console.warn('Could not read BYOK vault store:', sanitizeSecretString(err));
    return {};
  }
}

function writeAllVaultBuckets(buckets: Record<string, StudentVaultBucket>): void {
  ensureDataDir();
  const tmpFile = `${VAULT_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(buckets, null, 2), { encoding: 'utf-8', mode: 0o600 });
  fs.renameSync(tmpFile, VAULT_FILE);
}

function formatMaskedKey(prefix: string, last4: string): string {
  const safePrefix = prefix || '••••';
  return `${safePrefix}••••••••••••${last4 || '****'}`;
}

// Strictly respect each provider's actual API age terms without bypassing 18+ restrictions:
// Google Gemini API, xAI Grok API, Anthropic Claude, and GroqCloud strictly require 18+.
// OpenAI Terms of Use and Mistral Terms of Service allow ages 13-17 with parent/guardian permission.
export const GUARDIAN_MANAGED_MINOR_PROVIDERS: ReadonlySet<ByokProviderId> = new Set([
  'openai',
  'mistral',
]);

export function checkProviderByokAgeEligibility(
  studentId: string,
  providerId: ByokProviderId = 'google_gemini'
): {
  allowed: boolean;
  reason?: string;
  guardianManaged?: boolean;
  needsGuardianAuth?: boolean;
} {
  const cleanId = sanitizeAccountStudentId(studentId);
  if (!cleanId) {
    return {
      allowed: false,
      reason: 'Sign in with a student account before saving or using an API key.',
    };
  }

  const desc = BYOK_PROVIDER_CATALOG[providerId] || BYOK_PROVIDER_CATALOG.google_gemini;
  const compliance = getStudentComplianceState(cleanId);

  if (compliance.ageGroup === 'unverified') {
    return {
      allowed: false,
      reason: `Confirm your age bracket (18+ or Ages 13–17 with parent/guardian for OpenAI or Mistral) in Account Settings or Privacy Settings before connecting a ${desc.shortName} API key.`,
    };
  }

  if (isMinorUnder13Compliance(compliance)) {
    return {
      allowed: false,
      reason: `${desc.name} BYOK API keys are disabled for students under age 13. Built-in quizzes, syllabi, roadmaps, and study tools remain available under your PathFinder account access rules without an AI API key.`,
    };
  }

  if (
    compliance.ageGroup === 'under_18' ||
    isMinor13To17Compliance(compliance)
  ) {
    if (!GUARDIAN_MANAGED_MINOR_PROVIDERS.has(providerId)) {
      return {
        allowed: false,
        reason: `${desc.name} strictly requires users to be 18 years or older (${desc.officialTermsSummary}). Parent/guardian authorization cannot bypass 18+ provider terms. Students aged 13–17 can use OpenAI or Mistral AI with confirmed parent/guardian authorization, or use built-in non-AI tools anytime.`,
      };
    }

    if (!compliance.parentalConsentConfirmed || !compliance.guardianByokAuthorized) {
      return {
        allowed: false,
        needsGuardianAuth: true,
        reason: `Students aged 13–17 can connect ${desc.shortName} using a parent/guardian-managed API account. Have a parent or guardian review provider terms and confirm authorization in Account Settings -> API Configuration or Privacy Settings.`,
      };
    }

    return {
      allowed: true,
      guardianManaged: true,
    };
  }

  if (compliance.ageGroup !== 'adult_18_plus') {
    return {
      allowed: false,
      reason: `Verify 18+ eligibility (or 13–17 parent/guardian authorization for OpenAI/Mistral) in Privacy Settings before connecting a ${desc.shortName} API key.`,
    };
  }

  return { allowed: true, guardianManaged: false };
}

export function checkGeminiByokAgeEligibility(studentId: string): {
  allowed: boolean;
  reason?: string;
} {
  return checkProviderByokAgeEligibility(studentId, 'google_gemini');
}

export function validateGeminiApiKeyFormat(raw: unknown): {
  valid: boolean;
  cleanKey: string;
  error?: string;
  normalizedNotice?: string;
} {
  const result = normalizeAndValidateGeminiApiKey(raw);
  return {
    valid: result.valid,
    cleanKey: result.cleanKey,
    error: result.error,
    normalizedNotice: result.normalizedNotice,
  };
}

export function validateProviderApiKeyFormat(
  providerId: ByokProviderId,
  raw: unknown
): {
  valid: boolean;
  cleanKey: string;
  error?: string;
  normalizedNotice?: string;
} {
  const result = normalizeAndValidateProviderApiKey(providerId, raw);
  return {
    valid: result.valid,
    cleanKey: result.cleanKey,
    error: result.error,
    normalizedNotice: result.normalizedNotice,
  };
}

export interface KeyConnectionCheckResult {
  ok: boolean;
  statusCode: number;
  message: string;
  supportedModelsChecked: string[];
  isInvalidKey?: boolean;
  isQuotaExceeded?: boolean;
}

export async function testGeminiKeyConnection(candidateKey: string): Promise<KeyConnectionCheckResult> {
  const client = new GoogleGenAI({
    apiKey: candidateKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  const probeModels = ['gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-3.1-flash-lite'];
  const workingModels: string[] = [];
  let lastErr: any = null;

  for (const model of probeModels) {
    try {
      const genPromise = client.models.generateContent({
        model,
        contents: 'Ping',
        config: { maxOutputTokens: 5 },
      });
      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error(`Gemini API verification timed out on ${model} after 9s.`)), 9000)
      );

      await Promise.race([genPromise, timeoutPromise]);
      workingModels.push(model);
      break;
    } catch (err: any) {
      lastErr = err;
      const rawStatus = Number(err?.status) || 0;
      const actualApiMsg = extractUpstreamApiErrorMessage(
        err,
        'Google Gemini rejected this API key.',
        candidateKey
      );
      const isInvalidKey =
        rawStatus === 400 ||
        rawStatus === 401 ||
        rawStatus === 403 ||
        /API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(actualApiMsg);
      const isQuotaExceeded =
        rawStatus === 429 || /RESOURCE_EXHAUSTED|Quota exceeded|429/i.test(actualApiMsg);

      if (isInvalidKey) {
        return {
          ok: false,
          statusCode: rawStatus || 400,
          message: `Google Gemini API response (HTTP ${rawStatus || 400}): ${actualApiMsg}`,
          supportedModelsChecked: [],
          isInvalidKey: true,
        };
      }
      if (isQuotaExceeded) {
        return {
          ok: false,
          statusCode: 429,
          message: `Google Gemini API response (HTTP 429): ${actualApiMsg}`,
          supportedModelsChecked: [],
          isQuotaExceeded: true,
        };
      }
    }
  }

  if (workingModels.length > 0) {
    return {
      ok: true,
      statusCode: 200,
      message: `Connection verified with Google Gemini using your own API key (${workingModels[0]}).`,
      supportedModelsChecked: workingModels,
    };
  }

  try {
    const listPromise = client.models.list({ config: { pageSize: 8 } });
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Gemini model listing timed out after 8s.')), 8000)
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
      message: 'Connection verified with Google Gemini using your own API key.',
      supportedModelsChecked: collectedModels.length > 0 ? collectedModels : ['gemini-4-hydrogen'],
    };
  } catch (fallbackErr: any) {
    const errToReport = lastErr || fallbackErr;
    const rawStatus = Number(errToReport?.status) || 0;
    const actualApiMsg = extractUpstreamApiErrorMessage(
      errToReport,
      'Network or service timeout.',
      candidateKey
    );
    const isInvalidKey =
      rawStatus === 400 ||
      rawStatus === 401 ||
      rawStatus === 403 ||
      /API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(actualApiMsg);
    const isQuotaExceeded =
      rawStatus === 429 || /RESOURCE_EXHAUSTED|Quota exceeded|429/i.test(actualApiMsg);

    return {
      ok: false,
      statusCode: isInvalidKey ? rawStatus || 400 : isQuotaExceeded ? 429 : 502,
      message: isInvalidKey || isQuotaExceeded
        ? `Google Gemini API response (HTTP ${rawStatus || (isQuotaExceeded ? 429 : 400)}): ${actualApiMsg}`
        : `Google Gemini API check failed${rawStatus ? ` (HTTP ${rawStatus})` : ''}: ${actualApiMsg}`,
      supportedModelsChecked: [],
      isInvalidKey,
      isQuotaExceeded,
    };
  }
}

export async function testProviderKeyLive(
  providerId: ByokProviderId,
  candidateKey: string
): Promise<KeyConnectionCheckResult> {
  if (providerId === 'google_gemini') {
    return testGeminiKeyConnection(candidateKey);
  }

  const desc = BYOK_PROVIDER_CATALOG[providerId];
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    if (providerId === 'xai_grok' || providerId === 'openai' || providerId === 'groq' || providerId === 'mistral') {
      const modelsEndpoint =
        providerId === 'xai_grok'
          ? 'https://api.x.ai/v1/models'
          : providerId === 'openai'
          ? 'https://api.openai.com/v1/models'
          : providerId === 'groq'
          ? 'https://api.groq.com/openai/v1/models'
          : 'https://api.mistral.ai/v1/models';

      const res = await fetch(modelsEndpoint, {
        method: 'GET',
        signal: controller.signal,
        headers: {
          Authorization: `Bearer ${candidateKey}`,
        },
      });

      const data: any = await res.json().catch(() => ({}));
      if (res.ok) {
        const listedModels = Array.isArray(data?.data)
          ? data.data
              .map((m: any) => (typeof m?.id === 'string' ? m.id : ''))
              .filter(Boolean)
              .slice(0, 8)
          : [];
        return {
          ok: true,
          statusCode: 200,
          message: `Connection verified with ${desc.shortName} using your own API key.`,
          supportedModelsChecked: listedModels,
        };
      }

      const actualApiMsg = extractUpstreamApiErrorMessage(
        data?.error?.message || data?.message || data?.error || res.statusText,
        `${desc.shortName} rejected the request (${res.status}).`,
        candidateKey
      );
      const isInvalidKey = res.status === 401 || res.status === 403 || res.status === 400;
      const isQuotaExceeded =
        res.status === 429 || /insufficient_quota|quota|rate limit|billing/i.test(actualApiMsg);

      return {
        ok: false,
        statusCode: isInvalidKey ? res.status : isQuotaExceeded ? 429 : res.status || 502,
        message: `${desc.shortName} API response (HTTP ${res.status}): ${actualApiMsg}`,
        supportedModelsChecked: [],
        isInvalidKey,
        isQuotaExceeded,
      };
    }

    // Anthropic: First validate key & list active Claude models via GET /v1/models (avoids burning completion credits & avoids retired model IDs)
    const modelsRes = await fetch('https://api.anthropic.com/v1/models', {
      method: 'GET',
      signal: controller.signal,
      headers: {
        'x-api-key': candidateKey,
        'anthropic-version': '2023-06-01',
      },
    });
    const modelsData: any = await modelsRes.json().catch(() => ({}));
    if (modelsRes.ok) {
      const listedModels = Array.isArray(modelsData?.data)
        ? modelsData.data
            .map((m: any) => (typeof m?.id === 'string' ? m.id : ''))
            .filter(Boolean)
            .slice(0, 8)
        : [];
      return {
        ok: true,
        statusCode: 200,
        message: 'Connection verified with Anthropic Claude using your own API key.',
        supportedModelsChecked:
          listedModels.length > 0 ? listedModels : ['claude-haiku-5-5', 'claude-sonnet-5-5'],
      };
    }

    const modelsErr = extractUpstreamApiErrorMessage(
      modelsData?.error?.message || modelsData?.message || modelsRes.statusText,
      `Anthropic rejected the request (${modelsRes.status}).`,
      candidateKey
    );
    const modelsAuthInvalid =
      modelsRes.status === 401 ||
      modelsRes.status === 403 ||
      /invalid x-api-key|authentication_error/i.test(modelsErr);
    const modelsQuotaExceeded =
      modelsRes.status === 429 || /credit balance|rate_limit|quota|billing/i.test(modelsErr);

    if (modelsAuthInvalid || modelsQuotaExceeded) {
      return {
        ok: false,
        statusCode: modelsAuthInvalid ? modelsRes.status : 429,
        message: `Anthropic API response (HTTP ${modelsRes.status}): ${modelsErr}`,
        supportedModelsChecked: [],
        isInvalidKey: modelsAuthInvalid,
        isQuotaExceeded: modelsQuotaExceeded,
      };
    }

    // Fallback check against /v1/messages with current supported Anthropic models if /v1/models was unavailable
    const anthProbeModels = ['claude-haiku-5-5', 'claude-haiku-4-5-20251001'];
    let anthResStatus = modelsRes.status || 502;
    let actualAnthErr = modelsErr;
    for (const anthModel of anthProbeModels) {
      const anthRes = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': candidateKey,
          'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
          model: anthModel,
          max_tokens: 5,
          messages: [{ role: 'user', content: 'Ping' }],
        }),
      });
      const anthData: any = await anthRes.json().catch(() => ({}));
      if (anthRes.ok) {
        return {
          ok: true,
          statusCode: 200,
          message: `Connection verified with Anthropic Claude using your own API key (${anthModel}).`,
          supportedModelsChecked: [anthModel],
        };
      }
      anthResStatus = anthRes.status;
      actualAnthErr = extractUpstreamApiErrorMessage(
        anthData?.error?.message || anthData?.message || anthRes.statusText,
        `Anthropic rejected the request (${anthRes.status}).`,
        candidateKey
      );
      if (anthRes.status === 401 || anthRes.status === 403 || anthRes.status === 429) {
        break;
      }
    }

    const isInvalidKey =
      anthResStatus === 401 ||
      anthResStatus === 403 ||
      /invalid x-api-key|authentication_error/i.test(actualAnthErr);
    const isQuotaExceeded =
      anthResStatus === 429 || /credit balance|rate_limit|quota|billing/i.test(actualAnthErr);

    return {
      ok: false,
      statusCode: isInvalidKey ? anthResStatus : isQuotaExceeded ? 429 : anthResStatus || 502,
      message: `Anthropic API response (HTTP ${anthResStatus}): ${actualAnthErr}`,
      supportedModelsChecked: [],
      isInvalidKey,
      isQuotaExceeded,
    };
  } catch (err: any) {
    const clean = sanitizeSecretString(err?.message || 'Network timeout.', candidateKey);
    return {
      ok: false,
      statusCode: 502,
      message: `Connection check could not complete for ${desc.shortName}: ${clean}`,
      supportedModelsChecked: [],
    };
  } finally {
    clearTimeout(timeout);
  }
}

function buildSlotStatus(
  studentId: string,
  providerId: ByokProviderId,
  record?: EncryptedByokVaultRecord
): ProviderByokSlotStatus {
  const desc = BYOK_PROVIDER_CATALOG[providerId];
  const ageEligibility = studentId
    ? checkProviderByokAgeEligibility(studentId, providerId)
    : { allowed: false };

  if (!record) {
    return {
      provider: providerId,
      providerLabel: desc.name,
      connected: false,
      hasStoredKey: false,
      status: 'not_configured',
      maskedKey: null,
      configuredAt: null,
      updatedAt: null,
      lastTestedAt: null,
      lastTestOk: null,
      lastTestMessage: ageEligibility.allowed ? null : ageEligibility.reason || null,
      supportedModelsChecked: [],
      usage: createDefaultUsage(),
      recentErrors: [],
      quotaNote: `${desc.freeTierAndBillingNote} All usage counts below are billed solely by your ${desc.shortName} account.`,
    };
  }

  const effectiveStatus: ByokConnectionStatus = !ageEligibility.allowed
    ? 'disconnected'
    : record.status;
  const isVerifiedConnected = effectiveStatus === 'connected' && record.lastTestOk === true;

  return {
    provider: providerId,
    providerLabel: desc.name,
    connected: isVerifiedConnected,
    hasStoredKey: true,
    status: effectiveStatus === 'connected' && !isVerifiedConnected ? 'untested' : effectiveStatus,
    maskedKey: formatMaskedKey(record.keyPrefix, record.keyLast4),
    configuredAt: record.configuredAt,
    updatedAt: record.updatedAt,
    lastTestedAt: record.lastTestedAt,
    lastTestOk: record.lastTestOk,
    lastTestMessage: !ageEligibility.allowed
      ? ageEligibility.reason || 'Disabled under provider age terms.'
      : record.lastTestMessage,
    supportedModelsChecked: record.supportedModelsChecked || [],
    usage: record.usage || createDefaultUsage(),
    recentErrors: (record.recentErrors || []).slice(0, 8),
    quotaNote: `${desc.freeTierAndBillingNote} Usage, rate limits, and any provider billing are governed strictly by your own ${desc.shortName} account.`,
  };
}

export function getStudentByokStatus(
  studentId: string,
  requestedProvider?: ByokProviderId
): PublicByokStatusPayload {
  const cleanId = sanitizeAccountStudentId(studentId);
  const buckets = cleanId ? readAllVaultBuckets() : {};
  const bucket = cleanId ? buckets[cleanId] : undefined;

  const trueActiveProvider: ByokProviderId =
    bucket?.activeProvider && isValidByokProviderId(bucket.activeProvider)
      ? bucket.activeProvider
      : 'google_gemini';

  const focusProvider: ByokProviderId =
    requestedProvider && isValidByokProviderId(requestedProvider)
      ? requestedProvider
      : trueActiveProvider;

  const providers = {} as Record<ByokProviderId, ProviderByokSlotStatus>;
  let totalConnectedProviders = 0;

  for (const pid of BYOK_PROVIDER_ORDER) {
    const slot = buildSlotStatus(cleanId, pid, bucket?.records[pid]);
    providers[pid] = slot;
    if (slot.connected) totalConnectedProviders += 1;
  }

  const focusSlot = providers[focusProvider] || providers.google_gemini;

  return {
    ...focusSlot,
    activeProvider: trueActiveProvider,
    providers,
    totalConnectedProviders,
    pathfinderCostNote:
      'Third-party AI API usage costs and quotas belong strictly to the connected student (18+) or parent/guardian (ages 13–17 for OpenAI/Mistral) provider account and are separate from PathFinder AI subscription fees. All students follow standard PathFinder AI subscription and access rules; no developer fallback API key is ever used.',
  };
}

export async function saveStudentByokKey(params: {
  studentId: string;
  provider?: unknown;
  rawApiKey: unknown;
  verifyConnection?: boolean;
  setAsActive?: boolean;
}): Promise<
  | { ok: true; status: PublicByokStatusPayload; testWarning?: string }
  | { ok: false; statusCode: number; error: string }
> {
  const cleanId = sanitizeAccountStudentId(params.studentId);
  if (!cleanId) {
    return { ok: false, statusCode: 400, error: 'Valid student account session is required.' };
  }

  const providerId: ByokProviderId = isValidByokProviderId(params.provider)
    ? params.provider
    : 'google_gemini';

  const ageEligibility = checkProviderByokAgeEligibility(cleanId, providerId);
  if (!ageEligibility.allowed) {
    return {
      ok: false,
      statusCode: 403,
      error:
        ageEligibility.reason ||
        'Personal AI API keys are disabled for under-18 or age-unverified student accounts.',
    };
  }

  const formatCheck = validateProviderApiKeyFormat(providerId, params.rawApiKey);
  if (!formatCheck.valid) {
    return { ok: false, statusCode: 400, error: formatCheck.error || 'Invalid API key format.' };
  }

  const plainKey = formatCheck.cleanKey;
  let lastTestedAt: string | null = null;
  let lastTestOk: boolean | null = null;
  let lastTestMessage = 'Key encrypted and saved. Run Verify & Test Connection before marking active.';
  let supportedModelsChecked: string[] = [];
  let savedStatus: Exclude<ByokConnectionStatus, 'not_configured'> = 'untested';
  let testWarning: string | undefined;

  if (params.verifyConnection !== false) {
    const check = await testProviderKeyLive(providerId, plainKey);
    lastTestedAt = new Date().toISOString();
    lastTestOk = check.ok;
    lastTestMessage = check.message;
    supportedModelsChecked = check.supportedModelsChecked;

    if (!check.ok) {
      const normalizedStatus =
        check.statusCode === 401 || check.statusCode === 403 ? 400 : check.statusCode || 400;
      return {
        ok: false,
        statusCode: normalizedStatus,
        error: check.message,
      };
    }
    savedStatus = 'connected';
  }

  const encryptedPayload = encryptStudentApiKey(cleanId, providerId, plainKey);
  const buckets = readAllVaultBuckets();
  const existingBucket: StudentVaultBucket = buckets[cleanId] || {
    studentId: cleanId,
    activeProvider: providerId,
    records: {},
  };
  const existingRecord = existingBucket.records[providerId];
  const now = new Date().toISOString();

  const safeKeyPrefix = plainKey.length >= 16 ? plainKey.slice(0, 4) : '••••';
  const safeKeyLast4 =
    plainKey.length >= 12
      ? plainKey.slice(-4)
      : plainKey.length >= 8
      ? plainKey.slice(-2)
      : '****';

  existingBucket.records[providerId] = {
    studentId: cleanId,
    provider: providerId,
    status: savedStatus,
    encryptedKey: encryptedPayload.encryptedKey,
    iv: encryptedPayload.iv,
    authTag: encryptedPayload.authTag,
    aadScope: encryptedPayload.aadScope,
    keyLast4: safeKeyLast4,
    keyPrefix: safeKeyPrefix,
    configuredAt: existingRecord?.configuredAt || now,
    updatedAt: now,
    lastTestedAt,
    lastTestOk,
    lastTestMessage,
    supportedModelsChecked,
    usage: existingRecord?.usage || createDefaultUsage(),
    recentErrors: existingRecord?.recentErrors || [],
  };

  if (params.setAsActive !== false || !existingBucket.records[existingBucket.activeProvider]) {
    existingBucket.activeProvider = providerId;
  }

  buckets[cleanId] = existingBucket;
  writeAllVaultBuckets(buckets);

  return {
    ok: true,
    status: getStudentByokStatus(cleanId, providerId),
    testWarning,
  };
}

export async function testStoredStudentByokKey(
  studentId: string,
  requestedProvider?: unknown
): Promise<{
  ok: boolean;
  statusCode: number;
  message: string;
  byokStatus: PublicByokStatusPayload;
}> {
  const cleanId = sanitizeAccountStudentId(studentId);
  const buckets = cleanId ? readAllVaultBuckets() : {};
  const bucket = cleanId ? buckets[cleanId] : undefined;
  const providerId: ByokProviderId = isValidByokProviderId(requestedProvider)
    ? requestedProvider
    : bucket?.activeProvider && isValidByokProviderId(bucket.activeProvider)
    ? bucket.activeProvider
    : 'google_gemini';

  const ageEligibility = checkProviderByokAgeEligibility(cleanId, providerId);
  if (!ageEligibility.allowed) {
    return {
      ok: false,
      statusCode: 403,
      message:
        ageEligibility.reason ||
        'Personal AI API keys are disabled for under-18 or unverified accounts.',
      byokStatus: getStudentByokStatus(cleanId, providerId),
    };
  }

  const existing = bucket?.records[providerId];
  const desc = BYOK_PROVIDER_CATALOG[providerId];

  if (!existing || !bucket) {
    return {
      ok: false,
      statusCode: 404,
      message: `No ${desc.shortName} API key is saved for your account yet. Add your key first.`,
      byokStatus: getStudentByokStatus(cleanId, providerId),
    };
  }

  let plainKey = '';
  try {
    plainKey = decryptStudentApiKey(cleanId, existing);
  } catch {
    existing.status = 'invalid';
    existing.lastTestedAt = new Date().toISOString();
    existing.lastTestOk = false;
    existing.lastTestMessage = `Stored encrypted ${desc.shortName} key could not be decrypted with the current server encryption key. Please re-enter and save your key.`;
    writeAllVaultBuckets(buckets);
    return {
      ok: false,
      statusCode: 400,
      message: existing.lastTestMessage,
      byokStatus: getStudentByokStatus(cleanId, providerId),
    };
  }

  const check = await testProviderKeyLive(providerId, plainKey);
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

  writeAllVaultBuckets(buckets);

  const normalizedStatus =
    check.ok
      ? 200
      : check.statusCode === 401 || check.statusCode === 403
      ? 400
      : check.statusCode || 400;

  return {
    ok: check.ok,
    statusCode: normalizedStatus,
    message: check.message,
    byokStatus: getStudentByokStatus(cleanId, providerId),
  };
}

export function setStudentByokConnectionState(
  studentId: string,
  action: 'disconnect' | 'reconnect',
  requestedProvider?: unknown
):
  | { ok: true; byokStatus: PublicByokStatusPayload }
  | { ok: false; statusCode: number; error: string } {
  const cleanId = sanitizeAccountStudentId(studentId);
  const buckets = cleanId ? readAllVaultBuckets() : {};
  const bucket = cleanId ? buckets[cleanId] : undefined;

  if (!bucket) {
    return { ok: false, statusCode: 404, error: 'No stored AI API key found for your account.' };
  }

  if (action === 'disconnect' && requestedProvider === 'all') {
    for (const pid of BYOK_PROVIDER_ORDER) {
      const rec = bucket.records[pid];
      if (rec) {
        rec.status = 'disconnected';
        rec.updatedAt = new Date().toISOString();
        rec.lastTestMessage =
          'API key automatically disconnected for compliance/privacy update.';
      }
    }
    writeAllVaultBuckets(buckets);
    return { ok: true, byokStatus: getStudentByokStatus(cleanId) };
  }

  const providerId: ByokProviderId = isValidByokProviderId(requestedProvider)
    ? requestedProvider
    : bucket.activeProvider;
  const existing = bucket.records[providerId];
  const desc = BYOK_PROVIDER_CATALOG[providerId];

  if (!existing) {
    return {
      ok: false,
      statusCode: 404,
      error: `No stored ${desc.shortName} API key found for your account.`,
    };
  }

  if (action === 'disconnect') {
    existing.status = 'disconnected';
    existing.updatedAt = new Date().toISOString();
    existing.lastTestMessage = `${desc.shortName} key disconnected by student. No AI requests use this key until reconnected.`;
  } else {
    const ageEligibility = checkProviderByokAgeEligibility(cleanId, providerId);
    if (!ageEligibility.allowed) {
      return {
        ok: false,
        statusCode: 403,
        error:
          ageEligibility.reason ||
          `Personal ${desc.shortName} keys cannot be reconnected under this account's age compliance rules.`,
      };
    }
    const wasPreviouslyVerified = existing.lastTestOk === true;
    existing.status = wasPreviouslyVerified ? 'connected' : 'untested';
    existing.updatedAt = new Date().toISOString();
    existing.lastTestMessage = wasPreviouslyVerified
      ? `${desc.shortName} API key reconnected. Click Test Connection anytime to confirm status.`
      : `${desc.shortName} key re-enabled but not verified yet. Click Test Connection to verify it before marking active.`;
    bucket.activeProvider = providerId;
  }

  writeAllVaultBuckets(buckets);
  return { ok: true, byokStatus: getStudentByokStatus(cleanId, providerId) };
}

export function setActiveStudentByokProvider(
  studentId: string,
  requestedProvider: unknown
):
  | { ok: true; byokStatus: PublicByokStatusPayload }
  | { ok: false; statusCode: number; error: string } {
  const cleanId = sanitizeAccountStudentId(studentId);
  if (!cleanId) {
    return { ok: false, statusCode: 401, error: 'Student account sign-in required.' };
  }
  if (!isValidByokProviderId(requestedProvider)) {
    return { ok: false, statusCode: 400, error: 'Unsupported BYOK provider selected.' };
  }
  const ageEligibility = checkProviderByokAgeEligibility(cleanId, requestedProvider);
  if (!ageEligibility.allowed) {
    return {
      ok: false,
      statusCode: 403,
      error: ageEligibility.reason || '18+ age verification required.',
    };
  }

  const buckets = readAllVaultBuckets();
  const bucket: StudentVaultBucket = buckets[cleanId] || {
    studentId: cleanId,
    activeProvider: requestedProvider,
    records: {},
  };
  bucket.activeProvider = requestedProvider;
  buckets[cleanId] = bucket;
  writeAllVaultBuckets(buckets);

  return { ok: true, byokStatus: getStudentByokStatus(cleanId, requestedProvider) };
}

export function deleteStudentByokKey(
  studentId: string,
  requestedProvider?: unknown
): PublicByokStatusPayload {
  const cleanId = sanitizeAccountStudentId(studentId);
  if (!cleanId) return getStudentByokStatus('');

  const buckets = readAllVaultBuckets();
  const bucket = buckets[cleanId];
  if (!bucket) return getStudentByokStatus(cleanId);

  if (requestedProvider === 'all') {
    delete buckets[cleanId];
    writeAllVaultBuckets(buckets);
    return getStudentByokStatus(cleanId);
  }

  const targetProvider: ByokProviderId = isValidByokProviderId(requestedProvider)
    ? requestedProvider
    : bucket.activeProvider;

  if (bucket.records[targetProvider]) {
    delete bucket.records[targetProvider];
  }

  const remainingKeys = BYOK_PROVIDER_ORDER.filter((pid) => Boolean(bucket.records[pid]));
  if (remainingKeys.length === 0) {
    delete buckets[cleanId];
  } else {
    if (!bucket.records[bucket.activeProvider]) {
      const connectedFallback =
        remainingKeys.find((pid) => bucket.records[pid]?.status === 'connected') || remainingKeys[0];
      bucket.activeProvider = connectedFallback;
    }
    buckets[cleanId] = bucket;
  }

  writeAllVaultBuckets(buckets);
  return getStudentByokStatus(cleanId);
}

export function hasAnyByokRecord(studentId: string): boolean {
  const cleanId = sanitizeAccountStudentId(studentId);
  if (!cleanId) return false;
  const buckets = readAllVaultBuckets();
  const bucket = buckets[cleanId];
  if (!bucket) return false;
  return BYOK_PROVIDER_ORDER.some((pid) => Boolean(bucket.records[pid]));
}

export function reconcileByokVaultWithCompliance(studentId: string): void {
  const cleanId = sanitizeAccountStudentId(studentId);
  if (!cleanId) return;
  const buckets = readAllVaultBuckets();
  const bucket = buckets[cleanId];
  if (!bucket) return;

  let modified = false;
  const now = new Date().toISOString();

  for (const pid of BYOK_PROVIDER_ORDER) {
    const rec = bucket.records[pid];
    if (!rec) continue;
    const eligibility = checkProviderByokAgeEligibility(cleanId, pid);
    if (!eligibility.allowed && rec.status !== 'disconnected') {
      rec.status = 'disconnected';
      rec.updatedAt = now;
      rec.lastTestMessage =
        eligibility.reason ||
        'API key automatically disconnected following age or parent/guardian authorization update.';
      modified = true;
    }
  }

  const activeEligibility = checkProviderByokAgeEligibility(cleanId, bucket.activeProvider);
  if (!activeEligibility.allowed) {
    const eligibleConnected = BYOK_PROVIDER_ORDER.find(
      (pid) =>
        checkProviderByokAgeEligibility(cleanId, pid).allowed &&
        bucket.records[pid]?.status === 'connected'
    );
    const firstEligible =
      eligibleConnected ||
      BYOK_PROVIDER_ORDER.find((pid) => checkProviderByokAgeEligibility(cleanId, pid).allowed);
    if (firstEligible && bucket.activeProvider !== firstEligible) {
      bucket.activeProvider = firstEligible;
      modified = true;
    }
  }

  if (modified) {
    buckets[cleanId] = bucket;
    writeAllVaultBuckets(buckets);
  }
}

export function recordStudentByokUsage(params: {
  studentId: string;
  provider?: ByokProviderId;
  feature: string;
  ok: boolean;
  statusCode?: number;
  errorMessage?: string;
  secretKeyUsed?: string;
}): void {
  const cleanId = sanitizeAccountStudentId(params.studentId);
  if (!cleanId) return;

  const buckets = readAllVaultBuckets();
  const bucket = buckets[cleanId];
  if (!bucket) return;

  const providerId: ByokProviderId =
    params.provider && isValidByokProviderId(params.provider)
      ? params.provider
      : bucket.activeProvider;
  const record = bucket.records[providerId];
  if (!record) return;

  const usage = record.usage || createDefaultUsage();
  usage.totalRequests += 1;
  usage.lastRequestAt = new Date().toISOString();
  usage.featureCounts[params.feature] = (usage.featureCounts[params.feature] || 0) + 1;

  if (params.ok) {
    usage.successfulRequests += 1;
    record.status = 'connected';
    record.lastTestOk = true;
    if (!record.lastTestedAt) {
      record.lastTestedAt = usage.lastRequestAt;
    }
  } else {
    usage.failedRequests += 1;
    const cleanedMsg = sanitizeSecretString(
      params.errorMessage || 'API request failed.',
      params.secretKeyUsed
    );
    const code = Number(params.statusCode) || 500;
    const isQuota =
      code === 429 || /RESOURCE_EXHAUSTED|Quota exceeded|insufficient_quota|429/i.test(cleanedMsg);
    const isAuthErr =
      code === 401 ||
      code === 403 ||
      /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|invalid x-api-key|authentication_error/i.test(
        cleanedMsg
      );

    if (isQuota) usage.quotaExceededCount += 1;
    if (isAuthErr) {
      usage.authErrorCount += 1;
      record.status = 'invalid';
    }

    record.recentErrors = [
      {
        timestamp: usage.lastRequestAt,
        feature: params.feature,
        statusCode: code,
        message: cleanedMsg,
      },
      ...(record.recentErrors || []),
    ].slice(0, 10);
  }

  record.usage = usage;
  buckets[cleanId] = bucket;
  writeAllVaultBuckets(buckets);
}

export function resolveStudentActiveByokCredential(
  studentId: string,
  feature: string,
  preferredProvider?: ByokProviderId
): {
  provider: ByokProviderId;
  providerLabel: string;
  apiKey: string;
  recordSuccess: () => void;
  recordFailure: (errMessage: string, statusCode?: number) => void;
} {
  const cleanId = sanitizeAccountStudentId(studentId);
  if (!cleanId) {
    throw new ByokAccessError(
      401,
      'Please sign in to your PathFinder student account to use your personal AI API key.',
      { isApiKeyMissing: true }
    );
  }

  const buckets = readAllVaultBuckets();
  const bucket = buckets[cleanId];
  const targetProvider: ByokProviderId =
    preferredProvider && isValidByokProviderId(preferredProvider)
      ? preferredProvider
      : bucket?.activeProvider && isValidByokProviderId(bucket.activeProvider)
      ? bucket.activeProvider
      : 'google_gemini';

  const desc = BYOK_PROVIDER_CATALOG[targetProvider];
  const ageEligibility = checkProviderByokAgeEligibility(cleanId, targetProvider);
  if (!ageEligibility.allowed) {
    throw new ByokAccessError(
      403,
      ageEligibility.reason ||
        `Personal ${desc.shortName} API keys are disabled for under-18 students. Built-in quizzes, study planner, notes, syllabi, and career roadmaps remain available under your PathFinder account access rules.`,
      { isApiKeyMissing: true }
    );
  }

  const record = bucket?.records[targetProvider];

  if (!record) {
    const setupMsg = ageEligibility.guardianManaged
      ? `No parent/guardian-managed ${desc.shortName} API key is connected yet. Have a parent or guardian add the ${desc.shortName} API key in Account Settings -> API Configuration (or switch to another authorized provider). Provider API usage is separate from PathFinder AI subscription fees, and no developer keys are used.`
      : `No ${desc.shortName} API key is connected yet. Open Account Settings -> API Configuration to add your ${desc.shortName} API key or switch to another connected provider. Provider API usage is separate from PathFinder AI subscription fees, and no developer keys are used.`;
    throw new ByokAccessError(403, setupMsg, { isApiKeyMissing: true });
  }

  if (record.status === 'disconnected') {
    throw new ByokAccessError(
      403,
      ageEligibility.guardianManaged
        ? `Your parent/guardian-managed ${desc.shortName} API key is currently disconnected. Have a parent or guardian reconnect it in Account Settings -> API Configuration.`
        : `Your ${desc.shortName} API key is currently disconnected. Open Account Settings -> API Configuration and click Reconnect Key (or switch to another connected provider).`,
      { isApiKeyMissing: true }
    );
  }

  if (record.status === 'invalid') {
    throw new ByokAccessError(
      403,
      `Your saved ${desc.shortName} API key was marked invalid. Please update or verify your key in Account Settings -> API Configuration.`,
      { isApiKeyInvalid: true }
    );
  }

  let apiKey = '';
  try {
    apiKey = decryptStudentApiKey(cleanId, record);
  } catch {
    throw new ByokAccessError(
      403,
      `Your stored ${desc.shortName} API key could not be decrypted. Please re-enter and save your key in Account Settings -> API Configuration.`,
      { isApiKeyInvalid: true }
    );
  }

  return {
    provider: targetProvider,
    providerLabel: desc.name,
    apiKey,
    recordSuccess: () =>
      recordStudentByokUsage({
        studentId: cleanId,
        provider: targetProvider,
        feature,
        ok: true,
        statusCode: 200,
      }),
    recordFailure: (errMessage: string, statusCode?: number) =>
      recordStudentByokUsage({
        studentId: cleanId,
        provider: targetProvider,
        feature,
        ok: false,
        statusCode,
        errorMessage: errMessage,
        secretKeyUsed: apiKey,
      }),
  };
}

export function resolveStudentGeminiClient(
  studentId: string,
  feature: string,
  options?: { apiVersion?: string }
): {
  ai: GoogleGenAI;
  apiKey: string;
  recordSuccess: () => void;
  recordFailure: (errMessage: string, statusCode?: number) => void;
} {
  const cred = resolveStudentActiveByokCredential(studentId, feature, 'google_gemini');
  const ai = new GoogleGenAI({
    apiKey: cred.apiKey,
    ...(options?.apiVersion ? { apiVersion: options.apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  return {
    ai,
    apiKey: cred.apiKey,
    recordSuccess: cred.recordSuccess,
    recordFailure: cred.recordFailure,
  };
}

export function getAggregatedByokSummaryForAdmin() {
  const buckets = readAllVaultBuckets();
  let totalConfiguredAccounts = 0;
  let connectedAccounts = 0;
  let disconnectedAccounts = 0;
  let invalidAccounts = 0;
  let totalCalls = 0;
  let successfulCalls = 0;
  let failedCalls = 0;
  let quotaHits = 0;
  let authErrors = 0;
  const byProviderCounts: Record<ByokProviderId, number> = {
    google_gemini: 0,
    xai_grok: 0,
    openai: 0,
    anthropic: 0,
    mistral: 0,
    groq: 0,
  };

  for (const bucket of Object.values(buckets)) {
    let hasAnySlot = false;
    let hasConnected = false;
    let hasInvalid = false;

    for (const pid of BYOK_PROVIDER_ORDER) {
      const rec = bucket.records[pid];
      if (!rec) continue;
      hasAnySlot = true;
      byProviderCounts[pid] += 1;
      if (rec.status === 'connected' && rec.lastTestOk === true) hasConnected = true;
      else if (rec.status === 'invalid') hasInvalid = true;

      const u = rec.usage || createDefaultUsage();
      totalCalls += Number(u.totalRequests) || 0;
      successfulCalls += Number(u.successfulRequests) || 0;
      failedCalls += Number(u.failedRequests) || 0;
      quotaHits += Number(u.quotaExceededCount) || 0;
      authErrors += Number(u.authErrorCount) || 0;
    }

    if (hasAnySlot) {
      totalConfiguredAccounts += 1;
      if (hasConnected) connectedAccounts += 1;
      else if (hasInvalid) invalidAccounts += 1;
      else disconnectedAccounts += 1;
    }
  }

  return {
    totalConfiguredAccounts,
    connectedAccounts,
    disconnectedAccounts,
    invalidAccounts,
    totalCalls,
    successfulCalls,
    failedCalls,
    quotaHits,
    authErrors,
    byProviderCounts,
  };
}
