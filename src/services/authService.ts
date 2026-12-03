export type ByokConnectionStatus = 'not_configured' | 'connected' | 'disconnected' | 'invalid';

export interface AuthenticatedStudent {
  studentId: string;
  username: string;
  displayName: string;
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
          student: {
            studentId: String(data.student.studentId),
            username: String(data.student.username || ''),
            displayName: String(data.student.displayName || data.student.username || 'Student'),
          },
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

  async fetchByokStatus(): Promise<{
    ok: boolean;
    data?: PublicByokStatusPayload;
    requiresAuth?: boolean;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/byok/status', {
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
        student: {
          studentId: String(data.student.studentId),
          username: String(data.student.username || params.username),
          displayName: String(data.student.displayName || params.displayName || params.username),
        },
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
        student: {
          studentId: String(data.student.studentId),
          username: String(data.student.username || params.username),
          displayName: String(data.student.displayName || params.username),
        },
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
    verifyConnection = true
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
        body: JSON.stringify({ apiKey, verifyConnection }),
      });
      const data = await safeJson(res);
      if (res.status === 401 || data?.requiresAuth) {
        return { ok: false, requiresAuth: true, error: data?.error || 'Please sign in first.' };
      }
      if (!res.ok || !data?.status) {
        return { ok: false, error: data?.error || 'Failed to save your Gemini API key.' };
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

  async testByokConnection(): Promise<{
    ok: boolean;
    message: string;
    byokStatus?: PublicByokStatusPayload;
    requiresAuth?: boolean;
  }> {
    try {
      const res = await fetch('/api/byok/test', {
        method: 'POST',
        credentials: 'same-origin',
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

  async disconnectByokKey(): Promise<{
    ok: boolean;
    byokStatus?: PublicByokStatusPayload;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/byok/disconnect', {
        method: 'POST',
        credentials: 'same-origin',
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

  async reconnectByokKey(): Promise<{
    ok: boolean;
    byokStatus?: PublicByokStatusPayload;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/byok/reconnect', {
        method: 'POST',
        credentials: 'same-origin',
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

  async deleteByokKey(): Promise<{
    ok: boolean;
    byokStatus?: PublicByokStatusPayload;
    error?: string;
  }> {
    try {
      const res = await fetch('/api/byok/key', {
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
};
