export type ByokConnectionStatus =
  | 'not_configured'
  | 'untested'
  | 'connected'
  | 'disconnected'
  | 'invalid';
export type StudentAgeGroup = 'under_18' | 'adult_18_plus' | 'unverified';

export interface StudentPrivacySettings {
  minimizeAiContext: boolean;
  allowPersonalization: boolean;
}

export interface StudentComplianceState {
  ageGroup: StudentAgeGroup;
  declaredAge?: number;
  parentalConsentConfirmed: boolean;
  parentalConsentAt: string | null;
  guardianByokAuthorized?: boolean;
  guardianByokAuthorizedAt?: string | null;
  privacySettings: StudentPrivacySettings;
}

export interface AuthenticatedStudent {
  studentId: string;
  username: string;
  displayName: string;
  compliance: StudentComplianceState;
}

export interface AuthSessionState {
  authenticated: boolean;
  student: AuthenticatedStudent | null;
}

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

import type { ByokProviderId } from '../utils/geminiKeyValidation';
import { getSetupMessagesForLanguage } from '../../shared/indicSetupI18n';
import type {
  ScheduledLanguageCode,
  ScheduledLanguageMeta,
  SetupGuideMessages,
} from '../../shared/indicSetupI18n';

export interface SetupTranslationResult {
  ok: boolean;
  language: ScheduledLanguageMeta;
  messages: SetupGuideMessages;
  isPartialFallback: boolean;
  translatedError?: {
    category: string;
    localizedTitle: string;
    localizedGuidance: string;
    originalTechnicalDetail: string;
  } | null;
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

export interface StudentProviderMatrixItem {
  id: string;
  name: string;
  category: 'student_byok' | 'platform_managed' | 'institutional' | 'local_fallback';
  permittedForStudent: boolean;
  configuredOnPlatformOrAccount: boolean;
  activeAndReady: boolean;
  statusLabel: string;
  reason: string;
  under18PolicySummary: string;
  models: string[];
}

export interface StudentProviderStatusResponse {
  compliance: StudentComplianceState;
  providers: StudentProviderMatrixItem[];
  hasAnyLiveAiReady: boolean;
  activeFallbackName: string;
}

export interface StudentPrivacyOverviewPayload {
  student: {
    studentId: string;
    username: string;
    displayName: string;
  };
  compliance: StudentComplianceState;
  byokStatus: PublicByokStatusPayload;
  providers: StudentProviderMatrixItem[];
  hasAnyLiveAiReady: boolean;
  activeFallbackName: string;
  serverDataCounts: {
    aptitudeAttempts: number;
    weeklyQuizAttempts: number;
    projectSubmissions: number;
  };
  securityStatus: {
    passwordHashing: string;
    sessionCookie: string;
    apiKeyEncryption: string;
    accountIsolation: string;
    accountCreatedAt: string | null;
    accountUpdatedAt: string | null;
  };
  dataCollectionPurposes: Array<{
    category: string;
    fields: string;
    purpose: string;
    whereStored: string;
  }>;
}

export interface AdminSessionState {
  authenticated: boolean;
  configuredViaEnv: boolean;
  hasClaimedAdmin: boolean;
  needsSetup: boolean;
}

export interface AdminAiHealthReport {
  generatedAt: string;
  byokAggregate: {
    totalConfiguredAccounts: number;
    connectedAccounts: number;
    disconnectedAccounts: number;
    invalidAccounts: number;
    totalCalls: number;
    successfulCalls: number;
    failedCalls: number;
    quotaHits: number;
    authErrors: number;
    byProviderCounts: Record<ByokProviderId, number>;
  };
  providers: Array<{
    id: string;
    name: string;
    category: string;
    envConfigured: boolean;
    requiresAdminAttestation: boolean;
    institutionalAttested: boolean;
    minAgeAllowed: number;
    under18PermittedWithConsent: boolean;
    under18PolicySummary: string;
    officialComplianceNote: string;
    defaultModel: string;
    status: string;
    availableModels: string[];
    totalCalls: number;
    successfulCalls: number;
    failedCalls: number;
    quotaHits: number;
    authErrors: number;
    lastCheckedAt: string | null;
    lastHealthyAt: string | null;
    lastErrorAt: string | null;
    lastSanitizedMessage: string | null;
  }>;
  alerts: Array<{
    id: string;
    providerId: string;
    severity: 'warning' | 'critical';
    title: string;
    message: string;
    lastOccurredAt: string;
    count: number;
  }>;
  recentErrors: Array<{
    timestamp: string;
    providerId: string;
    operation: string;
    statusCode: number;
    message: string;
  }>;
}

const DEFAULT_COMPLIANCE: StudentComplianceState = {
  ageGroup: 'unverified',
  parentalConsentConfirmed: false,
  parentalConsentAt: null,
  guardianByokAuthorized: false,
  guardianByokAuthorizedAt: null,
  privacySettings: {
    minimizeAiContext: true,
    allowPersonalization: true,
  },
};

type AuthListener = (snapshot: {
  session: AuthSessionState;
  byokStatus: PublicByokStatusPayload | null;
}) => void;

let cachedSession: AuthSessionState = {
  authenticated: false,
  student: null,
};

let cachedByokStatus: PublicByokStatusPayload | null = null;
const listeners = new Set<AuthListener>();

function normalizeStudentPayload(raw: any): AuthenticatedStudent {
  return {
    studentId: String(raw?.studentId || ''),
    username: String(raw?.username || ''),
    displayName: String(raw?.displayName || raw?.username || 'Student'),
    compliance: raw?.compliance
      ? {
          ageGroup:
            raw.compliance.ageGroup === 'under_18' || raw.compliance.ageGroup === 'adult_18_plus'
              ? raw.compliance.ageGroup
              : 'unverified',
          declaredAge: typeof raw.compliance.declaredAge === 'number' ? raw.compliance.declaredAge : undefined,
          parentalConsentConfirmed: Boolean(raw.compliance.parentalConsentConfirmed),
          parentalConsentAt: raw.compliance.parentalConsentAt || null,
          guardianByokAuthorized: Boolean(raw.compliance.guardianByokAuthorized),
          guardianByokAuthorizedAt: raw.compliance.guardianByokAuthorizedAt || null,
          privacySettings: {
            minimizeAiContext: Boolean(raw.compliance.privacySettings?.minimizeAiContext),
            allowPersonalization: raw.compliance.privacySettings?.allowPersonalization ?? true,
          },
        }
      : DEFAULT_COMPLIANCE,
  };
}

function emitState(): void {
  const snapshot = {
    session: cachedSession,
    byokStatus: cachedByokStatus,
  };
  listeners.forEach((fn) => {
    try {
      fn(snapshot);
    } catch {
      // ignore listener errors
    }
  });
}

async function safeJson(res: Response): Promise<any> {
  try {
    return await res.json();
  } catch {
    return {};
  }
}

export const authService = {
  subscribe(listener: AuthListener): () => void {
    listeners.add(listener);
    listener({ session: cachedSession, byokStatus: cachedByokStatus });
    return () => {
      listeners.delete(listener);
    };
  },

  getCachedSession(): AuthSessionState {
    return cachedSession;
  },

  getCachedByokStatus(): PublicByokStatusPayload | null {
    return cachedByokStatus;
  },

  async fetchSession(): Promise<AuthSessionState> {
    try {
      const res = await fetch('/api/auth/session', {
        method: 'GET',
        credentials: 'same-origin',
      });
      const data = await safeJson(res);
      if (res.ok && data?.authenticated && data?.student?.studentId) {
        cachedSession = {
          authenticated: true,
          student: normalizeStudentPayload(data.student),
        };
      } else {
        cachedSession = { authenticated: false, student: null };
        cachedByokStatus = null;
      }
      emitState();
      return cachedSession;
    } catch {
      return cachedSession;
    }
  },

  async fetchByokStatus(provider?: ByokProviderId): Promise<{
    ok: boolean;
    data?: PublicByokStatusPayload;
    requiresAuth?: boolean;
    error?: string;
  }> {
    try {
      const qs = provider ? `?provider=${encodeURIComponent(provider)}` : '';
      const res = await fetch(`/api/byok/status${qs}`, {
        method: 'GET',
        credentials: 'same-origin',
      });
      const data = await safeJson(res);
      if (res.status === 401 || data?.requiresAuth) {
        cachedSession = { authenticated: false, student: null };
        cachedByokStatus = null;
        emitState();
        return {
          ok: false,
          requiresAuth: true,
          error: data?.error || 'Please sign in to your student account.',
        };
      }
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Failed to inspect API configuration status.' };
      }
      cachedByokStatus = data as PublicByokStatusPayload;
      emitState();
      return { ok: true, data: cachedByokStatus };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Unable to reach server for API status.' };
    }
  },

  async refreshSessionAndByok(): Promise<{
    session: AuthSessionState;
    byokStatus: PublicByokStatusPayload | null;
  }> {
    const session = await this.fetchSession();
    if (session.authenticated) {
      await this.fetchByokStatus();
    }
    return { session, byokStatus: cachedByokStatus };
  },

  async register(params: {
    username: string;
    passcode: string;
    displayName?: string;
    studentId?: string;
    declaredAge?: number;
    ageGroup?: StudentAgeGroup;
    parentalConsentConfirmed?: boolean;
    guardianByokAuthorized?: boolean;
  }): Promise<{ ok: boolean; student?: AuthenticatedStudent; error?: string }> {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await safeJson(res);
      if (!res.ok || !data?.student) {
        return { ok: false, error: data?.error || 'Could not register student account.' };
      }
      cachedSession = {
        authenticated: true,
        student: normalizeStudentPayload(data.student),
      };
      emitState();
      await this.fetchByokStatus();
      return { ok: true, student: cachedSession.student! };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error while creating account.' };
    }
  },

  async login(params: {
    username: string;
    passcode: string;
  }): Promise<{ ok: boolean; student?: AuthenticatedStudent; error?: string }> {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await safeJson(res);
      if (!res.ok || !data?.student) {
        return { ok: false, error: data?.error || 'Invalid username or passcode.' };
      }
      cachedSession = {
        authenticated: true,
        student: normalizeStudentPayload(data.student),
      };
      emitState();
      await this.fetchByokStatus();
      return { ok: true, student: cachedSession.student! };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error while signing in.' };
    }
  },

  async logout(): Promise<void> {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
    } finally {
      cachedSession = { authenticated: false, student: null };
      cachedByokStatus = null;
      emitState();
    }
  },

  async changePasscode(params: {
    currentPasscode: string;
    newPasscode: string;
  }): Promise<{ ok: boolean; error?: string }> {
    try {
      const res = await fetch('/api/auth/change-passcode', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await safeJson(res);
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Could not update passcode.' };
      }
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error while updating passcode.' };
    }
  },

  async saveByokKey(
    apiKey: string,
    verifyConnection = true,
    provider: ByokProviderId = 'google_gemini'
  ): Promise<{
    ok: boolean;
    status?: PublicByokStatusPayload;
    testWarning?: string;
    error?: string;
    requiresAuth?: boolean;
  }> {
    try {
      const res = await fetch('/api/byok/key', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey, verifyConnection, provider }),
      });
      const data = await safeJson(res);
      if (res.status === 401 || data?.requiresAuth) {
        return { ok: false, requiresAuth: true, error: data?.error || 'Please sign in first.' };
      }
      if (!res.ok || !data?.status) {
        return { ok: false, error: data?.error || 'Failed to save your API key.' };
      }
      cachedByokStatus = data.status as PublicByokStatusPayload;
      emitState();
      return {
        ok: true,
        status: cachedByokStatus,
        testWarning: data.testWarning,
      };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error while saving API key.' };
    }
  },

  async testByokConnection(provider?: ByokProviderId): Promise<{
    ok: boolean;
    message: string;
    byokStatus?: PublicByokStatusPayload;
    requiresAuth?: boolean;
  }> {
    try {
      const res = await fetch('/api/byok/test', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(provider ? { provider } : {}),
      });
      const data = await safeJson(res);
      if (res.status === 401 || data?.requiresAuth) {
        return { ok: false, requiresAuth: true, message: data?.error || 'Please sign in first.' };
      }
      if (data?.byokStatus) {
        cachedByokStatus = data.byokStatus as PublicByokStatusPayload;
        emitState();
      }
      return {
        ok: Boolean(data?.ok && res.ok),
        message: data?.message || data?.error || 'Connection test could not be completed.',
        byokStatus: data?.byokStatus,
      };
    } catch (err: any) {
      return {
        ok: false,
        message: err?.message || 'Unable to contact server to test connection.',
      };
    }
  },

  async setActiveByokProvider(provider: ByokProviderId): Promise<{
    ok: boolean;
    byokStatus?: PublicByokStatusPayload;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/byok/active', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider }),
      });
      const data = await safeJson(res);
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Could not switch active BYOK provider.' };
      }
      if (data?.byokStatus) {
        cachedByokStatus = data.byokStatus as PublicByokStatusPayload;
        emitState();
      }
      return { ok: true, byokStatus: data?.byokStatus };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error while switching provider.' };
    }
  },

  async disconnectByokKey(provider?: ByokProviderId): Promise<{
    ok: boolean;
    byokStatus?: PublicByokStatusPayload;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/byok/disconnect', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(provider ? { provider } : {}),
      });
      const data = await safeJson(res);
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Could not disconnect key.' };
      }
      if (data?.byokStatus) {
        cachedByokStatus = data.byokStatus as PublicByokStatusPayload;
        emitState();
      }
      return { ok: true, byokStatus: data?.byokStatus };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error.' };
    }
  },

  async reconnectByokKey(provider?: ByokProviderId): Promise<{
    ok: boolean;
    byokStatus?: PublicByokStatusPayload;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/byok/reconnect', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(provider ? { provider } : {}),
      });
      const data = await safeJson(res);
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Could not reconnect key.' };
      }
      if (data?.byokStatus) {
        cachedByokStatus = data.byokStatus as PublicByokStatusPayload;
        emitState();
      }
      return { ok: true, byokStatus: data?.byokStatus };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error.' };
    }
  },

  async deleteByokKey(provider?: ByokProviderId): Promise<{
    ok: boolean;
    byokStatus?: PublicByokStatusPayload;
    error?: string;
  }> {
    try {
      const qs = provider ? `?provider=${encodeURIComponent(provider)}` : '';
      const res = await fetch(`/api/byok/key${qs}`, {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const data = await safeJson(res);
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Could not delete API key.' };
      }
      const nextStatus = (data?.byokStatus || data?.status) as PublicByokStatusPayload | undefined;
      if (nextStatus) {
        cachedByokStatus = nextStatus;
        emitState();
      }
      return { ok: true, byokStatus: nextStatus };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error.' };
    }
  },

  // -------------------------------------------------------------------
  // Compliance, Provider Status & Student Privacy Dashboard APIs
  // -------------------------------------------------------------------
  async fetchProviderStatus(): Promise<StudentProviderStatusResponse | null> {
    try {
      const res = await fetch('/api/providers/status', {
        method: 'GET',
        credentials: 'same-origin',
      });
      if (!res.ok) return null;
      return (await safeJson(res)) as StudentProviderStatusResponse;
    } catch {
      return null;
    }
  },

  async fetchPrivacyOverview(): Promise<{
    ok: boolean;
    data?: StudentPrivacyOverviewPayload;
    requiresAuth?: boolean;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/privacy/overview', {
        method: 'GET',
        credentials: 'same-origin',
      });
      const data = await safeJson(res);
      if (res.status === 401 || data?.requiresAuth) {
        return { ok: false, requiresAuth: true, error: data?.error || 'Please sign in first.' };
      }
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Failed to load privacy overview.' };
      }
      return { ok: true, data: data as StudentPrivacyOverviewPayload };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Unable to load privacy overview.' };
    }
  },

  async updateComplianceSettings(params: {
    declaredAge?: number | null;
    ageGroup?: StudentAgeGroup;
    parentalConsentConfirmed?: boolean;
    guardianByokAuthorized?: boolean;
    minimizeAiContext?: boolean;
    allowPersonalization?: boolean;
  }): Promise<{
    ok: boolean;
    student?: AuthenticatedStudent;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/privacy/settings', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params),
      });
      const data = await safeJson(res);
      if (!res.ok || !data?.student) {
        return { ok: false, error: data?.error || 'Failed to update privacy settings.' };
      }
      cachedSession = {
        authenticated: true,
        student: normalizeStudentPayload(data.student),
      };
      if (data.byokStatus) {
        cachedByokStatus = data.byokStatus as PublicByokStatusPayload;
      }
      emitState();
      return { ok: true, student: cachedSession.student! };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error while updating settings.' };
    }
  },

  async deleteAccountAndServerData(): Promise<{ ok: boolean; error?: string }> {
    try {
      const res = await fetch('/api/privacy/account', {
        method: 'DELETE',
        credentials: 'same-origin',
      });
      const data = await safeJson(res);
      if (!res.ok) {
        return { ok: false, error: data?.error || 'Could not delete student account.' };
      }
      cachedSession = { authenticated: false, student: null };
      cachedByokStatus = null;
      emitState();
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error during account deletion.' };
    }
  },

  // -------------------------------------------------------------------
  // Admin AI Health Monitoring APIs
  // -------------------------------------------------------------------
  async fetchAdminSession(): Promise<AdminSessionState> {
    try {
      const res = await fetch('/api/admin/session', {
        method: 'GET',
        credentials: 'same-origin',
      });
      const data = await safeJson(res);
      return {
        authenticated: Boolean(data?.authenticated),
        configuredViaEnv: Boolean(data?.configuredViaEnv),
        hasClaimedAdmin: Boolean(data?.hasClaimedAdmin),
        needsSetup: Boolean(data?.needsSetup),
      };
    } catch {
      return {
        authenticated: false,
        configuredViaEnv: false,
        hasClaimedAdmin: false,
        needsSetup: false,
      };
    }
  },

  async claimAdminPasscode(passcode: string): Promise<{ ok: boolean; error?: string }> {
    try {
      const res = await fetch('/api/admin/claim', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await safeJson(res);
      if (!res.ok) return { ok: false, error: data?.error || 'Could not configure admin access.' };
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error during admin setup.' };
    }
  },

  async loginAdmin(passcode: string): Promise<{ ok: boolean; error?: string }> {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });
      const data = await safeJson(res);
      if (!res.ok) return { ok: false, error: data?.error || 'Invalid administrator passcode.' };
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error during admin sign-in.' };
    }
  },

  async logoutAdmin(): Promise<void> {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'same-origin',
      });
    } catch {
      // ignore
    }
  },

  async fetchAdminAiHealth(): Promise<{
    ok: boolean;
    report?: AdminAiHealthReport;
    requiresAdminAuth?: boolean;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/admin/ai-health', {
        method: 'GET',
        credentials: 'same-origin',
      });
      const data = await safeJson(res);
      if (res.status === 401 || data?.requiresAdminAuth) {
        return { ok: false, requiresAdminAuth: true, error: data?.error || 'Admin sign-in required.' };
      }
      if (!res.ok) return { ok: false, error: data?.error || 'Failed to fetch AI health report.' };
      return { ok: true, report: data as AdminAiHealthReport };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error fetching AI health.' };
    }
  },

  async testAdminProviders(providerId?: string): Promise<{
    ok: boolean;
    results?: Array<{ providerId: string; ok: boolean; statusCode: number; message: string }>;
    report?: AdminAiHealthReport;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/admin/providers/test', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(providerId ? { providerId } : {}),
      });
      const data = await safeJson(res);
      if (!res.ok) return { ok: false, error: data?.error || 'Failed to run provider tests.' };
      return { ok: true, results: data.results, report: data.report };
    } catch (err: any) {
      return { ok: false, error: err?.message || 'Network error testing providers.' };
    }
  },

  async fetchSetupTranslation(
    languageCode: ScheduledLanguageCode,
    errorText?: string
  ): Promise<SetupTranslationResult> {
    try {
      const res = await fetch('/api/i18n/translate', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          languageCode,
          errorText: errorText || undefined,
        }),
      });
      const data = await safeJson(res);
      if (res.ok && data?.ok && data?.messages && data?.language) {
        return {
          ok: true,
          language: data.language as ScheduledLanguageMeta,
          messages: data.messages as SetupGuideMessages,
          isPartialFallback: Boolean(data.isPartialFallback),
          translatedError: data.translatedError || null,
        };
      }
    } catch {
      // Fallback cleanly to bundled multilingual dictionary if server unreachable
    }
    const localPack = getSetupMessagesForLanguage(languageCode);
    return {
      ok: true,
      language: localPack.language,
      messages: localPack.messages,
      isPartialFallback: localPack.isPartialFallback,
      translatedError: null,
    };
  },
};
