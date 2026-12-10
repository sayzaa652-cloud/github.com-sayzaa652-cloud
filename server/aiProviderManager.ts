import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import {
  ByokAccessError,
  getAggregatedByokSummaryForAdmin,
  getStudentByokStatus,
  resolveStudentActiveByokCredential,
  sanitizeSecretString,
} from './byokVault.ts';
import {
  getStudentComplianceState,
  isMinor13To17Compliance,
  isMinorUnder13Compliance,
  type StudentComplianceState,
} from './studentAuth.ts';
import {
  BYOK_PROVIDER_CATALOG,
  type ByokProviderId,
} from '../src/utils/geminiKeyValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.resolve(__dirname, '..', '.data');
const HEALTH_STORE_FILE = path.join(DATA_DIR, 'provider_health.json');

export type AiProviderId = ByokProviderId | 'local_academic_engine';

export type ProviderConnectionStatus =
  | 'connected'
  | 'quota_limited'
  | 'auth_error'
  | 'not_configured'
  | 'always_active';

export interface ProviderDefinition {
  id: AiProviderId;
  name: string;
  category: 'student_byok' | 'local_fallback';
  envKeyName: null;
  minAgeAllowed: number;
  under18PermittedWithConsent: boolean;
  under18PolicySummary: string;
  officialComplianceNote: string;
  defaultModel: string;
  models: string[];
  supportsChat: boolean;
  supportsStructuredJson: boolean;
}

export const AI_PROVIDER_REGISTRY: ProviderDefinition[] = [
  {
    id: 'google_gemini',
    name: BYOK_PROVIDER_CATALOG.google_gemini.name,
    category: 'student_byok',
    envKeyName: null,
    minAgeAllowed: 18,
    under18PermittedWithConsent: false,
    under18PolicySummary: BYOK_PROVIDER_CATALOG.google_gemini.officialTermsSummary,
    officialComplianceNote:
      '18+ verified accounts only under Google Gemini API Additional Terms (strictly prohibits under-18 API access; guardian consent cannot bypass this). Keys are encrypted via AES-256-GCM; API usage costs are separate from PathFinder AI subscription fees.',
    defaultModel: 'gemini-4-hydrogen',
    models: ['gemini-4-hydrogen', 'gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-4-live'],
    supportsChat: true,
    supportsStructuredJson: true,
  },
  {
    id: 'xai_grok',
    name: BYOK_PROVIDER_CATALOG.xai_grok.name,
    category: 'student_byok',
    envKeyName: null,
    minAgeAllowed: 18,
    under18PermittedWithConsent: false,
    under18PolicySummary: BYOK_PROVIDER_CATALOG.xai_grok.officialTermsSummary,
    officialComplianceNote:
      '18+ verified accounts only under xAI Enterprise/API Console Terms (guardian consent does not apply to developer console or API agreements). API usage costs belong strictly to your xAI Console account.',
    defaultModel: 'grok-4.7',
    models: ['grok-4.7', 'grok-4.6', 'grok-4.5'],
    supportsChat: true,
    supportsStructuredJson: true,
  },
  {
    id: 'openai',
    name: BYOK_PROVIDER_CATALOG.openai.name,
    category: 'student_byok',
    envKeyName: null,
    minAgeAllowed: 13,
    under18PermittedWithConsent: true,
    under18PolicySummary: BYOK_PROVIDER_CATALOG.openai.officialTermsSummary,
    officialComplianceNote:
      'Eligible for 18+ verified accounts AND ages 13–17 with confirmed parent/legal guardian permission and a guardian-managed OpenAI API billing account under OpenAI Terms. Minor PII minimization is enforced automatically.',
    defaultModel: 'gpt-5.4-mini',
    models: ['gpt-5.4-mini', 'gpt-5-mini', 'gpt-4.1-mini'],
    supportsChat: true,
    supportsStructuredJson: true,
  },
  {
    id: 'anthropic',
    name: BYOK_PROVIDER_CATALOG.anthropic.name,
    category: 'student_byok',
    envKeyName: null,
    minAgeAllowed: 18,
    under18PermittedWithConsent: false,
    under18PolicySummary: BYOK_PROVIDER_CATALOG.anthropic.officialTermsSummary,
    officialComplianceNote:
      '18+ verified student accounts only per Anthropic Consumer & Commercial API Console Terms. Usage and billing belong strictly to your Anthropic Console account and remain separate from PathFinder AI subscription fees.',
    defaultModel: 'claude-haiku-5-5',
    models: ['claude-haiku-5-5', 'claude-sonnet-5-5', 'claude-haiku-4-5-20251001'],
    supportsChat: true,
    supportsStructuredJson: true,
  },
  {
    id: 'mistral',
    name: BYOK_PROVIDER_CATALOG.mistral.name,
    category: 'student_byok',
    envKeyName: null,
    minAgeAllowed: 13,
    under18PermittedWithConsent: true,
    under18PolicySummary: BYOK_PROVIDER_CATALOG.mistral.officialTermsSummary,
    officialComplianceNote:
      'Eligible for 18+ verified accounts AND ages 13–17 with confirmed parent/legal guardian permission and a guardian-authorized La Plateforme account under Mistral Terms. Minor PII minimization is enforced automatically.',
    defaultModel: 'mistral-small-latest',
    models: ['mistral-small-latest', 'mistral-medium-latest', 'mistral-large-latest'],
    supportsChat: true,
    supportsStructuredJson: true,
  },
  {
    id: 'groq',
    name: BYOK_PROVIDER_CATALOG.groq.name,
    category: 'student_byok',
    envKeyName: null,
    minAgeAllowed: 18,
    under18PermittedWithConsent: false,
    under18PolicySummary: BYOK_PROVIDER_CATALOG.groq.officialTermsSummary,
    officialComplianceNote:
      'Strictly 18+ verified adult accounts only per GroqCloud Services Agreement. Usage belongs strictly to your GroqCloud account and remains separate from PathFinder AI subscription fees.',
    defaultModel: 'llama-3.3-70b-versatile',
    models: ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'],
    supportsChat: true,
    supportsStructuredJson: true,
  },
  {
    id: 'local_academic_engine',
    name: 'Built-in Academic & Curriculum Engine (Non-AI)',
    category: 'local_fallback',
    envKeyName: null,
    minAgeAllowed: 5,
    under18PermittedWithConsent: true,
    under18PolicySummary:
      'Zero external AI data transfer. Available under your PathFinder account access rules for all student age groups (under 18 School/Inter and 18+ Degree/MBA).',
    officialComplianceNote:
      'Powers Daily & Weekly Quizzes, Study Planner, Smart Notes, Syllabi across 28 Indian states, Career Explorer, Skill Gap Tracker, and Roadmaps under standard PathFinder account access rules without needing an external AI API key.',
    defaultModel: 'Local Curated Engine v1',
    models: ['Local Curated Engine v1'],
    supportsChat: false,
    supportsStructuredJson: false,
  },
];

export interface SanitizedProviderError {
  timestamp: string;
  providerId: AiProviderId;
  operation: string;
  statusCode: number;
  message: string;
}

export interface ProviderFailureAlert {
  id: string;
  providerId: AiProviderId;
  severity: 'warning' | 'critical';
  title: string;
  message: string;
  lastOccurredAt: string;
  count: number;
}

export interface ProviderRuntimeMetrics {
  status: ProviderConnectionStatus;
  totalCalls: number;
  successfulCalls: number;
  failedCalls: number;
  quotaHits: number;
  authErrors: number;
  lastCheckedAt: string | null;
  lastHealthyAt: string | null;
  lastErrorAt: string | null;
  lastSanitizedMessage: string | null;
  availableModels: string[];
}

interface PersistedHealthState {
  providers: Record<string, ProviderRuntimeMetrics>;
  recentErrors: SanitizedProviderError[];
  alerts: ProviderFailureAlert[];
  updatedAt: string;
}

export interface StudentProviderMatrixItem {
  id: AiProviderId;
  name: string;
  category: ProviderDefinition['category'];
  permittedForStudent: boolean;
  configuredOnPlatformOrAccount: boolean;
  activeAndReady: boolean;
  statusLabel: string;
  reason: string;
  under18PolicySummary: string;
  models: string[];
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function createDefaultMetrics(def: ProviderDefinition): ProviderRuntimeMetrics {
  return {
    status: def.id === 'local_academic_engine' ? 'always_active' : 'not_configured',
    totalCalls: 0,
    successfulCalls: 0,
    failedCalls: 0,
    quotaHits: 0,
    authErrors: 0,
    lastCheckedAt: null,
    lastHealthyAt: null,
    lastErrorAt: null,
    lastSanitizedMessage: null,
    availableModels: def.models,
  };
}

function readHealthState(): PersistedHealthState {
  try {
    if (fs.existsSync(HEALTH_STORE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(HEALTH_STORE_FILE, 'utf-8'));
      if (parsed && typeof parsed === 'object') {
        return {
          providers:
            parsed.providers && typeof parsed.providers === 'object' ? parsed.providers : {},
          recentErrors: Array.isArray(parsed.recentErrors) ? parsed.recentErrors : [],
          alerts: Array.isArray(parsed.alerts) ? parsed.alerts : [],
          updatedAt:
            typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
        };
      }
    }
  } catch {
    // ignore corrupt health file and reinitialize cleanly
  }
  return {
    providers: {},
    recentErrors: [],
    alerts: [],
    updatedAt: new Date().toISOString(),
  };
}

function writeHealthState(state: PersistedHealthState): void {
  try {
    ensureDataDir();
    state.updatedAt = new Date().toISOString();
    const tmp = `${HEALTH_STORE_FILE}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(state, null, 2), { encoding: 'utf-8', mode: 0o600 });
    fs.renameSync(tmp, HEALTH_STORE_FILE);
  } catch {
    // ignore non-fatal telemetry write errors
  }
}

export function sanitizeProviderError(raw: unknown, secret?: string | null): string {
  return sanitizeSecretString(raw, secret || undefined);
}

export function recordProviderTelemetry(params: {
  providerId: AiProviderId;
  operation: string;
  ok: boolean;
  statusCode?: number;
  message?: string;
  secretUsed?: string | null;
}): void {
  const def = AI_PROVIDER_REGISTRY.find((p) => p.id === params.providerId);
  if (!def) return;

  const state = readHealthState();
  const prev = state.providers[params.providerId] || createDefaultMetrics(def);
  const now = new Date().toISOString();
  const cleanMsg = sanitizeProviderError(params.message || '', params.secretUsed);
  const code = Number(params.statusCode) || (params.ok ? 200 : 500);

  prev.totalCalls += 1;
  prev.lastCheckedAt = now;

  if (params.ok) {
    prev.successfulCalls += 1;
    prev.lastHealthyAt = now;
    prev.lastSanitizedMessage = cleanMsg || 'Healthy';
    prev.status = def.id === 'local_academic_engine' ? 'always_active' : 'connected';
  } else {
    prev.failedCalls += 1;
    prev.lastErrorAt = now;
    prev.lastSanitizedMessage = cleanMsg || 'Request failed';

    const isQuota = code === 429 || /quota|rate limit|insufficient_quota|RESOURCE_EXHAUSTED|429/i.test(cleanMsg);
    const isAuth =
      code === 401 ||
      code === 403 ||
      /invalid|unauthorized|permission|API_KEY_INVALID|authentication_error/i.test(cleanMsg);

    if (isQuota) {
      prev.quotaHits += 1;
      prev.status = 'quota_limited';
    } else if (isAuth) {
      prev.authErrors += 1;
      prev.status = 'auth_error';
    } else {
      prev.status = 'not_configured';
    }

    const errEntry: SanitizedProviderError = {
      timestamp: now,
      providerId: params.providerId,
      operation: params.operation,
      statusCode: code,
      message: cleanMsg || `HTTP ${code}`,
    };
    state.recentErrors = [errEntry, ...state.recentErrors].slice(0, 30);

    const alertId = `${params.providerId}:${isQuota ? 'quota' : isAuth ? 'auth' : 'error'}`;
    const existingIdx = state.alerts.findIndex((a) => a.id === alertId);
    const newAlert: ProviderFailureAlert = {
      id: alertId,
      providerId: params.providerId,
      severity: isAuth ? 'critical' : 'warning',
      title: isQuota
        ? `${def.name}: Student Quota / Rate Limit`
        : isAuth
        ? `${def.name}: Student Key Rejected`
        : `${def.name}: Temporary Service Error`,
      message: cleanMsg || `HTTP ${code}`,
      lastOccurredAt: now,
      count: existingIdx >= 0 ? state.alerts[existingIdx].count + 1 : 1,
    };
    if (existingIdx >= 0) {
      state.alerts[existingIdx] = newAlert;
    } else {
      state.alerts = [newAlert, ...state.alerts].slice(0, 20);
    }
  }

  state.providers[params.providerId] = prev;
  writeHealthState(state);
}

export function evaluateProviderForCompliance(
  def: ProviderDefinition,
  compliance: StudentComplianceState
): { permitted: boolean; reason: string } {
  if (def.id === 'local_academic_engine') {
    return {
      permitted: true,
      reason:
        'Built-in curriculum & non-AI study tools follow your standard PathFinder AI account access rules for every age group.',
    };
  }

  if (compliance.ageGroup === 'unverified') {
    return {
      permitted: false,
      reason:
        'Age verification pending. Confirm 18+ or Ages 13–17 (with parent/guardian for OpenAI or Mistral) in Privacy & Age Settings before connecting an API key.',
    };
  }

  if (isMinorUnder13Compliance(compliance)) {
    return {
      permitted: false,
      reason: `Disabled for students under age 13. Built-in quizzes, notes, syllabi, and roadmaps remain active under your PathFinder account access rules.`,
    };
  }

  if (
    compliance.ageGroup === 'under_18' ||
    isMinor13To17Compliance(compliance)
  ) {
    if (!def.under18PermittedWithConsent) {
      return {
        permitted: false,
        reason: `18+ only under official provider API terms (${def.under18PolicySummary}). Guardian authorization cannot bypass 18+ provider terms.`,
      };
    }

    if (!compliance.parentalConsentConfirmed || !compliance.guardianByokAuthorized) {
      return {
        permitted: false,
        reason:
          'Ages 13–17 require parent/guardian consent and authorization to use a parent/guardian-managed OpenAI or Mistral API account.',
      };
    }

    return {
      permitted: true,
      reason:
        'Eligible for students aged 13–17 via a parent/guardian-managed API account (provider API usage & quotas are separate from PathFinder AI subscription fees).',
    };
  }

  return {
    permitted: true,
    reason:
      'Eligible for verified 18+ students via BYOK (your own API key & provider quota, separate from PathFinder AI subscription fees).',
  };
}

export function getStudentProviderMatrix(studentId?: string | null): {
  compliance: StudentComplianceState;
  providers: StudentProviderMatrixItem[];
  hasAnyLiveAiReady: boolean;
  activeFallbackName: string;
} {
  const compliance = studentId
    ? getStudentComplianceState(studentId)
    : {
        ageGroup: 'unverified' as const,
        parentalConsentConfirmed: false,
        parentalConsentAt: null,
        guardianByokAuthorized: false,
        guardianByokAuthorizedAt: null,
        privacySettings: { minimizeAiContext: true, allowPersonalization: true },
      };

  const byokStatus = studentId ? getStudentByokStatus(studentId) : null;
  const is13To17 =
    compliance.ageGroup === 'under_18' && !isMinorUnder13Compliance(compliance);

  const providers: StudentProviderMatrixItem[] = AI_PROVIDER_REGISTRY.map((def) => {
    const evalRes = evaluateProviderForCompliance(def, compliance);
    let configured = false;
    let ready = false;
    let statusLabel = 'Not Configured';

    if (def.id === 'local_academic_engine') {
      configured = true;
      ready = true;
      statusLabel = 'Always Active (Non-AI)';
    } else {
      const slot = byokStatus?.providers?.[def.id];
      configured = Boolean(slot?.hasStoredKey);
      ready = Boolean(evalRes.permitted && slot?.connected && slot?.lastTestOk === true);

      if (!evalRes.permitted) {
        if (def.under18PermittedWithConsent && is13To17) {
          statusLabel = 'Guardian Auth Needed';
        } else {
          statusLabel =
            compliance.ageGroup === 'under_18' ? '18+ Only' : 'Age Check Needed';
        }
      } else if (ready) {
        if (is13To17) {
          statusLabel =
            byokStatus?.activeProvider === def.id
              ? 'Active & Verified (Guardian Key)'
              : 'Verified (Guardian Key)';
        } else {
          statusLabel =
            byokStatus?.activeProvider === def.id
              ? 'Active & Verified'
              : 'Verified Ready';
        }
      } else if (slot?.status === 'untested') {
        statusLabel = 'Saved (Not Tested)';
      } else if (slot?.status === 'disconnected') {
        statusLabel = 'Disconnected';
      } else if (slot?.status === 'invalid') {
        statusLabel = 'Invalid Key';
      } else {
        statusLabel = 'Not Connected';
      }
    }

    return {
      id: def.id,
      name: def.name,
      category: def.category,
      permittedForStudent: evalRes.permitted,
      configuredOnPlatformOrAccount: configured,
      activeAndReady: ready,
      statusLabel,
      reason: evalRes.reason,
      under18PolicySummary: def.under18PolicySummary,
      models: def.models,
    };
  });

  const hasAnyLiveAiReady = providers.some(
    (p) => p.id !== 'local_academic_engine' && p.activeAndReady
  );
  const firstLive = providers.find(
    (p) => p.id !== 'local_academic_engine' && p.activeAndReady
  );

  return {
    compliance,
    providers,
    hasAnyLiveAiReady,
    activeFallbackName: firstLive
      ? `${firstLive.name} (Student BYOK)`
      : 'Built-in Academic & Curriculum Engine (Non-AI)',
  };
}

export async function testPlatformProviderConnection(providerId: AiProviderId): Promise<{
  providerId: AiProviderId;
  ok: boolean;
  statusCode: number;
  message: string;
}> {
  const def = AI_PROVIDER_REGISTRY.find((p) => p.id === providerId);
  if (!def) {
    return { providerId, ok: false, statusCode: 404, message: 'Unknown provider ID.' };
  }

  if (providerId === 'local_academic_engine') {
    recordProviderTelemetry({
      providerId,
      operation: 'health_probe',
      ok: true,
      statusCode: 200,
      message: 'Built-in Academic Engine active.',
    });
    return {
      providerId,
      ok: true,
      statusCode: 200,
      message: 'Built-in Academic & Curriculum Engine is active and healthy (Non-AI).',
    };
  }

  return {
    providerId,
    ok: false,
    statusCode: 412,
    message: `${def.name} operates exclusively via isolated Student BYOK (never shared developer keys). Live connection testing runs against each eligible student's own encrypted key inside Account Settings -> API Configuration (${def.under18PolicySummary}).`,
  };
}

export class ByokProviderExecutionError extends Error {
  statusCode: number;
  providerId: ByokProviderId;
  isApiKeyInvalid?: boolean;
  isQuotaExceeded?: boolean;

  constructor(
    statusCode: number,
    providerId: ByokProviderId,
    message: string,
    flags: { isApiKeyInvalid?: boolean; isQuotaExceeded?: boolean } = {}
  ) {
    super(message);
    this.statusCode = statusCode;
    this.providerId = providerId;
    this.isApiKeyInvalid = flags.isApiKeyInvalid;
    this.isQuotaExceeded = flags.isQuotaExceeded;
  }
}

function stripMarkdownJsonFences(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith('```')) {
    return trimmed
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/, '')
      .trim();
  }
  return trimmed;
}

/**
 * Centralized BYOK Provider Adapter:
 * Executes AI completions strictly using the authenticated 18+ student's or
 * 13–17 guardian-authorized (OpenAI/Mistral) encrypted API key for their selected active provider.
 * NEVER uses centralized/developer server environment keys.
 */
export async function executeStudentByokCompletion(params: {
  studentId: string;
  operation: string;
  systemInstruction: string;
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  expectJson?: boolean;
  preferredProvider?: ByokProviderId;
  maxTokens?: number;
  imagePart?: { mimeType: string; data: string };
}): Promise<{ text: string; providerId: ByokProviderId; providerName: string }> {
  const resolved = resolveStudentActiveByokCredential(
    params.studentId,
    params.operation,
    params.preferredProvider
  );
  const providerId = resolved.provider;
  const def =
    AI_PROVIDER_REGISTRY.find((p) => p.id === providerId) || AI_PROVIDER_REGISTRY[0];
  const cred = resolved.apiKey;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);

  const candidateModels = (() => {
    const slotModels = getStudentByokStatus(params.studentId, providerId)?.providers?.[providerId]?.supportedModelsChecked || [];
    const merged = Array.from(
      new Set([...def.models.filter((m) => m !== 'gemini-4-live' && m !== 'gemini-3.8-live'), ...slotModels])
    );
    return merged.length > 0 ? merged : [def.defaultModel];
  })();

  try {
    let text = '';

    if (providerId === 'google_gemini') {
      const ai = new GoogleGenAI({
        apiKey: cred,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const contents = params.messages.map((m, idx) => {
        const isLastUser = idx === params.messages.length - 1 && m.role === 'user';
        const parts: any[] = [];
        if (isLastUser && params.imagePart) {
          parts.push({ inlineData: params.imagePart });
        }
        parts.push({ text: m.content });
        return {
          role: m.role === 'assistant' ? 'model' : 'user',
          parts,
        };
      });
      let lastModelErr: any = null;
      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents,
            config: {
              systemInstruction: params.systemInstruction,
              ...(params.expectJson ? { responseMimeType: 'application/json' } : {}),
            },
          });
          text = String(response?.text || '').trim();
          if (text) break;
        } catch (err: any) {
          lastModelErr = err;
          const status = Number(err?.status) || 0;
          const msg = sanitizeSecretString(err?.message || err, cred);
          const isModelNotFound = status === 404 || /not_found|not found|not supported for generateContent/i.test(msg);
          if (!isModelNotFound) throw err;
        }
      }
      if (!text && lastModelErr) throw lastModelErr;
    } else if (
      providerId === 'xai_grok' ||
      providerId === 'openai' ||
      providerId === 'groq' ||
      providerId === 'mistral'
    ) {
      const endpoint =
        providerId === 'xai_grok'
          ? 'https://api.x.ai/v1/chat/completions'
          : providerId === 'openai'
          ? 'https://api.openai.com/v1/chat/completions'
          : providerId === 'groq'
          ? 'https://api.groq.com/openai/v1/chat/completions'
          : 'https://api.mistral.ai/v1/chat/completions';

      const formattedMessages = params.messages.map((m, idx) => {
        const isLastUser = idx === params.messages.length - 1 && m.role === 'user';
        if (
          isLastUser &&
          params.imagePart &&
          (providerId === 'xai_grok' || providerId === 'openai')
        ) {
          return {
            role: m.role,
            content: [
              {
                type: 'image_url',
                image_url: {
                  url: `data:${params.imagePart.mimeType};base64,${params.imagePart.data}`,
                },
              },
              { type: 'text', text: m.content },
            ],
          };
        }
        return { role: m.role, content: m.content };
      });

      let lastHttpErr: any = null;
      for (const selectedModel of candidateModels) {
        const payload: Record<string, any> = {
          model: selectedModel,
          messages: [
            { role: 'system', content: params.systemInstruction },
            ...formattedMessages,
          ],
          ...(providerId === 'openai' && /^gpt-5/i.test(selectedModel) ? {} : { temperature: 0.4 }),
          ...(params.maxTokens
            ? providerId === 'openai'
              ? { max_completion_tokens: params.maxTokens }
              : { max_tokens: params.maxTokens }
            : {}),
        };
        if (params.expectJson) {
          payload.response_format = { type: 'json_object' };
        }

        const res = await fetch(endpoint, {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cred}`,
          },
          body: JSON.stringify(payload),
        });
        const data: any = await res.json().catch(() => ({}));
        if (res.ok) {
          text = String(data?.choices?.[0]?.message?.content || '').trim();
          if (text) break;
        }
        const msg = sanitizeSecretString(
          data?.error?.message || data?.message || `HTTP ${res.status}`,
          cred
        );
        const err: any = new Error(msg);
        err.status = res.status;
        lastHttpErr = err;
        const isModelNotFound = res.status === 404 || /model_not_found|does not exist|not found/i.test(msg);
        if (!isModelNotFound) throw err;
      }
      if (!text && lastHttpErr) throw lastHttpErr;
    } else {
      // Anthropic Claude
      const formattedMessages = params.messages.map((m, idx) => {
        const isLastUser = idx === params.messages.length - 1 && m.role === 'user';
        if (isLastUser && params.imagePart) {
          return {
            role: m.role === 'assistant' ? 'assistant' : 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: params.imagePart.mimeType,
                  data: params.imagePart.data,
                },
              },
              { type: 'text', text: m.content },
            ],
          };
        }
        return {
          role: m.role === 'assistant' ? 'assistant' : 'user',
          content: m.content,
        };
      });

      let lastAnthErr: any = null;
      for (const anthModel of candidateModels) {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          signal: controller.signal,
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': cred,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: anthModel,
            max_tokens: params.maxTokens || 2400,
            system: params.systemInstruction,
            messages: formattedMessages,
          }),
        });
        const data: any = await res.json().catch(() => ({}));
        if (res.ok) {
          const parts = Array.isArray(data?.content) ? data.content : [];
          text = parts.map((p: any) => p?.text || '').join('\n').trim();
          if (text) break;
        }
        const msg = sanitizeSecretString(
          data?.error?.message || data?.message || `HTTP ${res.status}`,
          cred
        );
        const err: any = new Error(msg);
        err.status = res.status;
        lastAnthErr = err;
        const isModelNotFound = res.status === 404 || /not_found_error|model/i.test(msg);
        if (!isModelNotFound) throw err;
      }
      if (!text && lastAnthErr) throw lastAnthErr;
    }

    if (!text) {
      throw new Error(`Empty response returned from ${def.name}.`);
    }

    if (params.expectJson) {
      text = stripMarkdownJsonFences(text);
    }

    resolved.recordSuccess();
    recordProviderTelemetry({
      providerId,
      operation: params.operation,
      ok: true,
      statusCode: 200,
      message: 'Student BYOK request succeeded',
      secretUsed: cred,
    });

    return { text, providerId, providerName: def.name };
  } catch (err: any) {
    if (err instanceof ByokAccessError) {
      throw err;
    }

    const status = Number(err?.status) || 502;
    const cleanErr = sanitizeSecretString(err?.message || err, cred);
    const isQuotaExceeded =
      status === 429 ||
      /RESOURCE_EXHAUSTED|insufficient_quota|quota|rate limit|credit balance|429/i.test(cleanErr);
    const isApiKeyInvalid =
      status === 401 ||
      status === 403 ||
      /API_KEY_INVALID|invalid x-api-key|invalid_api_key|PERMISSION_DENIED|authentication_error/i.test(
        cleanErr
      );

    resolved.recordFailure(cleanErr, status);
    recordProviderTelemetry({
      providerId,
      operation: params.operation,
      ok: false,
      statusCode: isApiKeyInvalid ? 403 : isQuotaExceeded ? 429 : status,
      message: cleanErr,
      secretUsed: cred,
    });

    const friendlyMessage = isApiKeyInvalid
      ? `Your ${def.name} API key was rejected as invalid or revoked. Verify or update your key in Account Settings -> API Configuration.`
      : isQuotaExceeded
      ? `Your personal ${def.name} API key quota or rate limit was reached. Check your usage in your ${BYOK_PROVIDER_CATALOG[providerId].consoleName} account.`
      : `${def.name} returned an error: ${cleanErr}`;

    throw new ByokProviderExecutionError(
      isApiKeyInvalid ? 403 : isQuotaExceeded ? 429 : status >= 400 ? status : 502,
      providerId,
      friendlyMessage,
      { isApiKeyInvalid, isQuotaExceeded }
    );
  } finally {
    clearTimeout(timeout);
  }
}

export function getAdminAiHealthReport() {
  const state = readHealthState();
  const byokSummary = getAggregatedByokSummaryForAdmin();

  const providers = AI_PROVIDER_REGISTRY.map((def) => {
    const metrics = state.providers[def.id] || createDefaultMetrics(def);

    let effectiveStatus: ProviderConnectionStatus = metrics.status;
    if (def.id === 'local_academic_engine') {
      effectiveStatus = 'always_active';
    } else {
      if (metrics.totalCalls === 0 || metrics.lastHealthyAt === null) {
        effectiveStatus = 'not_configured';
      }
    }

    return {
      id: def.id,
      name: def.name,
      category: def.category,
      envConfigured: false,
      requiresAdminAttestation: false,
      institutionalAttested: false,
      minAgeAllowed: def.minAgeAllowed,
      under18PermittedWithConsent: def.under18PermittedWithConsent,
      under18PolicySummary: def.under18PolicySummary,
      officialComplianceNote: def.officialComplianceNote,
      defaultModel: def.defaultModel,
      status: effectiveStatus,
      totalCalls: metrics.totalCalls,
      successfulCalls: metrics.successfulCalls,
      failedCalls: metrics.failedCalls,
      quotaHits: metrics.quotaHits,
      authErrors: metrics.authErrors,
      lastCheckedAt: metrics.lastCheckedAt,
      lastHealthyAt: metrics.lastHealthyAt,
      lastErrorAt: metrics.lastErrorAt,
      lastSanitizedMessage: metrics.lastSanitizedMessage,
      availableModels: metrics.availableModels,
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    providers,
    byokAggregate: byokSummary,
    recentErrors: state.recentErrors.slice(0, 20),
    alerts: state.alerts,
  };
}
