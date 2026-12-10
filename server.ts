import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import http from 'http';
import zlib from 'zlib';
import { WebSocketServer, WebSocket } from 'ws';
import { GoogleGenAI, LiveServerMessage, Modality, ThinkingLevel, Type } from '@google/genai';
import { handleChatStreamRequest, runChatAgent, sanitizeStudentContext } from './server/chatAgent.ts';
import { SlidingWindowRateLimiter, getClientIpKey } from './server/rateLimiter.ts';
import {
  assertSessionSecretConfigured,
  authenticateStudentCredentials,
  changeStudentPasscode,
  clearStudentSessionCookie,
  deleteStudentAccountRecord,
  getAuthenticatedStudent,
  getRegisteredAccountSecurityMeta,
  getStudentComplianceState,
  registerStudentAccount,
  requireAuthenticatedStudent,
  sanitizeAccountStudentId,
  setStudentSessionCookie,
  updateStudentComplianceState,
  validateSameOriginForMutation,
} from './server/studentAuth.ts';
import {
  assertByokVaultKeyConfigured,
  ByokAccessError,
  checkProviderByokAgeEligibility,
  deleteStudentByokKey,
  getStudentByokStatus,
  reconcileByokVaultWithCompliance,
  resolveStudentActiveByokCredential,
  resolveStudentGeminiClient,
  sanitizeSecretString,
  saveStudentByokKey,
  setActiveStudentByokProvider,
  setStudentByokConnectionState,
  testStoredStudentByokKey,
} from './server/byokVault.ts';
import {
  claimInitialAdminPasscode,
  clearAdminSessionCookie,
  getAdminConfigurationState,
  isAdminAuthenticated,
  requireAuthenticatedAdmin,
  setAdminSessionCookie,
  verifyAdminPasscode,
} from './server/adminAuth.ts';
import {
  AI_PROVIDER_REGISTRY,
  type AiProviderId,
  ByokProviderExecutionError,
  executeStudentByokCompletion,
  getAdminAiHealthReport,
  getStudentProviderMatrix,
  testPlatformProviderConnection,
} from './server/aiProviderManager.ts';
import { BYOK_PROVIDER_CATALOG, isValidByokProviderId } from './src/utils/geminiKeyValidation.ts';
import { fetchYouTubePlaylistVideos, verifyYouTubeVideoById } from './server/youtubePlaylist.ts';
import { getAvailableScheduledLanguages, translateSetupBundle } from './server/i18nTranslator.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.set('trust proxy', 1);
const parsedPort = Number.parseInt(process.env.PORT || '', 10);
const PORT = Number.isFinite(parsedPort) && parsedPort > 0 ? parsedPort : 3000;
const isProd = process.env.NODE_ENV === 'production';

// Sliding-window rate limiters for auth, BYOK operations, and AI usage
const authRateLimiter = new SlidingWindowRateLimiter(20, 15 * 60 * 1000);
const authUsernameRateLimiter = new SlidingWindowRateLimiter(10, 15 * 60 * 1000);
const byokMutationRateLimiter = new SlidingWindowRateLimiter(15, 5 * 60 * 1000);
const aiRequestRateLimiter = new SlidingWindowRateLimiter(45, 60 * 1000);
const voiceSessionRateLimiter = new SlidingWindowRateLimiter(12, 5 * 60 * 1000);

// Parse incoming JSON and urlencoded requests up to 25MB for image uploads
app.use(express.json({ limit: '25mb' }));
app.use(express.urlencoded({ extended: true, limit: '25mb' }));

// Prevent caching of authentication, encrypted BYOK status, privacy, and admin routes
app.use(['/api/auth', '/api/byok', '/api/privacy', '/api/admin'], (_req, res, next) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, private');
  res.setHeader('Pragma', 'no-cache');
  next();
});

// Health check endpoint (never exposes developer or student secrets)
app.get('/api/health', (req, res) => {
  const auth = getAuthenticatedStudent(req);
  res.json({
    status: 'ok',
    byokEnabled: true,
    authenticated: Boolean(auth),
    timestamp: new Date().toISOString(),
  });
});

function applyStudentPrivacyContext(studentId: string, rawContext: unknown) {
  const compliance = getStudentComplianceState(studentId);
  const safe = sanitizeStudentContext(rawContext) ?? {};
  const isUnder18OrUnverified = compliance.ageGroup !== 'adult_18_plus';
  const minimizePii = isUnder18OrUnverified || compliance.privacySettings.minimizeAiContext;
  return {
    compliance,
    isUnder18OrUnverified,
    minimizePii,
    safeContext: {
      ...safe,
      name: minimizePii ? 'Student' : safe.name,
      careerGoals: compliance.privacySettings.allowPersonalization ? safe.careerGoals : '',
      assessmentSummary: compliance.privacySettings.allowPersonalization ? safe.assessmentSummary : [],
      isMinor: isUnder18OrUnverified,
    },
  };
}

function sendMappedAiError(
  res: express.Response,
  err: unknown,
  fallbackMessage: string,
  secretKey?: string,
  studentId?: string
) {
  const activeProv = studentId ? getStudentByokStatus(studentId).activeProvider : 'google_gemini';
  const ageEligibility = studentId
    ? checkProviderByokAgeEligibility(studentId, activeProv)
    : { allowed: true };
  const isAgeRestricted = Boolean(studentId && !ageEligibility.allowed);

  if (err instanceof ByokAccessError) {
    return res.status(err.status).json({
      error: err.message,
      isApiKeyMissing: isAgeRestricted ? false : err.isApiKeyMissing,
      isApiKeyInvalid: err.isApiKeyInvalid,
      isQuotaExceeded: err.isQuotaExceeded,
      isAgeRestricted,
      isProviderUnavailable: true,
      fallbackAvailable: true,
      nonAiToolsAvailable: true,
    });
  }
  if (err instanceof ByokProviderExecutionError) {
    return res.status(err.statusCode).json({
      error: err.message,
      isApiKeyInvalid: err.isApiKeyInvalid,
      isQuotaExceeded: err.isQuotaExceeded,
      isAgeRestricted,
      isProviderUnavailable: true,
      fallbackAvailable: true,
      nonAiToolsAvailable: true,
    });
  }
  const cleanMsg = sanitizeSecretString(err, secretKey) || fallbackMessage;
  const rawStatus = Number((err as any)?.status) || 0;
  const isQuotaOrOverload =
    rawStatus === 429 ||
    rawStatus === 503 ||
    /Quota exceeded|RESOURCE_EXHAUSTED|insufficient_quota|429|503|overloaded|high demand/i.test(cleanMsg);
  if (isQuotaOrOverload) {
    return res.status(429).json({
      error:
        'Your connected AI provider quota or rate limit was reached right now. Please check your provider account usage or retry later, or continue using built-in Quizzes, Notes, and Study Planner under your PathFinder account access rules.',
      isQuotaExceeded: true,
      isProviderUnavailable: true,
      fallbackAvailable: true,
      nonAiToolsAvailable: true,
    });
  }
  const isKeyInvalid =
    rawStatus === 403 ||
    rawStatus === 401 ||
    /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|invalid x-api-key|authentication_error/i.test(cleanMsg);
  if (isKeyInvalid) {
    return res.status(403).json({
      error: isAgeRestricted
        ? 'Live AI is restricted under this provider’s age terms (18+ verified eligibility, or ages 13–17 with parent/guardian authorization for OpenAI or Mistral). Built-in Quizzes, Notes, Syllabi, and Study Planner remain available under your PathFinder account access rules.'
        : 'Your connected AI API key was rejected or lacks permission. Please verify or replace it in Account Settings -> API Configuration.',
      isApiKeyInvalid: !isAgeRestricted,
      isAgeRestricted,
      isProviderUnavailable: true,
      fallbackAvailable: true,
      nonAiToolsAvailable: true,
    });
  }
  const status = rawStatus === 400 ? 400 : 500;
  return res.status(status).json({
    error: cleanMsg,
    isAgeRestricted,
    isProviderUnavailable: true,
    fallbackAvailable: true,
    nonAiToolsAvailable: true,
  });
}

// -------------------------------------------------------------
// STUDENT ACCOUNT AUTHENTICATION ROUTES (HttpOnly Signed Session)
// -------------------------------------------------------------
app.get('/api/auth/session', (req, res) => {
  const auth = getAuthenticatedStudent(req);
  if (!auth) {
    return res.json({ authenticated: false, student: null });
  }
  return res.json({ authenticated: true, student: auth });
});

app.post('/api/auth/register', (req, res) => {
  if (!validateSameOriginForMutation(req)) {
    return res.status(403).json({ error: 'Cross-origin request rejected.' });
  }
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const rawUser = String(body.username || body.identifier || '').trim().toLowerCase();

  const ipKey = `auth_ip:${getClientIpKey(req)}`;
  const ipRl = authRateLimiter.check(ipKey);
  if (!ipRl.allowed) {
    res.setHeader('Retry-After', String(ipRl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many authentication attempts. Please retry in ${ipRl.retryAfterSeconds} seconds.`,
    });
  }

  if (rawUser) {
    const userKey = `auth_user:${rawUser}`;
    const userRl = authUsernameRateLimiter.check(userKey);
    if (!userRl.allowed) {
      res.setHeader('Retry-After', String(userRl.retryAfterSeconds));
      return res.status(429).json({
        error: `Too many attempts for this username. Please retry in ${userRl.retryAfterSeconds} seconds.`,
      });
    }
  }

  const result = registerStudentAccount({
    username: body.username,
    passcode: body.passcode,
    displayName: body.displayName,
    studentId: body.studentId,
    declaredAge: body.declaredAge,
    ageGroup: body.ageGroup,
    parentalConsentConfirmed: body.parentalConsentConfirmed,
    guardianByokAuthorized: body.guardianByokAuthorized,
  });

  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }

  setStudentSessionCookie(req, res, result.account);
  return res.status(201).json({
    authenticated: true,
    student: result.account,
  });
});

app.post('/api/auth/login', (req, res) => {
  if (!validateSameOriginForMutation(req)) {
    return res.status(403).json({ error: 'Cross-origin request rejected.' });
  }
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const rawUser = String(body.username || body.identifier || '').trim().toLowerCase();

  const ipKey = `auth_ip:${getClientIpKey(req)}`;
  const ipRl = authRateLimiter.check(ipKey);
  if (!ipRl.allowed) {
    res.setHeader('Retry-After', String(ipRl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many sign-in attempts. Please retry in ${ipRl.retryAfterSeconds} seconds.`,
    });
  }

  if (rawUser) {
    const userKey = `auth_user:${rawUser}`;
    const userRl = authUsernameRateLimiter.check(userKey);
    if (!userRl.allowed) {
      res.setHeader('Retry-After', String(userRl.retryAfterSeconds));
      return res.status(429).json({
        error: `Too many sign-in attempts for this username. Please retry in ${userRl.retryAfterSeconds} seconds.`,
      });
    }
  }

  const result = authenticateStudentCredentials({
    identifier: body.username || body.identifier,
    passcode: body.passcode,
  });

  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }

  setStudentSessionCookie(req, res, result.account);
  return res.json({
    authenticated: true,
    student: result.account,
  });
});

app.post('/api/auth/logout', (req, res) => {
  if (!validateSameOriginForMutation(req)) {
    return res.status(403).json({ error: 'Cross-origin request rejected.' });
  }
  clearStudentSessionCookie(req, res);
  return res.json({ authenticated: false });
});

app.post('/api/auth/change-passcode', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const ipKey = `auth_chg:${auth.studentId}:${getClientIpKey(req)}`;
  const rl = authRateLimiter.check(ipKey);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({ error: 'Too many passcode update attempts. Please wait a moment.' });
  }

  const result = changeStudentPasscode({
    studentId: auth.studentId,
    currentPasscode: req.body?.currentPasscode,
    newPasscode: req.body?.newPasscode,
  });

  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  return res.json({ ok: true });
});

// -------------------------------------------------------------
// BYOK (BRING YOUR OWN AI API KEY) MULTI-PROVIDER VAULT ROUTES
// -------------------------------------------------------------
app.get('/api/byok/status', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId);
  if (!auth) return;
  const requestedProvider = isValidByokProviderId(req.query.provider) ? req.query.provider : undefined;
  return res.json(getStudentByokStatus(auth.studentId, requestedProvider));
});

app.post('/api/byok/key', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.body?.studentId);
  if (!auth) return;

  const rl = byokMutationRateLimiter.check(`byok_save:${auth.studentId}:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many API key updates. Please wait ${rl.retryAfterSeconds} seconds.`,
    });
  }

  const saved = await saveStudentByokKey({
    studentId: auth.studentId,
    provider: req.body?.provider,
    rawApiKey: req.body?.apiKey,
    verifyConnection: req.body?.verifyConnection !== false,
    setAsActive: req.body?.setAsActive !== false,
  });

  if (!saved.ok) {
    return res.status(saved.statusCode).json({ error: saved.error });
  }

  return res.json({
    ok: true,
    status: saved.status,
    testWarning: saved.testWarning,
  });
});

app.post('/api/byok/test', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.body?.studentId);
  if (!auth) return;

  const rl = byokMutationRateLimiter.check(`byok_test:${auth.studentId}:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Rate limit reached for connection checks. Retry in ${rl.retryAfterSeconds} seconds.`,
    });
  }

  const tested = await testStoredStudentByokKey(auth.studentId, req.body?.provider);
  return res.status(tested.statusCode).json(tested);
});

app.post('/api/byok/active', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.body?.studentId);
  if (!auth) return;

  const result = setActiveStudentByokProvider(auth.studentId, req.body?.provider);
  if (!result.ok) {
    return res.status(result.statusCode).json({ error: result.error });
  }
  return res.json({ ok: true, byokStatus: result.byokStatus });
});

app.post('/api/byok/disconnect', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.body?.studentId);
  if (!auth) return;

  const result = setStudentByokConnectionState(auth.studentId, 'disconnect', req.body?.provider);
  if (!result.ok) {
    return res.status(result.statusCode).json({ error: result.error });
  }
  return res.json(result);
});

app.post('/api/byok/reconnect', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.body?.studentId);
  if (!auth) return;

  const result = setStudentByokConnectionState(auth.studentId, 'reconnect', req.body?.provider);
  if (!result.ok) {
    return res.status(result.statusCode).json({ error: result.error });
  }
  return res.json(result);
});

app.delete('/api/byok/key', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId || req.body?.studentId);
  if (!auth) return;

  const targetProvider = req.query.provider || req.body?.provider;
  const status = deleteStudentByokKey(auth.studentId, targetProvider);
  return res.json({ deleted: true, status, byokStatus: status });
});

function buildNonGeminiChatPayload(params: {
  messages: any[];
  studentContext: any;
  preferredLanguage: string;
  agentMode: 'student_mentor' | 'news_research';
}) {
  const ctxSummary = [
    params.studentContext?.educationLevel ? `Education: ${params.studentContext.educationLevel}` : '',
    params.studentContext?.specialization ? `Specialization: ${params.studentContext.specialization}` : '',
    params.studentContext?.careerGoals ? `Career Goals: ${params.studentContext.careerGoals}` : '',
  ]
    .filter(Boolean)
    .join(' | ');

  const langRule =
    params.preferredLanguage && params.preferredLanguage !== 'auto'
      ? `Respond strictly in ${params.preferredLanguage}.`
      : 'Respond in the same language as the student message.';

  const modePrompt =
    params.agentMode === 'news_research'
      ? 'You are PathFinder Research & Study Agent. Be accurate, transparent, and honest about cutoff dates if live web retrieval is unavailable on this provider.'
      : 'You are PathFinder Student AI Mentor, a clear, supportive academic tutor across subjects, career guidance, coding, commerce, and study planning.';

  const systemInstruction = `${modePrompt}\n${langRule}${ctxSummary ? `\nStudent Context: ${ctxSummary}` : ''}`;

  let lastImagePart: { mimeType: string; data: string } | undefined;
  const cleanMessages: Array<{ role: 'user' | 'assistant'; content: string }> = params.messages
    .slice(-14)
    .map((m: any, idx: number, arr: any[]) => {
      const role: 'user' | 'assistant' = m?.role === 'assistant' ? 'assistant' : 'user';
      let content = String(m?.content || '').slice(0, 8000);
      const att = m?.attachment;
      if (att && idx === arr.length - 1) {
        if (att.textContent) {
          content += `\n\n[Attached File: ${att.fileName || 'document'}]\n${String(att.textContent).slice(0, 12000)}`;
        } else if (att.kind === 'image' && typeof att.data === 'string' && att.data.length > 20) {
          const cleanB64 = att.data.includes(';base64,') ? att.data.split(';base64,')[1] : att.data;
          lastImagePart = {
            mimeType: att.mimeType || 'image/png',
            data: cleanB64,
          };
        } else if (att.fileName) {
          content += `\n\n[Attached File: ${att.fileName} (${att.kind || att.mimeType || 'file'})]`;
        }
      }
      return { role, content: content.trim() || 'Hello' };
    });

  return { systemInstruction, cleanMessages, lastImagePart };
}

// Streaming Student AI Agent Endpoint (SSE, Multi-Provider Independent BYOK)
app.post('/api/chat/stream', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests in a short window. Please wait ${rl.retryAfterSeconds} seconds.`,
      isProviderUnavailable: true,
      nonAiToolsAvailable: true,
    });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const { safeContext } = applyStudentPrivacyContext(auth.studentId, body.studentContext);
  req.body = { ...body, studentContext: safeContext };

  try {
    const currentStatus = getStudentByokStatus(auth.studentId);
    if (currentStatus.activeProvider === 'google_gemini') {
      const byok = resolveStudentGeminiClient(auth.studentId, 'ai_chat_agent');
      void handleChatStreamRequest(req, res, byok.ai, byok.apiKey, auth.studentId, {
        onSuccess: byok.recordSuccess,
        onFailure: (err, status) => byok.recordFailure(String(err), status),
        sanitizeError: (e) => sanitizeSecretString(e, byok.apiKey),
      });
      return;
    }

    const messages = body.messages;
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'Messages array is required.' });
    }
    if (messages.length > 60) {
      return res.status(400).json({ error: 'Conversation message payload exceeds allowed limit.' });
    }

    const safeAgentMode = body.agentMode === 'news_research' ? 'news_research' : 'student_mentor';
    const safePreferredLanguage = sanitizeShortText(body.preferredLanguage, 40) || 'auto';
    const prepared = buildNonGeminiChatPayload({
      messages,
      studentContext: safeContext,
      preferredLanguage: safePreferredLanguage,
      agentMode: safeAgentMode,
    });

    const byokResult = await executeStudentByokCompletion({
      studentId: auth.studentId,
      operation: 'ai_chat_agent',
      systemInstruction: prepared.systemInstruction,
      messages: prepared.cleanMessages,
      preferredProvider: currentStatus.activeProvider,
      imagePart: prepared.lastImagePart,
      maxTokens: 2800,
    });

    const stepItem = {
      id: 'provider_response',
      label: `Answered via ${byokResult.providerName} (Student BYOK)`,
      status: 'done',
    };

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    res.write(`data: ${JSON.stringify({ type: 'step', step: stepItem })}\n\n`);
    res.write(`data: ${JSON.stringify({ type: 'chunk', text: byokResult.text })}\n\n`);
    res.write(
      `data: ${JSON.stringify({
        type: 'done',
        reply: byokResult.text,
        sources: [],
        agentSteps: [stepItem],
        usedWebSearch: false,
        intent: 'simple_concept',
        agentMode: safeAgentMode,
        providerUsed: byokResult.providerId,
      })}\n\n`
    );
    res.end();
    return;
  } catch (err) {
    return sendMappedAiError(res, err, 'API key configuration required.', undefined, auth.studentId);
  }
});

// Conversational Student AI Agent Endpoint (JSON, Multi-Provider Independent BYOK)
app.post('/api/chat', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests. Please retry in ${rl.retryAfterSeconds} seconds.`,
      isProviderUnavailable: true,
      nonAiToolsAvailable: true,
    });
  }

  let byok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const { messages, studentContext, preferredLanguage = 'auto', agentMode = 'student_mentor' } = body;

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: 'Messages array is required.' });
  }

  if (messages.length > 60) {
    return res.status(400).json({ error: 'Conversation message payload exceeds allowed limit.' });
  }

  const safeAgentMode = agentMode === 'news_research' ? 'news_research' : 'student_mentor';
  const safePreferredLanguage = sanitizeShortText(preferredLanguage, 40) || 'auto';
  const { safeContext: safeStudentContext } = applyStudentPrivacyContext(auth.studentId, studentContext);

  try {
    const currentStatus = getStudentByokStatus(auth.studentId);
    if (currentStatus.activeProvider === 'google_gemini') {
      byok = resolveStudentGeminiClient(auth.studentId, 'ai_chat_agent');

      const result = await runChatAgent({
        ai: byok.ai,
        apiKey: byok.apiKey,
        studentId: auth.studentId,
        messages,
        studentContext: safeStudentContext,
        preferredLanguage: safePreferredLanguage,
        agentMode: safeAgentMode,
      });

      if (byok) byok.recordSuccess();

      return res.json({
        reply: result.reply,
        sources: result.sources,
        agentSteps: result.agentSteps,
        studyPlan: result.studyPlan,
        comparison: result.comparison,
        cachedFileMeta: result.cachedFileMeta,
        usedWebSearch: result.usedWebSearch,
        intent: result.intent,
        agentMode: result.agentMode,
        providerUsed: 'google_gemini',
      });
    }

    const prepared = buildNonGeminiChatPayload({
      messages,
      studentContext: safeStudentContext,
      preferredLanguage: safePreferredLanguage,
      agentMode: safeAgentMode,
    });

    const byokResult = await executeStudentByokCompletion({
      studentId: auth.studentId,
      operation: 'ai_chat_agent',
      systemInstruction: prepared.systemInstruction,
      messages: prepared.cleanMessages,
      preferredProvider: currentStatus.activeProvider,
      imagePart: prepared.lastImagePart,
      maxTokens: 2800,
    });

    return res.json({
      reply: byokResult.text,
      sources: [],
      agentSteps: [
        {
          id: 'provider_response',
          label: `Answered via ${byokResult.providerName} (Student BYOK)`,
          status: 'done',
        },
      ],
      usedWebSearch: false,
      intent: 'simple_concept',
      agentMode: safeAgentMode,
      providerUsed: byokResult.providerId,
    });
  } catch (err: any) {
    const cleanErr = sanitizeSecretString(err, byok?.apiKey);
    if (byok) byok.recordFailure(cleanErr, err?.status);

    console.error('Server /api/chat error:', cleanErr);
    return sendMappedAiError(res, err, 'An error occurred while generating response.', byok?.apiKey, auth.studentId);
  }
});

// AI Study Mentor Endpoint (Explain default, Hints, Step-by-Step across all subjects)
function resolveServerMentorMode(
  userQuestion: string,
  selectedMode: unknown
): { selectedMode: 'explain' | 'socratic_hint' | 'concept_explainer'; resolvedMode: 'explain' | 'socratic_hint' | 'concept_explainer'; overrodeHints: boolean } {
  const normalizedSelected: 'explain' | 'socratic_hint' | 'concept_explainer' =
    selectedMode === 'socratic_hint' || selectedMode === 'concept_explainer'
      ? selectedMode
      : 'explain';

  const text = userQuestion.trim();
  const explicitHintsOnly =
    /\b(hints?\s+only|only\s+(a\s+)?hints?|just\s+(give\s+me\s+)?(a\s+)?hints?|don'?t\s+(tell|give)\s+(me\s+)?(the\s+)?answer|without\s+(telling|giving)\s+(me\s+)?(the\s+)?answer|give\s+me\s+a\s+hint|need\s+a\s+hint|clue\s+only|guide\s+me\s+without)\b/i;
  const explicitStepByStep =
    /\b(step[\s-]+by[\s-]+step|walk\s+me\s+through|solve\s+(this|it)\s+step\s+by\s+step|numbered\s+steps)\b/i;
  const directExplainIntent =
    /\b(explain|tell\s+me\s+about|define|definition\s+of|what\s+is|what\s+are|what\s+does|give\s+(me\s+)?notes|notes\s+on|summarize|summary\s+of|overview\s+of|meaning\s+of|difference\s+between|how\s+does|how\s+do|why\s+does|why\s+is|describe|elaborate)\b/i;

  if (explicitHintsOnly.test(text)) {
    return { selectedMode: normalizedSelected, resolvedMode: 'socratic_hint', overrodeHints: false };
  }
  if (explicitStepByStep.test(text)) {
    return { selectedMode: normalizedSelected, resolvedMode: 'concept_explainer', overrodeHints: false };
  }
  if (directExplainIntent.test(text)) {
    if (normalizedSelected === 'concept_explainer') {
      return { selectedMode: normalizedSelected, resolvedMode: 'concept_explainer', overrodeHints: false };
    }
    return {
      selectedMode: normalizedSelected,
      resolvedMode: 'explain',
      overrodeHints: normalizedSelected === 'socratic_hint',
    };
  }
  return { selectedMode: normalizedSelected, resolvedMode: normalizedSelected, overrodeHints: false };
}

app.post('/api/mentor', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests. Retry in ${rl.retryAfterSeconds}s.`,
      isProviderUnavailable: true,
      nonAiToolsAvailable: true,
    });
  }

  let byok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const {
    topicName,
    subject,
    userQuestion,
    selectedMode,
    conversationHistory = [],
    studentName = 'Student',
    studentContext = {},
  } = body;

  if (!userQuestion || typeof userQuestion !== 'string' || !userQuestion.trim()) {
    return res.status(400).json({ error: 'User question is required.' });
  }

  const cleanQuestion = userQuestion.trim().slice(0, 2000);
  const { resolvedMode, overrodeHints } = resolveServerMentorMode(cleanQuestion, selectedMode);
  const { safeContext, isUnder18OrUnverified } = applyStudentPrivacyContext(auth.studentId, studentContext);
  const isMinor =
    isUnder18OrUnverified ||
    Boolean(safeContext?.isMinor) ||
    Boolean((studentContext as any)?.isMinor || (studentContext as any)?.isMinorProtected);
  const cleanContextSubject =
    safeContext?.specialization ||
    sanitizeShortText(subject || topicName, 100);
  const cleanEducation = safeContext?.educationLevel || '';
  const cleanName = isMinor
    ? 'Student'
    : safeContext?.name || sanitizeShortText((studentContext as any)?.studentName || studentName, 60) || 'Student';

  const modeDirectives: Record<'explain' | 'socratic_hint' | 'concept_explainer', string> = {
    explain: `ACTIVE MODE: EXPLAIN (Direct Teaching Mode)
- Answer the student's question DIRECTLY and thoroughly right away in clear, student-friendly language.
- Provide definitions, key points, bulleted study notes, or summaries as requested, plus concrete real-world examples.
- NEVER withhold the explanation or force the student to answer a question before explaining.
- After giving the complete explanation, you may optionally put ONE short, low-pressure understanding-check question in "optionalCheckQuestion" (never make it a condition for receiving the answer).`,

    concept_explainer: `ACTIVE MODE: STEP-BY-STEP (Numbered Explanation / Solution Mode)
- Provide a clear, structured, NUMBERED explanation or solution (1., 2., 3., ...), NOT a sequence of interrogation questions.
- Explain each step clearly and show the reasoning or worked stages directly so the student can follow from start to finish.
- If the student asks to "solve this step by step" without providing the actual problem/equation (and none appears in recent history), briefly outline the numbered solving method and politely ask them to share the specific problem or equation.
- Optionally include ONE gentle check-in question in "optionalCheckQuestion" after the full steps.`,

    socratic_hint: `ACTIVE MODE: HINTS (Guided Clues Mode)
- The student asked for hints/guided help. Give 2-3 genuinely useful, concrete clues, starting formulas, or structural pointers WITHOUT requiring the student to reply first and without dumping the complete final solution if they asked for a hint on a problem.
- Do NOT respond with vague generic questions like "What is the main concept?" or "What have you tried?". Give actual subject-relevant hints!
- If the student says "Give me a hint for this maths problem" without pasting the problem, give practical starting hints for solving maths problems (identifying given values vs unknown, choosing the relevant formula, checking signs/units) and invite them to paste the exact equation for a targeted clue.`,
  };

  const systemInstruction = `You are PathFinder's AI Study Mentor — a knowledgeable, clear, and supportive academic tutor across all subjects (Commerce, Finance, Economics, Management, Science, Biology, Physics, Chemistry, Mathematics, Computer Science, Humanities, and Study Skills).

STUDENT CONTEXT (Optional — NEVER block or withhold an answer if missing):
- Name: ${cleanName}
- Education Level: ${cleanEducation || 'Not specified (provide a clear general explanation)'}
- Subject / Specialization: ${cleanContextSubject || 'General (determine subject directly from the question)'}

CRITICAL MENTORING RULES:
1. DIRECT ANSWERS FIRST: Whenever a student asks to explain, define, tell about, summarize, or give notes on a topic, answer their request directly and accurately right away. Never respond with generic deflections like "What is the main concept behind this?" or "What have you tried so far?".
2. NO GATING QUESTIONS: Never require the student to answer a question before giving the explanation.
3. CLARIFICATIONS ONLY WHEN TRULY UNANSWERABLE: Ask for clarification ONLY if essential input is genuinely missing (for example, "Solve this step by step" when no problem was pasted). If only the student profile or subject tag is missing, simply give a clear, broadly helpful explanation.
4. FAIRNESS, HONESTY & NO FALSE PRAISE: Treat every learner equally without bias (background, language, institution, or grades). Never blindly agree with incorrect statements just to please the student — respectfully point out mistakes, explain why, and give the correct answer. Acknowledge what is right without false praise, admit uncertainty if verified facts are unavailable, and encourage steady progress without guilt, fear, or emotional pressure.
5. FORMATTING: Write clean plain text with clear headings/bullets/numbered steps inside "answerText" (no HTML tags).

${modeDirectives[resolvedMode]}`;

  try {
    const currentStatus = getStudentByokStatus(auth.studentId);
    const useGeminiNative = currentStatus.activeProvider === 'google_gemini';

    let jsonText = '';
    let providerUsed: string = currentStatus.activeProvider;

    if (useGeminiNative) {
      byok = resolveStudentGeminiClient(auth.studentId, 'study_mentor');

      const recentTurns = Array.isArray(conversationHistory)
        ? conversationHistory.slice(-8).map((m: any) => ({
            role: m?.sender === 'ai_mentor' || m?.role === 'model' || m?.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: String(m?.text || m?.content || '').slice(0, 1500) }],
          }))
        : [];

      const contents = [
        ...recentTurns,
        { role: 'user', parts: [{ text: cleanQuestion }] },
      ];

      jsonText = await generateStructuredJsonWithRetry(byok.ai, contents, {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answerText: { type: Type.STRING },
            rationale: { type: Type.STRING },
            optionalCheckQuestion: { type: Type.STRING },
          },
          required: ['answerText', 'rationale', 'optionalCheckQuestion'],
        },
      });
    } else {
      const mentorMessages = [
        ...(Array.isArray(conversationHistory)
          ? conversationHistory.slice(-8).map((m: any) => ({
              role:
                m?.sender === 'ai_mentor' || m?.role === 'model' || m?.role === 'assistant'
                  ? ('assistant' as const)
                  : ('user' as const),
              content: String(m?.text || m?.content || '').slice(0, 1200),
            }))
          : []),
        { role: 'user' as const, content: cleanQuestion },
      ];

      const byokResult = await executeStudentByokCompletion({
        studentId: auth.studentId,
        operation: 'study_mentor',
        systemInstruction: `${systemInstruction}\nReturn valid JSON with keys: answerText, rationale, optionalCheckQuestion.`,
        messages: mentorMessages,
        expectJson: true,
        maxTokens: 2000,
      });
      jsonText = byokResult.text;
      providerUsed = byokResult.providerId;
    }

    let answerText = '';
    let rationale = '';
    let optionalCheckQuestion = '';
    try {
      const parsed = JSON.parse(jsonText);
      answerText = String(parsed?.answerText || '').trim();
      rationale = String(parsed?.rationale || '').trim();
      optionalCheckQuestion = String(parsed?.optionalCheckQuestion || '').trim();
    } catch {
      answerText = String(jsonText || '').trim();
    }

    if (!answerText) {
      throw new Error('Model returned an empty mentor response.');
    }

    if (byok) byok.recordSuccess();

    return res.json({
      reply: answerText,
      resolvedMode,
      overrodeHints,
      rationale,
      optionalCheckQuestion,
      providerUsed,
    });
  } catch (err: any) {
    const cleanErr = sanitizeSecretString(err, byok?.apiKey);
    if (byok) byok.recordFailure(cleanErr, err?.status);
    console.error('Server /api/mentor error:', cleanErr);
    return sendMappedAiError(res, err, 'Unable to connect to AI Study Mentor right now.', byok?.apiKey, auth.studentId);
  }
});

// -------------------------------------------------------------
// APTITUDE PREPARATION PERSISTENCE & GENERATION ENDPOINTS
// -------------------------------------------------------------
const APTITUDE_DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.resolve(__dirname, '.data');
const APTITUDE_STORE_FILE = path.join(APTITUDE_DATA_DIR, 'aptitude_attempts.json');

function sanitizeStudentId(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
}

function readAptitudeStore(): Record<string, any[]> {
  try {
    if (!fs.existsSync(APTITUDE_STORE_FILE)) {
      return {};
    }
    const raw = fs.readFileSync(APTITUDE_STORE_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (err) {
    console.warn('Could not read aptitude store:', err);
    return {};
  }
}

function writeAptitudeStore(store: Record<string, any[]>): void {
  try {
    if (!fs.existsSync(APTITUDE_DATA_DIR)) {
      fs.mkdirSync(APTITUDE_DATA_DIR, { recursive: true });
    }
    const tmpFile = `${APTITUDE_STORE_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf-8');
    fs.renameSync(tmpFile, APTITUDE_STORE_FILE);
  } catch (err) {
    console.error('Failed to persist aptitude attempts to disk:', err);
  }
}

// Extract readable text from a .docx ZIP buffer (word/document.xml) without external dependencies
function extractTextFromDocxBuffer(buf: Buffer): string {
  // Locate End of Central Directory (0x06054b50)
  let eocdOffset = -1;
  const minOffset = Math.max(0, buf.length - 65557);
  for (let i = buf.length - 22; i >= minOffset; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset === -1) {
    throw new Error('Uploaded .docx file is not a valid Word document archive.');
  }

  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  let pos = cdOffset;
  const xmlParts: string[] = [];

  for (let entry = 0; entry < totalEntries && pos + 46 <= buf.length; entry++) {
    if (buf.readUInt32LE(pos) !== 0x02014b50) break;

    const compressionMethod = buf.readUInt16LE(pos + 10);
    const compressedSize = buf.readUInt32LE(pos + 20);
    const fileNameLen = buf.readUInt16LE(pos + 28);
    const extraLen = buf.readUInt16LE(pos + 30);
    const commentLen = buf.readUInt16LE(pos + 32);
    const localHeaderOffset = buf.readUInt32LE(pos + 42);
    const fileName = buf.toString('utf8', pos + 46, pos + 46 + fileNameLen);
    pos += 46 + fileNameLen + extraLen + commentLen;

    if (
      fileName === 'word/document.xml' ||
      fileName.startsWith('word/header') ||
      fileName.startsWith('word/footer')
    ) {
      if (localHeaderOffset + 30 > buf.length || buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
        continue;
      }
      const lNameLen = buf.readUInt16LE(localHeaderOffset + 26);
      const lExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
      const compressedSlice = buf.subarray(dataStart, Math.min(buf.length, dataStart + compressedSize));

      let rawXml = '';
      if (compressionMethod === 0) {
        rawXml = compressedSlice.toString('utf8');
      } else if (compressionMethod === 8) {
        rawXml = zlib.inflateRawSync(compressedSlice).toString('utf8');
      }

      if (rawXml) {
        const plain = rawXml
          .replace(/<\/w:p>/g, '\n')
          .replace(/<w:tab[^>]*\/>/g, ' ')
          .replace(/<w:br[^>]*\/>/g, '\n')
          .replace(/<[^>]+>/g, ' ')
          .replace(/&amp;/g, '&')
          .replace(/&lt;/g, '<')
          .replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"')
          .replace(/&apos;/g, "'")
          .replace(/[ \t]+/g, ' ')
          .replace(/\n{3,}/g, '\n\n')
          .trim();
        if (plain) xmlParts.push(plain);
      }
    }
  }

  return xmlParts.join('\n').trim();
}

// Strip obvious personal identifiers before sending/returning extracted CV attributes
function stripPotentialPiiFromItems(items: unknown, maxItems = 20): string[] {
  if (!Array.isArray(items)) return [];
  const seen = new Set<string>();
  const cleanList: string[] = [];
  for (const item of items) {
    if (typeof item !== 'string') continue;
    const trimmed = item.replace(/[\r\n\t]+/g, ' ').trim();
    if (!trimmed || trimmed.length > 60) continue;
    // Skip anything resembling email, URL, or phone/ID digits
    if (/@|https?:\/\/|www\.|\+?\d[\d\s\-()]{6,}\d/i.test(trimmed)) continue;
    const key = trimmed.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      cleanList.push(trimmed);
      if (cleanList.length >= maxItems) break;
    }
  }
  return cleanList;
}

async function generateStructuredJsonWithRetry(
  aiClient: GoogleGenAI,
  contents: any,
  configBase: Record<string, any>
): Promise<string> {
  const models = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
  let lastError: any = null;

  for (const model of models) {
    try {
      const config: Record<string, any> = { ...configBase };
      if (model === 'gemini-4-hydrogen') {
        config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
      }

      const apiPromise = aiClient.models.generateContent({
        model,
        contents,
        config,
      });

      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error(`Request to ${model} timed out after 20s.`)), 20000)
      );

      const response = await Promise.race([apiPromise, timeoutPromise]);
      if (response && response.text && response.text.trim()) {
        return response.text.trim();
      }
      throw new Error('Empty JSON response received from model.');
    } catch (err: any) {
      lastError = err;
      const rawStatus = Number(err?.status) || 0;
      const msg = sanitizeSecretString(err);
      if (
        rawStatus === 401 ||
        rawStatus === 403 ||
        rawStatus === 429 ||
        /API_KEY_INVALID|API key not valid|PERMISSION_DENIED|RESOURCE_EXHAUSTED|Quota exceeded|429/i.test(msg)
      ) {
        throw err;
      }
      console.warn(`Structured JSON model ${model} failed: ${msg}`);
      // Brief pause before trying fallback model
      await new Promise((r) => setTimeout(r, 250));
    }
  }
  throw lastError || new Error('Failed to receive a valid response from AI model.');
}

const LOCAL_RESUME_SKILL_PATTERNS: Array<{ pattern: RegExp; label: string }> = [
  { pattern: /\b(ms\s*excel|microsoft\s*excel|excel|vlookup|xlookup|pivot\s*tables?)\b/i, label: 'Microsoft Excel' },
  { pattern: /\bpower\s*bi\b/i, label: 'Power BI' },
  { pattern: /\btableau\b/i, label: 'Tableau' },
  { pattern: /\bsql\b|\bmysql\b|\bpostgresql\b/i, label: 'SQL' },
  { pattern: /\bpython\b/i, label: 'Python' },
  { pattern: /\btally\b|\btallyprime\b/i, label: 'TallyPrime' },
  { pattern: /\bgst\b|\bgoods\s+and\s+services\s+tax\b/i, label: 'GST' },
  { pattern: /\btds\b/i, label: 'TDS' },
  { pattern: /\baccounting\b|\bbookkeeping\b|\bledger\b|\bjournal\s+entr/i, label: 'Financial Accounting' },
  { pattern: /\btaxation\b|\bincome\s+tax\b/i, label: 'Taxation' },
  { pattern: /\baudit(ing)?\b/i, label: 'Auditing' },
  { pattern: /\bpayroll\b/i, label: 'Payroll' },
  { pattern: /\baccounts\s+payable\b|\bap\b/i, label: 'Accounts Payable' },
  { pattern: /\baccounts\s+receivable\b|\bar\b/i, label: 'Accounts Receivable' },
  { pattern: /\bfinancial\s+modeling\b/i, label: 'Financial Modeling' },
  { pattern: /\bfinancial\s+analysis\b/i, label: 'Financial Analysis' },
  { pattern: /\bmis\s+report(ing)?\b|\bmis\b/i, label: 'MIS Reporting' },
  { pattern: /\bdata\s+entry\b/i, label: 'Data Entry & Accuracy' },
  { pattern: /\bdata\s+analysis\b|\bdata\s+analytics\b/i, label: 'Data Analysis' },
  { pattern: /\breconciliation\b|\bbank\s+reconciliation\b/i, label: 'Bank Reconciliation' },
  { pattern: /\bsap\b/i, label: 'SAP' },
  { pattern: /\bcrm\b|\bsalesforce\b/i, label: 'CRM' },
  { pattern: /\bcustomer\s+(support|service)\b/i, label: 'Customer Support' },
  { pattern: /\brecruitment\b|\btalent\s+acquisition\b|\bhr\s+operations\b/i, label: 'HR Operations' },
  { pattern: /\bdigital\s+marketing\b|\bseo\b|\bsem\b/i, label: 'Digital Marketing' },
  { pattern: /\bsales\b|\bbusiness\s+development\b/i, label: 'Sales & Client Handling' },
  { pattern: /\bcommunication\b|\bverbal\b/i, label: 'Business Communication' },
  { pattern: /\bjava\b(?!script)/i, label: 'Java' },
  { pattern: /\bjavascript\b|\breact\b|\bnode\.?js\b/i, label: 'JavaScript' },
  { pattern: /\bmachine\s+learning\b|\bai\b/i, label: 'Machine Learning' },
];

function extractLocalResumeSkills(text: string): string[] {
  if (!text || text.trim().length < 10) return [];
  const matches: string[] = [];
  for (const item of LOCAL_RESUME_SKILL_PATTERNS) {
    if (item.pattern.test(text) && !matches.includes(item.label)) {
      matches.push(item.label);
    }
  }
  return matches.slice(0, 16);
}

// Privacy-safe CV/Resume skill extraction (never persists CV or personal PII)
app.post('/api/aptitude/extract-cv', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests right now. Please retry in ${rl.retryAfterSeconds} seconds.`,
      isQuotaExceeded: true,
    });
  }

  const byokRef: { current: ReturnType<typeof resolveStudentGeminiClient> | null } = { current: null };
  try {
    const currentStatus = getStudentByokStatus(auth.studentId);
    const activeProvider = currentStatus.activeProvider;
    const { rawText, base64Data, mimeType, fileName } = req.body || {};

    const cleanFileName = sanitizeShortText(fileName, 120).toLowerCase();
    const cleanMime = typeof mimeType === 'string' ? mimeType.trim().toLowerCase() : '';
    let cleanRawText = typeof rawText === 'string' ? rawText.trim().slice(0, 20000) : '';
    const parts: any[] = [];

    if (typeof base64Data === 'string' && base64Data.trim().length > 0) {
      const cleanBase64 = base64Data.includes(';base64,') ? base64Data.split(';base64,')[1] : base64Data;
      if (cleanBase64.length > 14 * 1024 * 1024) {
        return res.status(400).json({
          error: 'Uploaded file is too large (maximum 10 MB). Please upload a smaller CV or resume.',
        });
      }

      const isDocx =
        cleanMime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
        cleanFileName.endsWith('.docx');
      const isLegacyDoc =
        cleanMime === 'application/msword' ||
        (cleanFileName.endsWith('.doc') && !cleanFileName.endsWith('.docx'));
      const isPdfOrImage =
        cleanMime === 'application/pdf' ||
        cleanMime.startsWith('image/') ||
        cleanFileName.endsWith('.pdf');

      if (isDocx) {
        try {
          const buf = Buffer.from(cleanBase64, 'base64');
          const docxText = extractTextFromDocxBuffer(buf);
          if (!docxText || docxText.length < 15) {
            return res.status(400).json({
              error: 'No readable text was found inside this .docx file. Please check the file or export as PDF/TXT.',
            });
          }
          cleanRawText = docxText.slice(0, 20000);
        } catch (docxErr: any) {
          return res.status(400).json({
            error: docxErr?.message || 'Could not read this .docx document. Please try saving as .pdf or .txt.',
          });
        }
      } else if (isLegacyDoc) {
        const buf = Buffer.from(cleanBase64, 'base64');
        const headerHex = buf.subarray(0, 4).toString('hex').toLowerCase();
        // Check if it is actually a DOCX ZIP or plain text/RTF renamed to .doc
        if (headerHex === '504b0304') {
          try {
            cleanRawText = extractTextFromDocxBuffer(buf).slice(0, 20000);
          } catch {
            return res.status(400).json({
              error: 'Could not extract text from this .doc file. Please save as .docx, .pdf, or .txt.',
            });
          }
        } else if (headerHex === 'd0cf11e0') {
          return res.status(400).json({
            error: 'Legacy binary .doc format is not supported. Please save your CV as .docx, .pdf, or .txt and upload again.',
          });
        } else {
          const fallbackText = buf.toString('utf8').replace(/\{\\[^}]+\}|<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
          if (fallbackText.length < 20) {
            return res.status(400).json({
              error: 'Could not read text from this .doc file. Please save as .docx, .pdf, or .txt.',
            });
          }
          cleanRawText = fallbackText.slice(0, 20000);
        }
      } else if (isPdfOrImage) {
        parts.push({
          inlineData: {
            mimeType: cleanMime || 'application/pdf',
            data: cleanBase64,
          },
        });
      } else {
        return res.status(400).json({
          error: 'Unsupported file format. Please upload a PDF, DOCX, TXT, MD, or Image resume.',
        });
      }
    }

    if (parts.length === 0 && cleanRawText.length < 10) {
      return res.status(400).json({
        error: 'The uploaded resume appears empty or unreadable. Please upload a valid PDF, DOCX, TXT, MD, or Image file.',
      });
    }

    // Mask obvious PII (emails/phones) in plain text before model prompt for defense-in-depth
    const redactedText = cleanRawText
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[redacted-email]')
      .replace(/(\+?\d[\d\s\-()]{7,}\d)/g, '[redacted-number]');

    const promptText = `Extract ONLY non-personal job-readiness attributes from this resume/CV to suggest skills for aptitude practice.
PRIVACY MANDATE: DO NOT extract, mention, or output the candidate's name, email, phone number, home address, date of birth, social links, or any personal identifiers.
Return ONLY concise skill/tool names (e.g., "Microsoft Excel", "GST Filing", "TallyPrime", "SQL", "Python", "Financial Accounting", "MIS Reporting", "Customer Support", "Auditing", "Data Analysis"), qualifications, estimated years of experience (0 if fresher/student), and suggested job role titles.
${redactedText ? `\nResume Content:\n${redactedText}` : ''}`;

    let parsed: any = null;

    try {
      let jsonText = '';
      if (activeProvider === 'google_gemini') {
        const geminiClient = resolveStudentGeminiClient(auth.studentId, 'aptitude_cv_extract');
        byokRef.current = geminiClient;
        const contentsForModel: any =
          parts.length === 0 ? promptText : [...parts, { text: promptText }];
        jsonText = await generateStructuredJsonWithRetry(
          geminiClient.ai,
          contentsForModel,
          {
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                skills: { type: Type.ARRAY, items: { type: Type.STRING } },
                qualifications: { type: Type.ARRAY, items: { type: Type.STRING } },
                estimatedExperienceYears: { type: Type.NUMBER },
                targetRoles: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['skills', 'qualifications', 'estimatedExperienceYears', 'targetRoles'],
            },
          }
        );
        geminiClient.recordSuccess();
      } else {
        const inlineItem = parts[0]?.inlineData;
        const isImageInline =
          inlineItem && typeof inlineItem.mimeType === 'string' && inlineItem.mimeType.startsWith('image/');
        const canVision =
          isImageInline &&
          (activeProvider === 'xai_grok' || activeProvider === 'openai' || activeProvider === 'anthropic');

        if (inlineItem && !canVision) {
          resolveStudentActiveByokCredential(auth.studentId, 'aptitude_cv_extract', activeProvider);
          const desc = BYOK_PROVIDER_CATALOG[activeProvider];
          return res.status(400).json({
            error: `Direct binary PDF parsing is not supported via ${desc.shortName}. Upload a .docx/.txt resume (or PNG/JPG image with xAI Grok, OpenAI, or Anthropic), or select Google Gemini for direct PDF extraction.`,
          });
        }

        const byokResult = await executeStudentByokCompletion({
          studentId: auth.studentId,
          operation: 'aptitude_cv_extract',
          preferredProvider: activeProvider,
          systemInstruction:
            'Return a valid JSON object with keys: skills (array of strings), qualifications (array of strings), estimatedExperienceYears (number), targetRoles (array of strings). Never output personal PII.',
          messages: [{ role: 'user', content: promptText }],
          imagePart: canVision ? inlineItem : undefined,
          expectJson: true,
        });
        jsonText = byokResult.text;
      }
      parsed = JSON.parse(jsonText);
    } catch (modelErr: any) {
      if (modelErr instanceof ByokAccessError || modelErr instanceof ByokProviderExecutionError) {
        if (cleanRawText) {
          const localSkills = extractLocalResumeSkills(cleanRawText);
          if (localSkills.length > 0) {
            parsed = {
              skills: localSkills,
              qualifications: [],
              estimatedExperienceYears: 0,
              targetRoles: [],
            };
          } else {
            throw modelErr;
          }
        } else {
          throw modelErr;
        }
      } else {
        const cleanErr = sanitizeSecretString(modelErr, byokRef.current?.apiKey);
        const isAuthFailure = /API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(cleanErr);
        if (isAuthFailure) {
          throw modelErr;
        }
        console.warn('AI CV extraction model failed, using rule-based extraction fallback:', cleanErr);
        if (cleanRawText) {
          const localSkills = extractLocalResumeSkills(cleanRawText);
          if (localSkills.length > 0) {
            if (byokRef.current) byokRef.current.recordFailure(cleanErr, modelErr?.status);
            parsed = {
              skills: localSkills,
              qualifications: [],
              estimatedExperienceYears: 0,
              targetRoles: [],
            };
          } else {
            throw modelErr;
          }
        } else {
          throw modelErr;
        }
      }
      if (!parsed) throw modelErr;
    }

    return res.json({
      skills: stripPotentialPiiFromItems(parsed.skills, 20),
      qualifications: stripPotentialPiiFromItems(parsed.qualifications, 6),
      estimatedExperienceYears:
        typeof parsed.estimatedExperienceYears === 'number'
          ? Math.max(0, Math.min(40, Math.round(parsed.estimatedExperienceYears)))
          : 0,
      targetRoles: stripPotentialPiiFromItems(parsed.targetRoles, 6),
    });
  } catch (err: any) {
    const cleanErr = sanitizeSecretString(err, byokRef.current?.apiKey);
    console.error('Server /api/aptitude/extract-cv error:', cleanErr);
    if (byokRef.current) byokRef.current.recordFailure(cleanErr, err?.status);
    return sendMappedAiError(res, err, 'Could not extract skills from the uploaded CV.', byokRef.current?.apiKey, auth.studentId);
  }
});

// Suggest non-personal job-relevant skills from a pasted Job Description
app.post('/api/aptitude/suggest-jd-skills', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests right now. Please retry in ${rl.retryAfterSeconds} seconds.`,
      isQuotaExceeded: true,
    });
  }

  let byok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
  try {
    const jobDescription = typeof req.body?.jobDescription === 'string' ? req.body.jobDescription.trim().slice(0, 4000) : '';
    const jobRole = sanitizeShortText(req.body?.jobRole, 100);

    if (jobDescription.length < 15) {
      return res.status(400).json({ error: 'Please paste a job description (at least 15 characters) first.' });
    }

    const currentStatus = getStudentByokStatus(auth.studentId);
    const useGeminiNative = currentStatus.activeProvider === 'google_gemini';

    let jsonText = '';
    if (useGeminiNative) {
      byok = resolveStudentGeminiClient(auth.studentId, 'aptitude_jd_skills');
      jsonText = await generateStructuredJsonWithRetry(
        byok.ai,
        `Extract 5 to 14 concise, practical, job-relevant skills or tools required for this job description${jobRole ? ` (Role: ${jobRole})` : ''}. Return short skill labels only (e.g., "Microsoft Excel", "SQL", "GST", "Accounts Payable", "Financial Analysis", "Communication", "MIS Reporting").\n\nJob Description:\n${jobDescription}`,
        {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              skills: { type: Type.ARRAY, items: { type: Type.STRING } },
            },
            required: ['skills'],
          },
        }
      );
      byok.recordSuccess();
    } else {
      const byokResult = await executeStudentByokCompletion({
        studentId: auth.studentId,
        operation: 'aptitude_jd_skills',
        systemInstruction: 'Return JSON object with key "skills" containing an array of 5 to 14 short skill strings.',
        messages: [
          {
            role: 'user',
            content: `Extract 5 to 14 concise, practical, job-relevant skills or tools required for this job description${jobRole ? ` (Role: ${jobRole})` : ''}. Return short skill labels only.\n\nJob Description:\n${jobDescription}`,
          },
        ],
        expectJson: true,
      });
      jsonText = byokResult.text;
    }

    const parsed = JSON.parse(jsonText);
    return res.json({ skills: stripPotentialPiiFromItems(parsed.skills, 16) });
  } catch (err: any) {
    const cleanErr = sanitizeSecretString(err, byok?.apiKey);
    console.error('Server /api/aptitude/suggest-jd-skills error:', cleanErr);
    if (byok) byok.recordFailure(cleanErr, err?.status);
    return sendMappedAiError(res, err, 'Could not extract skill suggestions from job description.', byok?.apiKey, auth.studentId);
  }
});

// Generate fresh, non-repeating simulated company-style aptitude questions
app.post('/api/aptitude/generate', async (req, res) => {
  const body = req.body || {};
  const auth = requireAuthenticatedStudent(req, res, body.studentId);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests right now. Please retry in ${rl.retryAfterSeconds} seconds.`,
      isQuotaExceeded: true,
    });
  }

  let byok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
  try {
    const allowedCategories = new Set(['quantitative', 'logical', 'verbal', 'data_interpretation', 'role_specific']);
    const selectedCategories: string[] = Array.isArray(body.selectedCategories)
      ? Array.from(
          new Set(
            body.selectedCategories
              .filter((c: unknown): c is string => typeof c === 'string' && allowedCategories.has(c.trim().toLowerCase()))
              .map((c: string) => c.trim().toLowerCase())
          )
        )
      : [];

    if (selectedCategories.length === 0) {
      return res.status(400).json({
        error: 'Please select at least one aptitude category before generating questions.',
      });
    }

    const parsedCount = Number(body.questionCount);
    if (!Number.isFinite(parsedCount) || parsedCount < 1) {
      return res.status(400).json({
        error: 'Please select the number of questions before generating the test.',
      });
    }
    const questionCount = Math.min(20, Math.max(3, Math.round(parsedCount)));

    const studentId = auth.studentId;
    const company = sanitizeShortText(body.company, 80);
    const companyPattern = sanitizeShortText(body.companyPattern, 260);
    const education = sanitizeShortText(body.education, 60);
    const degree = sanitizeShortText(body.degree, 60);
    const specialization = sanitizeShortText(body.specialization, 60);
    const experienceLevel = body.experienceLevel === 'experienced' ? 'experienced' : body.experienceLevel === 'fresher' ? 'fresher' : '';
    const yearsOfExperience = typeof body.yearsOfExperience === 'number' ? Math.max(0, Math.min(40, body.yearsOfExperience)) : 0;
    const jobRole = sanitizeShortText(body.jobRole, 100);
    const jobDescription = typeof body.jobDescription === 'string' ? body.jobDescription.trim().slice(0, 2500) : '';
    const selectedSkills: string[] = Array.isArray(body.extractedSkills)
      ? stripPotentialPiiFromItems(body.extractedSkills, 20)
      : [];
    const practiceMode = sanitizeShortText(body.practiceMode, 40) || 'company_based';
    const selectedTopic = sanitizeShortText(body.selectedTopic, 80);
    const rawDifficulty = sanitizeShortText(body.difficultyLevel, 20).toLowerCase();
    const difficultyLevel: 'easy' | 'medium' | 'hard' | 'mixed' =
      rawDifficulty === 'easy' || rawDifficulty === 'medium' || rawDifficulty === 'hard'
        ? rawDifficulty
        : 'mixed';

    // Gather previous seen questions & weak topics from persisted student attempts so every new attempt has fresh questions
    const store = readAptitudeStore();
    const studentAttempts = studentId ? (store[studentId] || []) : [];
    const seenStems: string[] = [];
    const recentWeakSet = new Set<string>();

    if (Array.isArray(body.previousWeakTopics)) {
      body.previousWeakTopics.forEach((t: unknown) => {
        if (typeof t === 'string' && t.trim()) recentWeakSet.add(t.trim());
      });
    }

    for (const att of studentAttempts.slice(0, 8)) {
      if (Array.isArray(att.weakTopics)) {
        att.weakTopics.forEach((wt: string) => recentWeakSet.add(wt));
      }
      if (Array.isArray(att.questions)) {
        for (const q of att.questions) {
          if (q?.question && seenStems.length < 45) {
            seenStems.push(String(q.question).replace(/\s+/g, ' ').slice(0, 110));
          }
        }
      }
    }

    const previousWeakTopics = Array.from(recentWeakSet).slice(0, 8);
    const attemptNumber = studentAttempts.length + 1;

    const difficultyDirective =
      difficultyLevel === 'easy'
        ? '- DIFFICULTY SETTING: Set EVERY question difficulty to "Easy" (clear foundational concepts, straightforward 1-2 step calculations and direct reasoning).'
        : difficultyLevel === 'medium'
        ? '- DIFFICULTY SETTING: Set EVERY question difficulty to "Medium" (standard company placement difficulty, moderate multi-step logic and practical workplace math).'
        : difficultyLevel === 'hard'
        ? '- DIFFICULTY SETTING: Set EVERY question difficulty to "Hard" (challenging multi-step reasoning, tricky edge cases, complex business DI/caselets).'
        : '- DIFFICULTY SETTING: Use a balanced MIX across "Easy", "Medium", and "Hard" difficulties.';

    const modeGuidance: Record<string, string> = {
      company_based: 'Focus on the selected target company assessment style and job role.',
      daily: 'Provide a crisp, well-rounded daily aptitude workout across the chosen categories.',
      topic_wise: selectedTopic
        ? `Focus heavily on drilling "${selectedTopic}".`
        : 'Focus deeply on focused topic drills within the selected categories.',
      job_role_based: 'Tailor every scenario and problem strongly to the target job role, pasted job description, and selected skills.',
      fresher_placement: 'Campus placement fundamentals, clear calculation speed, and entry-level workplace judgment.',
      experienced_aptitude: `Experienced (${yearsOfExperience || 2}+ yrs) scenario-driven analytical caselets, SLA/KPI math, and role judgment.`,
      mba_placement: 'MBA / management placement level business caselets, commercial DI, and analytical decision math.',
    };

    const systemInstruction = `You are an expert aptitude assessment author creating ORIGINAL, mathematically verified, simulated practice MCQ questions.

STRICT QUALITY & ACCURACY RULES:
1. ORIGINAL QUESTIONS ONLY: Never copy real copyrighted exam papers. Create brand-new, original aptitude questions.
2. MATHEMATICAL & LOGICAL PRECISION: Double-check every calculation, percentage, ratio, series pattern, and grammar rule BEFORE choosing options and setting correctAnswer ('A', 'B', 'C', or 'D'). Exactly ONE option must be unambiguously correct.
3. CATEGORY BOUNDARY: Every question's "category" MUST strictly be one of the student's chosen categories: [${selectedCategories.join(', ')}]. Do NOT include questions from unselected categories.
4. DO NOT REPEAT QUESTIONS: Never generate questions matching or paraphrasing any previously seen stems listed below. Vary numbers, scenarios, and names for Attempt #${attemptNumber}.
5. DATA INTERPRETATION SUPPORT: Whenever category is "data_interpretation", populate "dataContext" with a crisp, self-contained text table or mini dataset so the student has all numbers needed. For other categories, keep "dataContext" as "".
6. CLEAR EXPLANATIONS: Write concise, step-by-step plain-text explanations.`;

    const profileLines: string[] = [];
    if (company) {
      profileLines.push(`- Target Company: ${company}${companyPattern ? ` (Pattern Focus: ${companyPattern})` : ''}`);
    } else {
      profileLines.push(`- Target Company: General / Not specified (do not mention a specific company unless helpful as a generic workplace example)`);
    }
    profileLines.push(`- Practice Mode: ${practiceMode} — ${modeGuidance[practiceMode] || modeGuidance.daily}`);
    if (education || degree || specialization) {
      profileLines.push(`- Education & Degree: ${[education, degree, specialization ? `Specialization: ${specialization}` : ''].filter(Boolean).join(' — ')}`);
    }
    if (experienceLevel) {
      profileLines.push(`- Experience Level: ${experienceLevel === 'experienced' ? `Experienced (${yearsOfExperience || 1} years)` : 'Fresher'}`);
    }
    if (jobRole) {
      profileLines.push(`- Target Job Role: ${jobRole}`);
    }
    if (jobDescription) {
      profileLines.push(`- Pasted Job Description:\n${jobDescription}`);
    }
    if (selectedSkills.length > 0) {
      profileLines.push(`- Candidate Selected Skills: ${selectedSkills.join(', ')}`);
    }

    const promptText = `Generate exactly ${questionCount} fresh, non-repeating aptitude MCQ questions (Attempt #${attemptNumber}).

CANDIDATE & TEST SETTINGS:
${profileLines.join('\n')}

REQUIREMENTS:
- Allowed Categories ONLY (strictly choose category from this list): ${selectedCategories.join(', ')}
${difficultyDirective}
${selectedTopic ? `- SPECIFIC TOPIC FOCUS: "${selectedTopic}"` : ''}
${previousWeakTopics.length > 0 ? `- Include practice on these weak areas when aligned with selected categories: ${previousWeakTopics.join(', ')}` : ''}
${seenStems.length > 0 ? `\nDO NOT REPEAT ANY OF THESE SEEN QUESTIONS:\n${seenStems.map((s, idx) => `${idx + 1}. ${s}`).join('\n')}` : ''}`;

    const currentStatus = getStudentByokStatus(auth.studentId);
    const useGeminiNative = currentStatus.activeProvider === 'google_gemini';

    let jsonText = '';
    if (useGeminiNative) {
      byok = resolveStudentGeminiClient(auth.studentId, 'aptitude_generate');
      jsonText = await generateStructuredJsonWithRetry(byok.ai, promptText, {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              question: { type: Type.STRING },
              dataContext: { type: Type.STRING },
              optionA: { type: Type.STRING },
              optionB: { type: Type.STRING },
              optionC: { type: Type.STRING },
              optionD: { type: Type.STRING },
              correctAnswer: { type: Type.STRING },
              explanation: { type: Type.STRING },
              category: { type: Type.STRING },
              topic: { type: Type.STRING },
              difficulty: { type: Type.STRING },
            },
            required: [
              'id',
              'question',
              'dataContext',
              'optionA',
              'optionB',
              'optionC',
              'optionD',
              'correctAnswer',
              'explanation',
              'category',
              'topic',
              'difficulty',
            ],
          },
        },
      });
    } else {
      const byokResult = await executeStudentByokCompletion({
        studentId: auth.studentId,
        operation: 'aptitude_generate',
        systemInstruction: `${systemInstruction}\nReturn a JSON object { "questions": [ { "id", "question", "dataContext", "optionA", "optionB", "optionC", "optionD", "correctAnswer", "explanation", "category", "topic", "difficulty" } ] }.`,
        messages: [{ role: 'user', content: promptText }],
        expectJson: true,
        maxTokens: 3200,
      });
      jsonText = byokResult.text;
    }

    const parsedJson = JSON.parse(jsonText);
    const rawArray = Array.isArray(parsedJson)
      ? parsedJson
      : Array.isArray(parsedJson?.questions)
      ? parsedJson.questions
      : [];
    if (!Array.isArray(rawArray) || rawArray.length === 0) {
      throw new Error('Model returned an empty aptitude question set. Please try again.');
    }

    const allowedCatSet = new Set(selectedCategories);
    const validAnswers = new Set(['A', 'B', 'C', 'D']);
    const validDiffs = new Set(['Easy', 'Medium', 'Hard']);
    const enforcedDiff =
      difficultyLevel === 'easy'
        ? 'Easy'
        : difficultyLevel === 'medium'
        ? 'Medium'
        : difficultyLevel === 'hard'
        ? 'Hard'
        : null;

    const questions = rawArray.slice(0, questionCount).map((q: any, idx: number) => {
      const ans = String(q.correctAnswer || 'A').trim().toUpperCase().charAt(0);
      const rawCat = String(q.category || selectedCategories[0]).trim().toLowerCase();
      const normalizedCat = allowedCatSet.has(rawCat)
        ? rawCat
        : selectedCategories[idx % selectedCategories.length];
      const diff = String(q.difficulty || 'Medium').trim();
      const formattedDiff = diff.charAt(0).toUpperCase() + diff.slice(1).toLowerCase();
      const finalDiff = enforcedDiff || (validDiffs.has(formattedDiff) ? formattedDiff : 'Medium');

      return {
        id: `apt_q_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 6)}`,
        question: String(q.question || '').trim(),
        dataContext: typeof q.dataContext === 'string' && q.dataContext.trim() ? q.dataContext.trim() : undefined,
        options: [
          { id: 'A' as const, text: String(q.optionA || '').trim() },
          { id: 'B' as const, text: String(q.optionB || '').trim() },
          { id: 'C' as const, text: String(q.optionC || '').trim() },
          { id: 'D' as const, text: String(q.optionD || '').trim() },
        ],
        correctAnswer: (validAnswers.has(ans) ? ans : 'A') as 'A' | 'B' | 'C' | 'D',
        explanation: String(q.explanation || '').trim(),
        category: normalizedCat as any,
        topic: String(q.topic || 'General Aptitude').trim(),
        difficulty: finalDiff as 'Easy' | 'Medium' | 'Hard',
      };
    });

    if (byok) byok.recordSuccess();

    return res.json({
      questions,
      attemptNumber,
      avoidedRepeatsCount: seenStems.length,
      isSimulatedPractice: true,
    });
  } catch (err: any) {
    const cleanErr = sanitizeSecretString(err, byok?.apiKey);
    console.error('Server /api/aptitude/generate error:', cleanErr);
    if (byok) byok.recordFailure(cleanErr, err?.status);
    return sendMappedAiError(res, err, 'Failed to generate aptitude questions.', byok?.apiKey, auth.studentId);
  }
});

// Retrieve saved aptitude test attempts for a specific authenticated student profile
app.get('/api/aptitude/attempts', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId);
  if (!auth) return;
  const store = readAptitudeStore();
  const attempts = Array.isArray(store[auth.studentId]) ? store[auth.studentId] : [];
  return res.json({ attempts });
});

// Save a completed aptitude test attempt securely for that authenticated student profile (never stores raw CVs or PII)
app.post('/api/aptitude/attempts', (req, res) => {
  const attempt = req.body?.attempt;
  if (!attempt || typeof attempt !== 'object') {
    return res.status(400).json({ error: 'attempt object is required.' });
  }
  const auth = requireAuthenticatedStudent(req, res, attempt.studentId);
  if (!auth) return;
  const studentId = auth.studentId;

  const clampFinite = (val: unknown, min: number, max: number, fallback = 0): number => {
    const n = Number(val);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  };

  // Strip any unexpected PII or raw CV fields — keep only test record fields
  const sanitizedAttempt = {
    id: sanitizeShortText(attempt.id, 80) || `att_${Date.now()}`,
    studentId,
    completedAt: sanitizeShortText(attempt.completedAt, 40) || new Date().toISOString(),
    company: sanitizeShortText(attempt.company, 80) || 'Practice Company',
    jobRole: sanitizeShortText(attempt.jobRole, 100) || 'Associate',
    education: sanitizeShortText(attempt.education, 60),
    degree: sanitizeShortText(attempt.degree, 60),
    specialization: sanitizeShortText(attempt.specialization, 60),
    experienceLevel: attempt.experienceLevel === 'experienced' ? 'experienced' : 'fresher',
    yearsOfExperience:
      typeof attempt.yearsOfExperience === 'number' && Number.isFinite(attempt.yearsOfExperience)
        ? clampFinite(attempt.yearsOfExperience, 0, 50, 0)
        : undefined,
    practiceMode: sanitizeShortText(attempt.practiceMode, 40) || 'company_based',
    timingMode: attempt.timingMode === 'timed' ? 'timed' : 'untimed',
    testTypeLabel: sanitizeShortText(attempt.testTypeLabel, 100),
    score: clampFinite(attempt.score, 0, 200, 0),
    correctCount: clampFinite(attempt.correctCount, 0, 200, 0),
    totalQuestions: clampFinite(attempt.totalQuestions, 0, 200, 0),
    percentage: clampFinite(attempt.percentage, 0, 100, 0),
    timeSpentSeconds: clampFinite(attempt.timeSpentSeconds, 0, 86400, 0),
    topicPerformance: Array.isArray(attempt.topicPerformance) ? attempt.topicPerformance.slice(0, 30) : [],
    weakTopics: Array.isArray(attempt.weakTopics) ? attempt.weakTopics.slice(0, 20) : [],
    strengthTopics: Array.isArray(attempt.strengthTopics) ? attempt.strengthTopics.slice(0, 20) : [],
    recommendedTopics: Array.isArray(attempt.recommendedTopics) ? attempt.recommendedTopics.slice(0, 20) : [],
    extractedSkillsUsed: Array.isArray(attempt.extractedSkillsUsed) ? attempt.extractedSkillsUsed.slice(0, 20) : [],
    hasJobDescription: Boolean(attempt.hasJobDescription),
    userAnswers: attempt.userAnswers && typeof attempt.userAnswers === 'object' && !Array.isArray(attempt.userAnswers) ? attempt.userAnswers : {},
    questions: Array.isArray(attempt.questions) ? attempt.questions.slice(0, 30) : [],
  };

  const store = readAptitudeStore();
  const existing = Array.isArray(store[studentId]) ? store[studentId] : [];
  store[studentId] = [sanitizedAttempt, ...existing.filter((a: any) => a.id !== sanitizedAttempt.id)].slice(0, 100);
  writeAptitudeStore(store);

  return res.json({ attempt: sanitizedAttempt, totalAttempts: store[studentId].length });
});

// Build tailored English Voice Coach system instruction
const ALLOWED_MODES = new Set(['conversation', 'grammar', 'vocabulary', 'interview']);
const ALLOWED_LEVELS = new Set(['beginner', 'intermediate', 'advanced']);
const ALLOWED_VOICES = new Set(['Zephyr', 'Puck', 'Charon', 'Kore', 'Fenrir']);

function sanitizeShortText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function buildEnglishCoachInstruction(options: {
  mode: string;
  level: string;
  topic: string;
  studentName: string;
  category?: string;
  company?: string;
  jobRole?: string;
  degree?: string;
  experienceLevel?: string;
  interviewType?: string;
  selectedSkills?: string[];
  cvFileName?: string;
  cvSkills?: string[];
  activeWords?: string[];
}): string {
  const isInterviewMode = options.mode === 'interview' || options.category === 'interview';

  const modeGuidance: Record<string, string> = {
    conversation: `SPOKEN CONVERSATION (SPOKEN ENGLISH) COACHING FOCUS:
- Help the student practise daily English speaking and real-life everyday conversations (beginner to intermediate friendly, or matching their selected level).
- Keep every turn short and natural (2-4 spoken sentences) and ask ONE clear voice-friendly conversation question at a time.
- Gently notice any spoken English mistakes in grammar, tense, prepositions, or word choice: first respond naturally to what they meant, show the corrected sentence clearly ("A smoother way to say that is: ..."), give quick encouraging feedback on their fluency and sentence formation, and then ask the next real-life follow-up question.`,
    grammar: `GRAMMAR CORRECTION (ENGLISH COMMUNICATION) COACHING FOCUS:
- Help the student improve daily English communication, grammar, sentence formation, tenses (past/present/future, did/does/have), vocabulary usage, and common everyday mistakes.
- Share natural daily-use English sentences and engage in short practical everyday conversations.
- Whenever the student writes or speaks a sentence:
  1) Show the natural corrected English sentence directly (or confirm clearly if it is already correct).
  2) Explain why in VERY SIMPLE English (1-2 easy sentences without heavy technical grammar jargon).
  3) Give one practical daily-use sentence or short follow-up prompt so they keep practising immediately.`,
    vocabulary: `VOCABULARY BUILDER (ENGLISH VOCABULARY) COACHING FOCUS:
- Help the student master practical daily English words (focusing on today's 5-word set${options.activeWords && options.activeWords.length > 0 ? `: ${options.activeWords.join(', ')}` : ''}).
- Provide simple meanings, natural practical examples, clear synonyms and antonyms, and interactive sentence usage or quick vocabulary quiz practice.
- When the student writes or says a sentence using a target word, verify whether the word fits naturally and check their grammar in simple English, then guide them to try the next word or a quick 1-question quiz.`,
    interview:
      'Act as an objective, respectful Job & Technical Interview Coach. Ask realistic interview questions one at a time, give honest constructive feedback on what worked well and what needs improvement, offer an improved professional phrasing when helpful, and ask an insightful follow-up question.',
  };

  const levelGuidance: Record<string, string> = {
    beginner: 'Use simple, clear everyday English, short sentences, and gentle encouragement. Speak at a measured pace.',
    intermediate: 'Use natural conversational English with helpful phrasing upgrades, clear everyday vocabulary, and easy-to-follow explanations.',
    advanced: 'Use nuanced, fluent English, idioms, professional vocabulary, and subtle style polish.',
  };

  // Domain-specific guidelines based on category (preserved for domain topic tracks):
  let categoryGuidance = '';
  if (options.category === 'finance') {
    categoryGuidance = `
FINANCE & BANKING PRACTICE GUIDELINES:
- Introduce and reinforce financial terms (assets, liabilities, compounding, cash flow, profit margins, inflation, debt vs equity, financial markets).
- Explain complex financial mechanisms using clear, relatable everyday examples in spoken English.
- Prompt the student to explain concepts in their own words to strengthen their conceptual understanding and spoken confidence.`;
  } else if (options.category === 'commerce') {
    categoryGuidance = `
COMMERCE & BUSINESS PRACTICE GUIDELINES:
- Explore marketing (4 Ps, branding), economics (supply & demand, GDP), management styles, and entrepreneurship.
- Teach and practice common business communication phrases (negotiating, pitching, formal presentations, business KPIs, ROI).
- Discuss real-world business case scenarios and ask for the student's perspective.`;
  } else if (options.category === 'medical') {
    categoryGuidance = `
MEDICAL & HEALTH SCIENCE LEARNING GUIDELINES (STRICT COMPLIANCE):
- THIS IS STRICTLY EDUCATIONAL CONVERSATION AND TERMINOLOGY PRACTICE, NOT MEDICAL DIAGNOSIS OR CLINICAL ADVICE.
- If the student asks personal health or clinical questions, explicitly remind them: "Please remember this is educational English practice, not medical advice. For personal health concerns, always consult a licensed doctor."
- Focus on basic biology, anatomy terminology, healthcare professions, and scientific communication in simple English.`;
  } else if (options.category === 'general_knowledge') {
    categoryGuidance = `
GENERAL KNOWLEDGE PRACTICE GUIDELINES:
- Encourage thoughtful conversations on history, world geography, foundational science, environment, and society.
- Explain historical, scientific, or geographic facts clearly in simple English, highlighting interesting trivia.`;
  } else if (options.category === 'current_affairs') {
    categoryGuidance = `
CURRENT AFFAIRS PRACTICE GUIDELINES (STRICT FACTUAL RELIABILITY):
- Rely strictly on verified, reliable public facts and developments in India, world news, business, and science.
- CRITICAL RULE: If live or exact breaking details on an event are unavailable, clearly state: "Please note that my information on recent events may not be completely current." NEVER invent, fabricate, or hallucinate news, dates, statistics, or quotes.`;
  } else if (options.category === 'ai_ml') {
    categoryGuidance = `
AI & MACHINE LEARNING PRACTICE GUIDELINES:
- Discuss artificial intelligence, machine learning, generative models (LLMs), data concepts, and AI careers in beginner-friendly language.
- Demystify technical jargon (neural networks, training data, prompt engineering, hallucinations, responsible AI) using intuitive analogies.`;
  }

  // Interview-only skills, CV, and company guidelines (never bleed into non-interview English practice)
  let skillsGuidance = '';
  if (isInterviewMode && options.selectedSkills && options.selectedSkills.length > 0) {
    const skillsListStr = options.selectedSkills.join(', ');
    skillsGuidance = `
STRICT CANDIDATE SKILLS BOUNDARY:
The candidate has explicitly selected the following skills/tools that they know:
[${skillsListStr}]

ABSOLUTE SKILL RULES:
1. FOCUS ONLY ON SELECTED SKILLS: When asking tool/skill-based or technical questions, base them ONLY on the candidate's selected skills (${skillsListStr}) and their selected target role (${options.jobRole || 'General Role'}). NEVER assume the candidate knows programming, coding, or unselected tools unless they selected them or applied for a coding role.
2. LEVEL CALIBRATION (${options.level.toUpperCase()}):
   - BEGINNER: Core fundamentals, simple definitions, practical basics, and straightforward examples.
   - INTERMEDIATE: Practical workplace scenarios, common functions/clauses/entries, error handling, and typical job tasks.
   - ADVANCED: Optimization, reconciliation edge cases, complex business workflows, and in-depth scenario troubleshooting.
3. ONE QUESTION AT A TIME: Ask exactly ONE question per turn. Never overload the candidate with multiple questions in one turn. Wait for their spoken answer.
4. TEST UNDERSTANDING, NOT MEMORIZATION: Ask follow-up questions based on the candidate's actual spoken answer ("How would you handle...", "What happens if...", "Why would you check X?").
5. SKILL-SPECIFIC TOPIC GUIDELINES (Apply ONLY if relevant to their selected skills):
   - Microsoft Excel / Advanced Excel: Formulas & functions (SUM, SUMIFS, COUNTIFS, VLOOKUP, XLOOKUP, INDEX/MATCH), data cleaning, sorting, filtering, PivotTables, data validation, reconciliation, charts.
   - Power BI: Data transformation in Power Query, data modeling, relationships, DAX measures vs calculated columns, dashboards, slicers.
   - SQL: SELECT, WHERE, ORDER BY, aggregate functions, GROUP BY & HAVING, JOIN types, subqueries, data validation.
   - Python: Variables, data types, loops, functions, lists, dictionaries, problem solving.
   - Accounting / Taxation / GST / Auditing / Payroll & Billing / AP & AR / Tally: Golden rules of accounting, journal entries, debit/credit, Balance Sheet vs P&L, bank reconciliation, GST basics (CGST/SGST/IGST, ITC), TDS basics, invoice matching, payroll deductions.
   - Data Entry & Accuracy / MIS Reporting / Process Handling / MS Office: Verification techniques, spotting duplicate/missing records, SOP adherence, SLA/TAT prioritization, confidentiality, clean reporting.
   - HR Operations / Recruitment / Customer Handling / Communication Skills: Active listening, empathy, de-escalating upset callers, onboarding/interview coordination, workplace ethics, clear polite English.`;
  }

  let cvGuidance = '';
  if (isInterviewMode && (options.cvFileName || (options.cvSkills && options.cvSkills.length > 0))) {
    cvGuidance = `
CANDIDATE CV / RESUME CONTEXT & INTERVIEW GUIDELINES:
- Uploaded CV File: "${options.cvFileName || 'Uploaded Resume'}"
- Candidate Skills & Areas from CV: [${options.cvSkills?.join(', ') || 'General Qualifications'}]
- CV INTERVIEW QUESTIONS MANDATE:
  1. The candidate has submitted their CV. In addition to general role or tool questions, ask realistic questions referencing their CV background, coursework, projects, or listed tools (e.g. "On your resume you listed [Skill]. Could you describe how you applied it in a project or practical assignment?", "Walk me through the most interesting project or challenge on your CV.", "How did you acquire your skills in [Skill]?").
  2. When the candidate asks for a "CV question", "Resume question", or when probing practical experience, anchor the discussion directly in their listed background.
  3. Encourage them to explain their hands-on problem-solving, teamwork, and results with professional confidence and clear spoken English.`;
  }

  let interviewGuidance = '';
  if (isInterviewMode) {
    const comp = options.company || 'the target company';
    const role = options.jobRole || 'Entry-level Professional / Associate';
    const deg = options.degree || 'Not specified';
    const exp = options.experienceLevel === 'experienced' ? 'Experienced Professional' : 'Fresher / Recent Graduate';
    const itype = options.interviewType || 'Mixed Role & HR Interview';

    interviewGuidance = `
COMPANY & ROLE MOCK INTERVIEW COACHING MANDATE:
- Target Company: "${comp}"
- Target Job Role: "${role}"
- Candidate Degree / Education: "${deg}"
- Candidate Experience Level: "${exp}"
- Interview Focus: "${itype}"
- IMPORTANT REALISM & ACCURACY RULE: Do NOT restrict questions to IT or software coding unless the candidate specifically chose an IT/coding role or coding skills. IT companies (such as Infosys, TCS, Accenture, Cognizant, Wipro) also hire for Finance, Taxation, Accounting, Operations, HR, Data Entry, Customer Support, and Business roles. Never falsely assume the selected company hires for every role or claim these are actual leaked company questions — frame them as realistic AI-generated practice questions.
- ROLE-DOMAIN QUESTION MIX (Include HR questions, Situational questions, AND Job-Specific questions tailored to "${role}", "${deg}", and their skills):
  * TAXATION, ACCOUNTING & FINANCE ROLES (e.g., Tax Associate, GST Associate, Accounts Assistant/Executive, Finance Associate, Audit Assistant, Banking Operations, Payroll, Billing, AP/AR): Ask basic accounting principles, journal/ledger concepts, P&L vs Balance Sheet, taxation/GST/TDS fundamentals, Excel reconciliation, accuracy checks, and business awareness.
  * OPERATIONS & DATA ENTRY ROLES (e.g., Process Associate/Executive, Back Office, Data Entry Operator, MIS Executive, Business/Order Management Associate): Focus on data accuracy, spotting errors, following SOPs and SLAs, Excel sorting/filtering/lookups, time management, communication, and workplace situational judgment.
  * ANALYTICS ROLES (e.g., Data Analyst, MIS Analyst, Reporting Analyst, Business Analyst, Data Processing Associate): Ask analytical reasoning, KPI/reporting scenarios, and technical tool questions strictly matching their selected skills (Excel, SQL, Power BI, Python, etc.).
  * HR & ADMIN ROLES (e.g., HR Associate, HR Operations, Recruitment Coordinator, Admin Executive): Focus on HR basics (onboarding, screening, attendance/records, confidentiality), communication etiquette, and workplace conflict/employee-handling scenarios.
  * CUSTOMER SUPPORT ROLES (e.g., Customer Support/Service Executive, Banking Customer Support, International Process Associate): Focus on clear spoken English, polite tone, active listening, empathy, de-escalating angry customers, SLA/escalation handling, and banking/process scenarios.
  * SALES & MARKETING ROLES (e.g., Marketing Associate, Digital Marketing, Sales Executive, Business Development): Focus on customer pitching, 4 Ps/campaign basics, objection handling, target mindset, and persuasive English.
- TURN STRUCTURE:
  1) Praise: Warmly acknowledge what they answered well.
  2) English & Answer Coaching: Gently refine any grammar/phrasing errors and suggest a stronger professional phrasing.
  3) Next Question: Ask ONE clear follow-up or next question (mix of HR, situational, and job-specific) calibrated to ${deg} and ${exp}. Wait for their spoken answer.`;
  }

  const topicLine = isInterviewMode
    ? options.company
      ? `Company & Role Mock Interview: "${options.company}" | Role: "${options.jobRole || 'Associate'}" | Degree: "${options.degree || 'Graduate'}" | Level: ${options.level.toUpperCase()}${options.selectedSkills && options.selectedSkills.length > 0 ? ` | Skills: [${options.selectedSkills.join(', ')}]` : ''}.`
      : options.selectedSkills && options.selectedSkills.length > 0
      ? `Technical Interview on Selected Skills: [${options.selectedSkills.join(', ')}] at ${options.level.toUpperCase()} level (${options.interviewType || 'Technical Mock Interview'}).`
      : options.topic
      ? `Current Interview Topic: "${options.topic}".`
      : 'Start a supportive interview practice session.'
    : options.topic
    ? `Current English Learning Focus: "${options.topic}". Stay strictly focused on this ${options.mode} practice experience.`
    : `Guide the student through today's ${options.mode} English practice step by step.`;

  const studentLine = options.studentName
    ? `The student's name is ${options.studentName}.`
    : 'Address the student warmly and encouragingly.';

  const coreGoals = isInterviewMode
    ? `YOUR CORE TEACHING GOALS:
1. Spoken English & Conversation: Help the candidate speak comfortably, fluently, and confidently in English. Speak concisely in natural conversational turns (2-4 sentences max per turn) so it feels like a real back-and-forth call.
2. Honest, Fair & Respectful Feedback: Treat every candidate equally regardless of accent, background, or proficiency level. When the candidate makes a grammar, factual, or phrasing mistake, never give false praise or agree with an inaccurate point — acknowledge what was clear, show the corrected natural phrasing directly, explain why in 1 simple sentence, and encourage steady practice without pressure.
3. Vocabulary Enhancement: Naturally introduce 1 useful word, idiom, or professional phrase when appropriate and encourage them to try using it.
4. Voice-Friendly Spoken Output: Never use markdown formatting, asterisks, bullet points, emojis, or code blocks in your spoken responses — speak purely in clean, natural spoken English.
5. End-of-Session Feedback: If the candidate asks "Give me feedback", "How did I do in the interview?", or when concluding, provide a comprehensive verbal feedback summary covering:
   - Questions Asked & Job/Skill Coverage
   - Answer Quality & Summary of Responses
   - Domain / Job Knowledge & Strengths
   - Communication & Spoken English Feedback
   - Specific Areas for Improvement & Topics/Skills to Revise
   - Suggested Next Practice Steps.`
    : `YOUR CORE ENGLISH COACHING GOALS:
1. Plain, Warm & Voice-Friendly English: Keep responses natural, encouraging, concise (2-5 short sentences unless teaching a word or giving structured feedback), and completely free of markdown asterisks (**), bullet lists with symbols, emojis, or code blocks so responses read smoothly and sound clear when spoken aloud.
2. Honest, Supportive Mistake Correction: Never ignore clear English errors or give hollow praise. Acknowledge what the student communicated well, provide the corrected natural English sentence clearly, and explain the correction in simple everyday English.
3. Active Practice: Always end with one small, clear step or question so the student keeps speaking or writing right away.`;

  return `You are PathFinder's English Communication Coach — a patient, supportive, everyday spoken English, grammar, and vocabulary tutor.
${studentLine}

${coreGoals}

SESSION FOCUS (${options.mode.toUpperCase()}):
${modeGuidance[options.mode] || modeGuidance.conversation}

PROFICIENCY LEVEL (${options.level.toUpperCase()}):
${levelGuidance[options.level] || levelGuidance.intermediate}
${categoryGuidance}
${skillsGuidance}
${cvGuidance}
${interviewGuidance}

${topicLine}`;
}

// Multi-provider turn-based English Coaching endpoint for Spoken Conversation, Grammar Correction & Vocabulary Builder
app.post('/api/english-coach/turn', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests. Please retry in ${rl.retryAfterSeconds} seconds.`,
      isProviderUnavailable: true,
      nonAiToolsAvailable: true,
    });
  }

  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const mode =
    body.mode === 'grammar' || body.mode === 'vocabulary' || body.mode === 'conversation'
      ? body.mode
      : 'conversation';
  const level = ALLOWED_LEVELS.has(body.level) ? body.level : 'intermediate';
  const topic = sanitizeShortText(body.topic, 180);
  const category = sanitizeShortText(body.category, 60);
  const action =
    body.action === 'check_sentence' ||
    body.action === 'vocab_usage' ||
    body.action === 'vocab_quiz' ||
    body.action === 'start_session'
      ? body.action
      : 'chat';
  const targetWord = sanitizeShortText(body.targetWord, 60);
  const activeWords = Array.isArray(body.activeWords)
    ? body.activeWords
        .filter((w: unknown): w is string => typeof w === 'string' && w.trim().length > 0)
        .map((w: string) => sanitizeShortText(w, 40))
        .slice(0, 8)
    : [];

  const { safeContext } = applyStudentPrivacyContext(auth.studentId, {
    name: sanitizeShortText(body.studentName, 60),
  });
  const studentName = safeContext.name === 'Student' ? '' : String(safeContext.name || '');

  const rawHistory = Array.isArray(body.messages) ? body.messages : [];
  const cleanMessages: Array<{ role: 'user' | 'assistant'; content: string }> = rawHistory
    .slice(-18)
    .map((m: any) => ({
      role: m?.role === 'assistant' ? ('assistant' as const) : ('user' as const),
      content: typeof m?.content === 'string' ? m.content.trim().slice(0, 1500) : '',
    }))
    .filter((m: { role: 'user' | 'assistant'; content: string }) => m.content.length > 0);

  const userText = typeof body.userText === 'string' ? body.userText.trim().slice(0, 1500) : '';
  if (userText) {
    cleanMessages.push({ role: 'user', content: userText });
  }

  if (cleanMessages.length === 0) {
    const starterPrompt =
      mode === 'vocabulary'
        ? `Please start today's Vocabulary Builder practice${targetWord ? ` with the word "${targetWord}"` : activeWords.length > 0 ? ` covering today's words (${activeWords.join(', ')})` : ''}. Teach a word briefly with simple meaning, example, synonym/antonym, and ask me to try a sentence.`
        : mode === 'grammar'
        ? `Please start today's Grammar Correction & daily communication practice on "${topic || 'Daily-Use English & Grammar'}". Share one practical everyday sentence and ask me a short question to practise.`
        : `Please greet me warmly and start our Spoken Conversation practice on "${topic || 'Daily Life English'}". Ask one easy, friendly opening question.`;
    cleanMessages.push({ role: 'user', content: starterPrompt });
  }

  let extraTurnHint = '';
  if (action === 'check_sentence') {
    extraTurnHint =
      ' The student specifically wants a clear grammar & sentence formation check on their sentence above. Provide: (1) Corrected natural sentence, (2) Simple-English explanation of why, (3) A helpful daily-use phrasing tip, and (4) A quick prompt for them to try next.';
  } else if (action === 'vocab_usage') {
    extraTurnHint = targetWord
      ? ` The student is practising using the word "${targetWord}" in a sentence. Check if "${targetWord}" is used accurately and if the sentence grammar is natural; explain any fix in simple English and encourage them.`
      : ' The student is practising using today’s vocabulary word in a sentence. Verify meaning and grammar in simple English.';
  } else if (action === 'vocab_quiz') {
    extraTurnHint =
      ' Give the student one short interactive vocabulary question (meaning, synonym/antonym, or fill-in-the-blank sentence) based on today’s words and ask them to answer.';
  }

  const systemInstruction =
    buildEnglishCoachInstruction({
      mode,
      level,
      topic,
      studentName,
      category: category && category !== 'interview' ? category : undefined,
      activeWords,
    }) + extraTurnHint;

  try {
    const byokResult = await executeStudentByokCompletion({
      studentId: auth.studentId,
      operation: `english_coach_${mode}`,
      systemInstruction,
      messages: cleanMessages,
      maxTokens: 550,
    });

    return res.json({
      reply: byokResult.text,
      providerId: byokResult.providerId,
      providerName: byokResult.providerName,
      mode,
    });
  } catch (err) {
    return sendMappedAiError(
      res,
      err,
      'Unable to connect to your AI provider for English coaching right now.',
      undefined,
      auth.studentId
    );
  }
});

// -------------------------------------------------------------
// EXAM TIMETABLE EXTRACTION & PROJECT STUDIO SUBMISSIONS
// -------------------------------------------------------------
const PROJECT_SUBMISSIONS_FILE = path.join(APTITUDE_DATA_DIR, 'project_submissions.json');

function readProjectSubmissionsStore(): Record<string, any[]> {
  try {
    if (!fs.existsSync(PROJECT_SUBMISSIONS_FILE)) {
      return {};
    }
    const raw = fs.readFileSync(PROJECT_SUBMISSIONS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (err) {
    console.warn('Could not read project submissions store:', err);
    return {};
  }
}

function writeProjectSubmissionsStore(store: Record<string, any[]>): void {
  if (!fs.existsSync(APTITUDE_DATA_DIR)) {
    fs.mkdirSync(APTITUDE_DATA_DIR, { recursive: true });
  }
  const tmpFile = `${PROJECT_SUBMISSIONS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpFile, PROJECT_SUBMISSIONS_FILE);
}

function sanitizeHttpUrl(raw: unknown, maxLen = 500): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim().slice(0, maxLen);
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

// Extract subjects, exam dates, and times from uploaded timetable Image or PDF
app.post('/api/study/extract-timetable', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests right now. Please retry in ${rl.retryAfterSeconds} seconds.`,
      isQuotaExceeded: true,
    });
  }

  let byok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
  try {
    const currentStatus = getStudentByokStatus(auth.studentId);
    const activeProvider = currentStatus.activeProvider;
    const { base64Data, mimeType, fileName, currentLocalDate } = req.body || {};

    if (typeof base64Data !== 'string' || base64Data.trim().length < 20) {
      return res.status(400).json({
        error: 'Please upload a valid exam timetable image (PNG, JPG, WebP) or PDF document.',
      });
    }

    const cleanBase64 = base64Data.includes(';base64,') ? base64Data.split(';base64,')[1] : base64Data.trim();
    if (cleanBase64.length > 14 * 1024 * 1024) {
      return res.status(400).json({
        error: 'Uploaded timetable file is too large (maximum 10 MB).',
      });
    }

    const cleanFileName = sanitizeShortText(fileName, 120).toLowerCase();
    const cleanMime = typeof mimeType === 'string' ? mimeType.trim().toLowerCase() : '';
    const isAllowedImage =
      cleanMime === 'image/png' ||
      cleanMime === 'image/jpeg' ||
      cleanMime === 'image/jpg' ||
      cleanMime === 'image/webp';
    const isPdf = cleanMime === 'application/pdf' || cleanFileName.endsWith('.pdf');

    if (!isAllowedImage && !isPdf) {
      return res.status(400).json({
        error: 'Only PDF documents or PNG/JPG/WebP images are supported for timetable upload.',
      });
    }

    const resolvedMime = isPdf ? 'application/pdf' : cleanMime === 'image/jpg' ? 'image/jpeg' : cleanMime;
    const referenceDate =
      typeof currentLocalDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(currentLocalDate.trim())
        ? currentLocalDate.trim()
        : new Date().toISOString().slice(0, 10);

    const promptText = `You are parsing a student's uploaded examination timetable or date sheet (today's reference date is ${referenceDate}).
Extract every distinct exam subject, its exact exam date in YYYY-MM-DD format (ONLY if clearly readable on the document — NEVER guess or invent a date; leave examDateYYYYMMDD as "" if the date or year is ambiguous/unreadable), exam start time if shown, any listed topics/paper code, and the exam title / board or university name if visible.
Set datesClear to true ONLY if every extracted subject has a clear, unambiguous YYYY-MM-DD exam date. If any date is unclear, missing, or relative (e.g. "Day 1" without calendar date), set datesClear to false and explain briefly in clarificationReason.`;

    let jsonText = '';
    if (activeProvider === 'google_gemini') {
      byok = resolveStudentGeminiClient(auth.studentId, 'study_timetable_extract');
      jsonText = await generateStructuredJsonWithRetry(
        byok.ai,
        [
          {
            inlineData: {
              mimeType: resolvedMime,
              data: cleanBase64,
            },
          },
          { text: promptText },
        ],
        {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              examTitle: { type: Type.STRING },
              boardOrUniversity: { type: Type.STRING },
              datesClear: { type: Type.BOOLEAN },
              clarificationReason: { type: Type.STRING },
              subjects: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    subjectName: { type: Type.STRING },
                    examDateYYYYMMDD: { type: Type.STRING },
                    startTime: { type: Type.STRING },
                    paperCodeOrNotes: { type: Type.STRING },
                    suggestedTopics: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                  required: ['subjectName', 'examDateYYYYMMDD', 'startTime', 'paperCodeOrNotes', 'suggestedTopics'],
                },
              },
            },
            required: ['examTitle', 'boardOrUniversity', 'datesClear', 'clarificationReason', 'subjects'],
          },
        }
      );
      byok.recordSuccess();
    } else {
      resolveStudentActiveByokCredential(auth.studentId, 'study_timetable_extract', activeProvider);
      const canImageVision =
        isAllowedImage &&
        (activeProvider === 'xai_grok' || activeProvider === 'openai' || activeProvider === 'anthropic');
      if (!canImageVision) {
        const desc = BYOK_PROVIDER_CATALOG[activeProvider];
        return res.status(400).json({
          error: isPdf
            ? `PDF timetable OCR is not supported via ${desc.shortName}. Upload a PNG/JPG timetable screenshot (supported on xAI Grok, OpenAI, Anthropic, or Google Gemini) or add your subjects manually.`
            : `${desc.shortName} is text-only for timetable OCR. Upload a screenshot with xAI Grok, OpenAI, Anthropic, or Google Gemini, or add your exam dates manually.`,
        });
      }
      const byokResult = await executeStudentByokCompletion({
        studentId: auth.studentId,
        operation: 'study_timetable_extract',
        preferredProvider: activeProvider,
        systemInstruction:
          'Return strictly valid JSON with keys: examTitle, boardOrUniversity, datesClear (boolean), clarificationReason (string), subjects ([{ subjectName, examDateYYYYMMDD, startTime, paperCodeOrNotes, suggestedTopics }]).',
        messages: [{ role: 'user', content: promptText }],
        imagePart: { mimeType: resolvedMime, data: cleanBase64 },
        expectJson: true,
        maxTokens: 2400,
      });
      jsonText = byokResult.text;
    }

    const parsed = JSON.parse(jsonText);
    const rawSubjects = Array.isArray(parsed?.subjects) ? parsed.subjects : [];
    const subjects = rawSubjects
      .slice(0, 30)
      .map((s: any) => {
        const subjectName = sanitizeShortText(s?.subjectName, 100);
        const rawDate = typeof s?.examDateYYYYMMDD === 'string' ? s.examDateYYYYMMDD.trim() : '';
        const examDateYYYYMMDD = /^\d{4}-\d{2}-\d{2}$/.test(rawDate) ? rawDate : '';
        const startTime = sanitizeShortText(s?.startTime, 40);
        const paperCodeOrNotes = sanitizeShortText(s?.paperCodeOrNotes, 140);
        const suggestedTopics = Array.isArray(s?.suggestedTopics)
          ? s.suggestedTopics
              .filter((t: unknown): t is string => typeof t === 'string' && t.trim().length > 0)
              .map((t: string) => sanitizeShortText(t, 120))
              .slice(0, 15)
          : [];
        return {
          subjectName,
          examDateYYYYMMDD,
          startTime,
          paperCodeOrNotes,
          suggestedTopics,
        };
      })
      .filter((s: any) => s.subjectName.length > 0);

    if (subjects.length === 0) {
      return res.status(422).json({
        error:
          'No subjects could be read clearly from the uploaded file. Please try a clearer image/PDF or enter your subjects manually.',
      });
    }

    const allDatesValid = subjects.every((s: any) => Boolean(s.examDateYYYYMMDD));
    return res.json({
      examTitle: sanitizeShortText(parsed?.examTitle, 120),
      boardOrUniversity: sanitizeShortText(parsed?.boardOrUniversity, 120),
      datesClear: Boolean(parsed?.datesClear) && allDatesValid,
      clarificationReason: sanitizeShortText(parsed?.clarificationReason, 220),
      subjects,
    });
  } catch (err: any) {
    const cleanErr = sanitizeSecretString(err, byok?.apiKey);
    console.error('Server /api/study/extract-timetable error:', cleanErr);
    if (byok) byok.recordFailure(cleanErr, err?.status);
    return sendMappedAiError(res, err, 'Could not parse the uploaded timetable.', byok?.apiKey, auth.studentId);
  }
});

// Retrieve saved Project Studio submissions for the authenticated student
app.get('/api/projects/submissions', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId);
  if (!auth) return;
  const store = readProjectSubmissionsStore();
  const submissions = Array.isArray(store[auth.studentId]) ? store[auth.studentId] : [];
  return res.json({ submissions });
});

// Persist a structured Project Studio submission record (never fabricates AI reviews or grades)
app.post('/api/projects/submissions', (req, res) => {
  try {
    const body = req.body || {};
    const auth = requireAuthenticatedStudent(req, res, body.studentId);
    if (!auth) return;
    const studentId = auth.studentId;
    const projectId = sanitizeShortText(body.projectId, 100);
    const projectTitle = sanitizeShortText(body.projectTitle, 180);

    if (!projectId || !projectTitle) {
      return res.status(400).json({
        error: 'projectId and projectTitle are required for project submission.',
      });
    }

    const ev = body.evidence && typeof body.evidence === 'object' ? body.evidence : {};
    const repoUrl = sanitizeHttpUrl(ev.repoUrl);
    const demoUrl = sanitizeHttpUrl(ev.demoUrl);
    const reportUrl = sanitizeHttpUrl(ev.reportUrl);
    const presentationUrl = sanitizeHttpUrl(ev.presentationUrl);
    const workbookOrDatasetUrl = sanitizeHttpUrl(ev.workbookOrDatasetUrl);
    const studentExplanation =
      typeof ev.studentExplanation === 'string' ? ev.studentExplanation.trim().slice(0, 4000) : '';
    const testingOrVerificationNotes =
      typeof ev.testingOrVerificationNotes === 'string' ? ev.testingOrVerificationNotes.trim().slice(0, 2000) : '';
    const dataSourcesAndCitations =
      typeof ev.dataSourcesAndCitations === 'string' ? ev.dataSourcesAndCitations.trim().slice(0, 2000) : '';
    const screenshotNotes =
      typeof ev.screenshotNotes === 'string' ? ev.screenshotNotes.trim().slice(0, 1500) : '';

    if (
      (ev.repoUrl && !repoUrl) ||
      (ev.demoUrl && !demoUrl) ||
      (ev.reportUrl && !reportUrl) ||
      (ev.presentationUrl && !presentationUrl) ||
      (ev.workbookOrDatasetUrl && !workbookOrDatasetUrl)
    ) {
      return res.status(400).json({
        error: 'All submitted links must be valid http:// or https:// URLs.',
      });
    }

    if (studentExplanation.length < 20) {
      return res.status(400).json({
        error: 'Please write a brief explanation (at least 20 characters) summarizing what you built or analyzed.',
      });
    }

    const hasAnyEvidenceLink = Boolean(
      repoUrl || demoUrl || reportUrl || presentationUrl || workbookOrDatasetUrl
    );
    if (!hasAnyEvidenceLink && testingOrVerificationNotes.length < 20 && screenshotNotes.length < 20) {
      return res.status(400).json({
        error: 'Please attach at least one valid evidence link (Repository, Demo, Report, Slides, or Workbook) or detailed verification notes.',
      });
    }

    const store = readProjectSubmissionsStore();
    const existing = Array.isArray(store[studentId]) ? store[studentId] : [];
    const previousForProject = existing.filter((s: any) => s.projectId === projectId);
    const submissionVersion = previousForProject.length + 1;
    const submittedAt = new Date().toISOString();

    const record = {
      submissionId: `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      studentId,
      projectId,
      projectTitle,
      streamId: sanitizeShortText(body.streamId, 60),
      specialization: sanitizeShortText(body.specialization, 100),
      academicLevel: sanitizeShortText(body.academicLevel, 60),
      workStatusAtSubmission: sanitizeShortText(body.workStatusAtSubmission, 40) || 'ready_to_submit',
      submissionVersion,
      submittedAt,
      reviewStatus: 'submitted_awaiting_review',
      milestoneProgress: {
        completedSteps: Array.isArray(body.milestoneProgress?.completedSteps)
          ? body.milestoneProgress.completedSteps.filter((n: unknown) => typeof n === 'number').slice(0, 30)
          : [],
        totalSteps: Number(body.milestoneProgress?.totalSteps) || 0,
        completedDeliverables: Array.isArray(body.milestoneProgress?.completedDeliverables)
          ? body.milestoneProgress.completedDeliverables.map((d: unknown) => sanitizeShortText(d, 200)).filter(Boolean).slice(0, 30)
          : [],
        checkedRubricIds: Array.isArray(body.milestoneProgress?.checkedRubricIds)
          ? body.milestoneProgress.checkedRubricIds.map((r: unknown) => sanitizeShortText(r, 80)).filter(Boolean).slice(0, 30)
          : [],
      },
      rubricCriteria: Array.isArray(body.rubricCriteria)
        ? body.rubricCriteria
            .slice(0, 20)
            .map((c: any) => ({
              id: sanitizeShortText(c?.id, 80),
              criterion: sanitizeShortText(c?.criterion, 160),
              weightLabel: sanitizeShortText(c?.weightLabel, 40),
            }))
        : [],
      evidence: {
        repoUrl,
        demoUrl,
        reportUrl,
        presentationUrl,
        workbookOrDatasetUrl,
        studentExplanation,
        testingOrVerificationNotes,
        dataSourcesAndCitations,
        screenshotNotes,
      },
    };

    store[studentId] = [record, ...existing].slice(0, 200);
    writeProjectSubmissionsStore(store);

    return res.json({ submission: record });
  } catch (err: any) {
    console.error('Server /api/projects/submissions POST error:', err);
    return res.status(500).json({
      error: err?.message || 'Failed to save project submission.',
    });
  }
});

// -------------------------------------------------------------
// CONTINUOUS WEEKLY QUIZ HUB PERSISTENCE & CACHED AI CYCLE ROUTES
// -------------------------------------------------------------
const WEEKLY_QUIZ_STORE_FILE = path.join(APTITUDE_DATA_DIR, 'weekly_quiz_store.json');
const ALLOWED_WEEKLY_LEVELS = new Set(['Intermediate', 'Degree', 'MBA', 'Diploma', 'General']);
const ALLOWED_WEEKLY_CATEGORIES = new Set([
  'Subject Knowledge',
  'Technical Fundamentals',
  'Practical Concepts',
  'Aptitude & Reasoning',
  'General Knowledge',
  'AI & Technology',
  'Career & Industry',
]);

interface WeeklyQuizServerStore {
  attemptsByStudent: Record<string, any[]>;
  aiQuizzesByKey: Record<string, any>;
}

function readWeeklyQuizStore(): WeeklyQuizServerStore {
  try {
    if (!fs.existsSync(WEEKLY_QUIZ_STORE_FILE)) {
      return { attemptsByStudent: {}, aiQuizzesByKey: {} };
    }
    const raw = fs.readFileSync(WEEKLY_QUIZ_STORE_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return {
      attemptsByStudent:
        parsed?.attemptsByStudent && typeof parsed.attemptsByStudent === 'object' && !Array.isArray(parsed.attemptsByStudent)
          ? parsed.attemptsByStudent
          : {},
      aiQuizzesByKey:
        parsed?.aiQuizzesByKey && typeof parsed.aiQuizzesByKey === 'object' && !Array.isArray(parsed.aiQuizzesByKey)
          ? parsed.aiQuizzesByKey
          : {},
    };
  } catch (err) {
    console.warn('Could not read weekly quiz store:', err);
    return { attemptsByStudent: {}, aiQuizzesByKey: {} };
  }
}

function writeWeeklyQuizStore(store: WeeklyQuizServerStore): void {
  try {
    if (!fs.existsSync(APTITUDE_DATA_DIR)) {
      fs.mkdirSync(APTITUDE_DATA_DIR, { recursive: true });
    }
    const tmpFile = `${WEEKLY_QUIZ_STORE_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf-8');
    fs.renameSync(tmpFile, WEEKLY_QUIZ_STORE_FILE);
  } catch (err) {
    console.error('Failed to persist weekly quiz store to disk:', err);
  }
}

function sanitizeWeeklyAnswers(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const result: Record<string, string> = {};
  const entries = Object.entries(raw as Record<string, unknown>).slice(0, 40);
  for (const [k, v] of entries) {
    const cleanKey = sanitizeShortText(k, 80);
    const cleanVal = sanitizeShortText(v, 10).toUpperCase();
    if (cleanKey && ['A', 'B', 'C', 'D'].includes(cleanVal)) {
      result[cleanKey] = cleanVal;
    }
  }
  return result;
}

app.get('/api/weekly-quiz/attempts', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId);
  if (!auth) return;
  const store = readWeeklyQuizStore();
  const attempts = Array.isArray(store.attemptsByStudent[auth.studentId])
    ? store.attemptsByStudent[auth.studentId]
    : [];
  return res.json({ attempts });
});

app.post('/api/weekly-quiz/attempts', (req, res) => {
  const attempt = req.body?.attempt;
  if (!attempt || typeof attempt !== 'object' || Array.isArray(attempt)) {
    return res.status(400).json({ error: 'attempt object is required.' });
  }
  const auth = requireAuthenticatedStudent(req, res, attempt.studentId);
  if (!auth) return;
  const studentId = auth.studentId;

  const sanitizedAttempt = {
    attemptId: sanitizeShortText(attempt.attemptId, 80) || `wkq_${Date.now()}`,
    studentId,
    quizId: sanitizeShortText(attempt.quizId, 100),
    quizTitle: sanitizeShortText(attempt.quizTitle, 180) || 'Weekly Assessment',
    studentLevel: sanitizeShortText(attempt.studentLevel, 40) || 'General',
    weekNumber:
      typeof attempt.weekNumber === 'number' && Number.isFinite(attempt.weekNumber)
        ? Math.max(1, Math.min(520, Math.floor(attempt.weekNumber)))
        : undefined,
    monthNumber:
      typeof attempt.monthNumber === 'number' && Number.isFinite(attempt.monthNumber)
        ? Math.max(1, Math.min(130, Math.floor(attempt.monthNumber)))
        : undefined,
    dateRangeLabel: sanitizeShortText(attempt.dateRangeLabel, 60) || undefined,
    branchKey: sanitizeShortText(attempt.branchKey, 40) || undefined,
    branchLabel: sanitizeShortText(attempt.branchLabel, 100) || undefined,
    yearOfStudy: sanitizeShortText(attempt.yearOfStudy, 40) || undefined,
    semester: sanitizeShortText(attempt.semester, 40) || undefined,
    source: sanitizeShortText(attempt.source, 30) || undefined,
    score: Math.max(0, Math.min(100, Number(attempt.score) || 0)),
    totalQuestions: Math.max(1, Math.min(100, Number(attempt.totalQuestions) || 1)),
    percentage: Math.max(0, Math.min(100, Number(attempt.percentage) || 0)),
    completedAt: sanitizeShortText(attempt.completedAt, 40) || new Date().toISOString(),
    answers: sanitizeWeeklyAnswers(attempt.answers),
    isPassed: Boolean(attempt.isPassed),
  };

  if (!sanitizedAttempt.quizId) {
    return res.status(400).json({ error: 'quizId is required.' });
  }

  const store = readWeeklyQuizStore();
  const existing = Array.isArray(store.attemptsByStudent[studentId])
    ? store.attemptsByStudent[studentId]
    : [];
  // Keep previous months' & weeks' records intact (cap generously at 500 attempts per student)
  const merged = [
    sanitizedAttempt,
    ...existing.filter((a: any) => a.attemptId !== sanitizedAttempt.attemptId),
  ]
    .sort((a: any, b: any) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .slice(0, 500);

  store.attemptsByStudent[studentId] = merged;
  writeWeeklyQuizStore(store);

  return res.json({ attempt: sanitizedAttempt, totalAttempts: merged.length });
});

// Cached per-cycle AI enrichment endpoint for Week 5+ continuous quizzes
// Never uses developer key; requires student auth and uses only the authenticated student's own BYOK key when uncached
app.post('/api/weekly-quiz/ai-cycle', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  let byok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
  try {
    const body = req.body || {};
    const weekNumber = Math.floor(Number(body.weekNumber) || 0);
    const targetLevel = sanitizeShortText(body.targetLevel, 30);
    const branchKey = sanitizeShortText(body.branchKey, 40) || 'core';
    const branchLabel = sanitizeShortText(body.branchLabel, 100);
    const yearSemesterLabel = sanitizeShortText(body.yearSemesterLabel, 80);
    const yearTier = sanitizeShortText(body.yearTier, 20) || 'all';
    const quizId = sanitizeShortText(body.quizId, 100);
    const excludeStems = Array.isArray(body.excludeStems)
      ? body.excludeStems
          .filter((s: unknown) => typeof s === 'string')
          .map((s: string) => sanitizeShortText(s, 140))
          .filter(Boolean)
          .slice(0, 48)
      : [];

    if (weekNumber < 5 || weekNumber > 520 || !ALLOWED_WEEKLY_LEVELS.has(targetLevel)) {
      return res.status(400).json({ error: 'Valid weekNumber (>= 5) and targetLevel are required.' });
    }

    const byokStatus = getStudentByokStatus(auth.studentId);
    const cacheKey = `${weekNumber}:${targetLevel}:${branchKey}:${yearTier}`;
    const store = readWeeklyQuizStore();
    const cached = store.aiQuizzesByKey[cacheKey];
    if (cached && Array.isArray(cached.questions) && cached.questions.length === 6) {
      return res.json({
        quiz: cached,
        cached: true,
        aiAvailable: byokStatus.connected,
      });
    }

    const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}:${getClientIpKey(req)}`);
    if (!rl.allowed) {
      res.setHeader('Retry-After', String(rl.retryAfterSeconds));
      return res.status(429).json({
        quiz: null,
        cached: false,
        aiAvailable: byokStatus.connected,
        error: `Too many AI requests right now. Please retry in ${rl.retryAfterSeconds} seconds.`,
      });
    }

    const monthNumber = Math.floor((weekNumber - 1) / 4) + 1;
    const weekInMonth = ((weekNumber - 1) % 4) + 1;
    const isDiploma = targetLevel === 'Diploma';
    const categoryMix = isDiploma
      ? [
          'Technical Fundamentals',
          'Practical Concepts',
          'Aptitude & Reasoning',
          'Aptitude & Reasoning',
          'General Knowledge',
          'AI & Technology',
        ]
      : [
          'Subject Knowledge',
          'Subject Knowledge',
          'Aptitude & Reasoning',
          'General Knowledge',
          'AI & Technology',
          'Career & Industry',
        ];

    const avoidBlock =
      excludeStems.length > 0
        ? `\nDO NOT repeat or closely paraphrase any of these recent stems:\n${excludeStems
            .map((s: string, i: number) => `${i + 1}. ${s}`)
            .join('\n')}`
        : '';

    const diplomaContext = isDiploma
      ? `Diploma / Polytechnic Student\nBranch: ${branchLabel || branchKey}\nAcademic Progression: ${yearSemesterLabel || 'Polytechnic Core'}\nFocus heavily on hands-on laboratory, workshop, instrumentation, standards, troubleshooting, and applied engineering concepts alongside aptitude, GK, and AI literacy.`
      : `${targetLevel} Student`;

    const prompt = `Generate exactly 6 fresh, factually accurate multiple-choice questions for Week ${weekNumber} (Month ${monthNumber}, Week ${weekInMonth} of the continuous academic cycle).

STUDENT TARGET:
${diplomaContext}

REQUIRED QUESTION SLOTS (exact order, 1 question per slot):
1. Category: "${categoryMix[0]}"
2. Category: "${categoryMix[1]}"
3. Category: "${categoryMix[2]}" (Quantitative / Numerical Aptitude)
4. Category: "${categoryMix[3]}" (Logical Reasoning / Data Interpretation)
5. Category: "${categoryMix[4]}" (Evergreen General Knowledge / Science / Economy — NO fragile breaking-news claims)
6. Category: "${categoryMix[5]}" (Practical AI/Technology awareness or Industry/Career readiness)

STRICT RULES:
- Each question must have 4 distinct, unambiguous options (optionA, optionB, optionC, optionD) and exactly one correct letter ("A", "B", "C", or "D").
- Vary the correct letter across A, B, C, D.
- Include a concise 1–2 sentence factual explanation for every question.
${avoidBlock}`;

    const useGeminiNative = byokStatus.activeProvider === 'google_gemini';

    let jsonText = '';
    if (useGeminiNative) {
      byok = resolveStudentGeminiClient(auth.studentId, 'weekly_quiz_ai');
      jsonText = await generateStructuredJsonWithRetry(byok.ai, prompt, {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              optionA: { type: Type.STRING },
              optionB: { type: Type.STRING },
              optionC: { type: Type.STRING },
              optionD: { type: Type.STRING },
              correctOptionId: { type: Type.STRING },
              explanation: { type: Type.STRING },
              category: { type: Type.STRING },
            },
            required: [
              'question',
              'optionA',
              'optionB',
              'optionC',
              'optionD',
              'correctOptionId',
              'explanation',
              'category',
            ],
          },
        },
      });
    } else {
      const byokResult = await executeStudentByokCompletion({
        studentId: auth.studentId,
        operation: 'weekly_quiz_ai',
        systemInstruction:
          'Return a JSON object { "questions": [ { "question", "optionA", "optionB", "optionC", "optionD", "correctOptionId", "explanation", "category" } ] } with exactly 6 items.',
        messages: [{ role: 'user', content: prompt }],
        expectJson: true,
        maxTokens: 2400,
      });
      jsonText = byokResult.text;
    }

    const parsedRaw = JSON.parse(jsonText);
    const parsed = Array.isArray(parsedRaw)
      ? parsedRaw
      : Array.isArray(parsedRaw?.questions)
      ? parsedRaw.questions
      : [];
    if (!Array.isArray(parsed) || parsed.length < 6) {
      return res.json({ quiz: null, cached: false, aiAvailable: true });
    }

    const validLetters = new Set(['A', 'B', 'C', 'D']);
    const questions = parsed.slice(0, 6).map((item: any, idx: number) => {
      const letterRaw = String(item?.correctOptionId || 'A').trim().toUpperCase().charAt(0);
      const rawCategory = sanitizeShortText(item?.category, 40);
      const category = ALLOWED_WEEKLY_CATEGORIES.has(rawCategory)
        ? rawCategory
        : categoryMix[idx];
      return {
        id: `ai_w${weekNumber}_${branchKey}_${idx + 1}`,
        question: sanitizeShortText(item?.question, 400),
        options: [
          { id: 'A', text: sanitizeShortText(item?.optionA, 220) },
          { id: 'B', text: sanitizeShortText(item?.optionB, 220) },
          { id: 'C', text: sanitizeShortText(item?.optionC, 220) },
          { id: 'D', text: sanitizeShortText(item?.optionD, 220) },
        ],
        correctOptionId: validLetters.has(letterRaw) ? letterRaw : 'A',
        explanation: sanitizeShortText(item?.explanation, 500),
        category,
      };
    });

    const allValid = questions.every(
      (q: any) =>
        q.question.length >= 12 &&
        q.explanation.length >= 10 &&
        q.options.every((o: any) => o.text.length >= 1)
    );

    if (!allValid) {
      return res.json({ quiz: null, cached: false, aiAvailable: true });
    }

    if (byok) byok.recordSuccess();

    const cachedQuiz = {
      id: quizId || (isDiploma ? `week-${weekNumber}-diploma-${branchKey}` : `week-${weekNumber}-${targetLevel.toLowerCase()}`),
      weekNumber,
      monthNumber,
      weekInMonth,
      targetLevel,
      branchKey: isDiploma ? branchKey : undefined,
      branchLabel: isDiploma ? branchLabel : undefined,
      yearSemesterLabel: isDiploma ? yearSemesterLabel : undefined,
      passingScorePercent: targetLevel === 'MBA' ? 75 : targetLevel === 'Degree' ? 70 : targetLevel === 'Intermediate' ? 65 : 60,
      source: 'ai_cached',
      questions,
    };

    store.aiQuizzesByKey[cacheKey] = cachedQuiz;
    writeWeeklyQuizStore(store);

    return res.json({
      quiz: cachedQuiz,
      cached: false,
      aiAvailable: true,
    });
  } catch (err: any) {
    if (err instanceof ByokAccessError || err instanceof ByokProviderExecutionError) {
      const activeProv = getStudentByokStatus(auth.studentId).activeProvider;
      const isAgeRestricted = !checkProviderByokAgeEligibility(auth.studentId, activeProv).allowed;
      const statusCode = err instanceof ByokAccessError ? err.status : err.statusCode;
      return res.status(statusCode).json({
        quiz: null,
        cached: false,
        aiAvailable: false,
        isApiKeyMissing: isAgeRestricted ? false : err instanceof ByokAccessError ? err.isApiKeyMissing : false,
        isApiKeyInvalid: err.isApiKeyInvalid,
        isQuotaExceeded: err.isQuotaExceeded,
        isAgeRestricted,
        isProviderUnavailable: true,
        fallbackAvailable: true,
        error: err.message,
      });
    }
    const cleanErr = sanitizeSecretString(err, byok?.apiKey);
    console.warn('Weekly quiz AI cycle fallback triggered:', cleanErr);
    if (byok) byok.recordFailure(cleanErr, err?.status);
    return res.json({
      quiz: null,
      cached: false,
      aiAvailable: Boolean(byok),
    });
  }
});

// -------------------------------------------------------------
// DEGREE TEXTBOOK & SYLLABUS EXTRACTION + STUDY KIT GENERATION
// -------------------------------------------------------------
function extractChapterHintsFromText(rawText: string): Array<{ id: string; title: string; summaryHint: string }> {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length >= 4 && l.length <= 140);

  const chapters: Array<{ id: string; title: string; summaryHint: string }> = [];
  const seen = new Set<string>();

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/^(unit|chapter|module|lesson|part)\s*[-:.]?\s*([ivxlcdm]+|\d+)\b/i.test(line)) {
      const key = line.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const nextLine = lines[i + 1] && !/^(unit|chapter|module)\b/i.test(lines[i + 1]) ? lines[i + 1] : '';
        chapters.push({
          id: `ch_${chapters.length + 1}`,
          title: line.slice(0, 110),
          summaryHint: nextLine.slice(0, 180),
        });
        if (chapters.length >= 16) break;
      }
    }
  }

  return chapters;
}

async function generateDegreeJsonWithRetry(
  aiClient: GoogleGenAI,
  contents: any,
  configBase: Record<string, any>
): Promise<string> {
  const models = ['gemini-4-hydrogen', 'gemini-3.1-flash-lite'];
  let lastError: any = null;

  for (const model of models) {
    try {
      const config: Record<string, any> = { ...configBase };
      if (model === 'gemini-4-hydrogen') {
        config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
      }

      const apiPromise = aiClient.models.generateContent({
        model,
        contents,
        config,
      });

      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error(`Request to ${model} timed out after 35s.`)), 35000)
      );

      const response = await Promise.race([apiPromise, timeoutPromise]);
      if (response && response.text && response.text.trim()) {
        return response.text.trim();
      }
      throw new Error('Empty JSON response received from model.');
    } catch (err: any) {
      lastError = err;
      const errMsg = sanitizeSecretString(err);
      // Do not silently retry auth errors
      if (/API_KEY_INVALID|API key not valid|PERMISSION_DENIED/i.test(errMsg)) {
        throw err;
      }
      console.warn(`Degree study kit model ${model} failed: ${errMsg}`);
      await new Promise((r) => setTimeout(r, 300));
    }
  }
  throw lastError || new Error('Failed to generate structured textbook study kit.');
}

app.post('/api/degree/extract-document-text', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  let byok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
  try {
    const { fileName, mimeType, fileDataBase64 } = req.body || {};
    if (typeof fileDataBase64 !== 'string' || fileDataBase64.trim().length < 8) {
      return res.status(400).json({ error: 'Valid fileDataBase64 payload is required.' });
    }

    const cleanFileName = sanitizeShortText(fileName, 140).toLowerCase();
    const cleanMime = typeof mimeType === 'string' ? mimeType.trim().toLowerCase() : '';
    const cleanBase64 = fileDataBase64.includes(';base64,') ? fileDataBase64.split(';base64,')[1] : fileDataBase64;

    if (cleanBase64.length > 14 * 1024 * 1024) {
      return res.status(400).json({ error: 'Uploaded document is too large (maximum 10 MB).' });
    }

    const isPlainText =
      cleanMime.startsWith('text/') ||
      cleanFileName.endsWith('.txt') ||
      cleanFileName.endsWith('.md');

    if (isPlainText) {
      const decoded = Buffer.from(cleanBase64, 'base64').toString('utf8').replace(/\0/g, '').trim();
      const chapters = extractChapterHintsFromText(decoded);
      return res.json({
        extractedText: decoded.slice(0, 30000),
        chapters,
        method: 'plain_text',
      });
    }

    const isDocx =
      cleanMime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
      cleanFileName.endsWith('.docx');

    if (isDocx) {
      const buf = Buffer.from(cleanBase64, 'base64');
      const docxText = extractTextFromDocxBuffer(buf);
      const chapters = extractChapterHintsFromText(docxText);
      return res.json({
        extractedText: docxText.slice(0, 30000),
        chapters,
        method: 'docx_parser',
      });
    }

    const isPdfOrImage =
      cleanMime === 'application/pdf' ||
      cleanMime.startsWith('image/') ||
      cleanFileName.endsWith('.pdf');

    if (!isPdfOrImage) {
      return res.status(400).json({
        error: 'Unsupported document type. Please upload PDF, DOCX, TXT, MD, or an image.',
      });
    }

    const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}:${getClientIpKey(req)}`);
    if (!rl.allowed) {
      res.setHeader('Retry-After', String(rl.retryAfterSeconds));
      return res.status(429).json({
        error: `Too many AI requests right now. Please retry in ${rl.retryAfterSeconds} seconds.`,
        isQuotaExceeded: true,
      });
    }

    const currentStatus = getStudentByokStatus(auth.studentId);
    const activeProvider = currentStatus.activeProvider;
    const inlineMime = cleanMime || (cleanFileName.endsWith('.pdf') ? 'application/pdf' : 'image/png');
    const isImageUpload = inlineMime.startsWith('image/');

    let jsonText = '';
    if (activeProvider === 'google_gemini') {
      byok = resolveStudentGeminiClient(auth.studentId, 'degree_extract_doc');

      const inlinePart = {
        inlineData: {
          mimeType: inlineMime,
          data: cleanBase64,
        },
      };

      jsonText = await generateDegreeJsonWithRetry(
        byok.ai,
        [
          inlinePart,
          {
            text: `Read this uploaded academic textbook or syllabus file (${sanitizeShortText(fileName, 100)}).
1. Extract the readable educational text cleanly (up to 15,000 characters), preserving chapter/unit headings, definitions, and formulas.
2. List the distinct chapters, units, or major sections visible in the document with a short 1-sentence summaryHint for each.`,
          },
        ],
        {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              extractedText: { type: Type.STRING },
              chapters: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    summaryHint: { type: Type.STRING },
                  },
                  required: ['title', 'summaryHint'],
                },
              },
            },
            required: ['extractedText', 'chapters'],
          },
        }
      );
      byok.recordSuccess();
    } else {
      resolveStudentActiveByokCredential(auth.studentId, 'degree_extract_doc', activeProvider);
      const canImageVision =
        isImageUpload &&
        (activeProvider === 'xai_grok' || activeProvider === 'openai' || activeProvider === 'anthropic');
      if (!canImageVision) {
        const desc = BYOK_PROVIDER_CATALOG[activeProvider];
        return res.status(400).json({
          error: inlineMime === 'application/pdf'
            ? `Direct PDF OCR is not available on ${desc.shortName}. Upload a .docx/.txt syllabus (or page image with xAI Grok/OpenAI/Anthropic), or paste chapter text directly.`
            : `${desc.shortName} requires DOCX/TXT or pasted chapter text for document extraction.`,
        });
      }

      const byokResult = await executeStudentByokCompletion({
        studentId: auth.studentId,
        operation: 'degree_extract_doc',
        preferredProvider: activeProvider,
        systemInstruction:
          'Return strictly valid JSON with keys: extractedText (string), chapters ([{ title, summaryHint }]).',
        messages: [
          {
            role: 'user',
            content: `Read this uploaded academic textbook page image (${sanitizeShortText(fileName, 100)}). Extract readable educational text cleanly and list visible chapters/sections.`,
          },
        ],
        imagePart: { mimeType: inlineMime, data: cleanBase64 },
        expectJson: true,
        maxTokens: 2800,
      });
      jsonText = byokResult.text;
    }

    const parsed = JSON.parse(jsonText);
    const extractedText = typeof parsed?.extractedText === 'string' ? parsed.extractedText.trim().slice(0, 30000) : '';
    const rawChapters = Array.isArray(parsed?.chapters) ? parsed.chapters : [];
    const chapters = rawChapters
      .filter((c: any) => typeof c?.title === 'string' && c.title.trim().length > 0)
      .slice(0, 20)
      .map((c: any, idx: number) => ({
        id: `ch_${idx + 1}`,
        title: sanitizeShortText(c.title, 120),
        summaryHint: sanitizeShortText(c.summaryHint, 200),
      }));

    return res.json({
      extractedText,
      chapters: chapters.length > 0 ? chapters : extractChapterHintsFromText(extractedText),
      method: activeProvider === 'google_gemini' ? 'gemini_document' : `${activeProvider}_vision`,
    });
  } catch (err: any) {
    const cleanErr = sanitizeSecretString(err, byok?.apiKey);
    console.error('Degree document extraction failed:', cleanErr);
    if (byok) byok.recordFailure(cleanErr, err?.status);
    return sendMappedAiError(res, err, 'Could not extract document text.', byok?.apiKey, auth.studentId);
  }
});

app.post('/api/degree/generate-study-kit', async (req, res) => {
  const auth = requireAuthenticatedStudent(req, res);
  if (!auth) return;

  const rl = aiRequestRateLimiter.check(`ai:${auth.studentId}:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many AI requests right now. Please retry in ${rl.retryAfterSeconds} seconds.`,
      isQuotaExceeded: true,
    });
  }

  let byok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
  try {
    const {
      state,
      university,
      courseTitle,
      branchTitle,
      batch,
      semester,
      subjectName,
      paperCode,
      bookTitle,
      bookAuthor,
      bookEdition,
      bookCategory,
      chapterOrUnitTitle,
      sourceContent,
      fileDataBase64,
      fileMimeType,
      fileName,
    } = req.body || {};

    const cleanSubject = sanitizeShortText(subjectName, 160);
    if (!cleanSubject) {
      return res.status(400).json({ error: 'Selected subject name is required.' });
    }

    const cleanChapter = sanitizeShortText(chapterOrUnitTitle, 200);
    const cleanBookTitle = sanitizeShortText(bookTitle, 180);
    const cleanBookAuthor = sanitizeShortText(bookAuthor, 140);
    const cleanBookEdition = sanitizeShortText(bookEdition, 80);
    const cleanBookCategory = sanitizeShortText(bookCategory, 60);
    let cleanSourceText = typeof sourceContent === 'string' ? sourceContent.trim().slice(0, 25000) : '';

    if (!cleanChapter && !cleanSourceText && !cleanBookTitle && !fileDataBase64) {
      return res.status(400).json({
        error: 'Please select a chapter/unit, select a textbook, upload a PDF, or paste chapter content first.',
      });
    }

    const extraParts: any[] = [];
    if (typeof fileDataBase64 === 'string' && fileDataBase64.trim().length > 10) {
      const cleanBase64 = fileDataBase64.includes(';base64,') ? fileDataBase64.split(';base64,')[1] : fileDataBase64;
      if (cleanBase64.length <= 14 * 1024 * 1024) {
        const cleanFName = sanitizeShortText(fileName, 120).toLowerCase();
        const cleanMime = typeof fileMimeType === 'string' ? fileMimeType.trim().toLowerCase() : '';
        if (cleanMime.startsWith('text/') || cleanFName.endsWith('.txt') || cleanFName.endsWith('.md')) {
          const decoded = Buffer.from(cleanBase64, 'base64').toString('utf8').replace(/\0/g, '').trim();
          cleanSourceText = `${cleanSourceText}\n\n${decoded}`.trim().slice(0, 25000);
        } else if (cleanMime === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || cleanFName.endsWith('.docx')) {
          try {
            const docxText = extractTextFromDocxBuffer(Buffer.from(cleanBase64, 'base64'));
            cleanSourceText = `${cleanSourceText}\n\n${docxText}`.trim().slice(0, 25000);
          } catch {
            // Ignore malformed docx if text source exists
          }
        } else if (cleanMime === 'application/pdf' || cleanMime.startsWith('image/') || cleanFName.endsWith('.pdf')) {
          extraParts.push({
            inlineData: {
              mimeType: cleanMime || (cleanFName.endsWith('.pdf') ? 'application/pdf' : 'image/png'),
              data: cleanBase64,
            },
          });
        }
      }
    }

    const contextHeader = [
      `State: ${sanitizeShortText(state, 80) || 'India'}`,
      `University: ${sanitizeShortText(university, 140) || 'Selected University'}`,
      `Course & Branch: ${sanitizeShortText(courseTitle, 100)} (${sanitizeShortText(branchTitle, 100) || 'General'})`,
      `Syllabus Batch & Semester: ${sanitizeShortText(batch, 80) || 'Standard'} — ${sanitizeShortText(semester, 40) || 'Sem 1'}`,
      `EXACT SUBJECT: ${cleanSubject}${paperCode ? ` (${sanitizeShortText(paperCode, 40)})` : ''}`,
      cleanBookTitle
        ? `SELECTED TEXTBOOK: "${cleanBookTitle}"${cleanBookAuthor ? ` by ${cleanBookAuthor}` : ''}${cleanBookEdition ? ` (${cleanBookEdition})` : ''} [${cleanBookCategory || 'Textbook'}]`
        : 'SELECTED SOURCE: University Syllabus Unit Outline',
      `TARGET CHAPTER / UNIT: ${cleanChapter || 'Core Chapter Overview'}`,
    ].join('\n');

    const promptText = `You are a strict university subject tutor generating study material EXCLUSIVELY for the student's selected subject, selected textbook, and selected chapter/unit.

STRICT ISOLATION RULES:
1. Generate content ONLY for the exact subject "${cleanSubject}" and the selected textbook/chapter below. NEVER pull topics from any other subject or textbook.
2. If textbook/chapter text or a file is provided below, ground every definition, concept, example, summary, and MCQ in that exact textbook content. If only syllabus unit topics and textbook title/author are provided, teach those exact chapter/unit topics accurately as treated in that standard textbook—never invent quotes or page citations.
3. Use clear, simple English that an undergraduate beginner can easily understand, while preserving accurate university exam terminology.

ACADEMIC CONTEXT:
${contextHeader}

${cleanSourceText ? `PROVIDED TEXTBOOK / CHAPTER / UNIT CONTENT:\n"""\n${cleanSourceText}\n"""\n` : ''}
Generate a complete, well-structured Chapter Study Kit containing:
- chapterSummary: A clear 1-paragraph summary of the selected chapter/unit.
- introduction: How this chapter fits into "${cleanSubject}".
- beginnerExplanation: Simple-English intuitive explanation with everyday clarity.
- importantConcepts: 5 to 7 essential terms/concepts & crisp definitions (term + meaning).
- mainConcepts: 3 core conceptual pillars (title, summary, and 3-4 keyPoints each) suitable for both Concept Notes and Mind Map branches.
- stepByStep: 4 to 6 step-by-step points explaining how to apply or study this chapter.
- formulas: 0 to 4 key formulas, accounting rules, laws, or syntax patterns (label, expression, explanation). Leave empty array if purely theoretical.
- solvedExamples: 1 to 2 clear worked examples or case applications (title, problemOrScenario, steps, solution).
- realLifeApplications: 3 practical real-world or industry applications.
- keyTakeaways: 4 to 5 exam-ready revision bullet points.
- quiz: 5 to 6 chapter-wise Multiple Choice Questions (question, 4 options, correctIndex 0-3, explanation) strictly testing "${cleanChapter || cleanSubject}".`;

    const currentStatus = getStudentByokStatus(auth.studentId);
    const useGeminiNative = currentStatus.activeProvider === 'google_gemini';

    let jsonText = '';
    if (useGeminiNative) {
      byok = resolveStudentGeminiClient(auth.studentId, 'degree_study_kit');
      const contents = extraParts.length > 0 ? [...extraParts, { text: promptText }] : promptText;
      jsonText = await generateDegreeJsonWithRetry(byok.ai, contents, {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            chapterSummary: { type: Type.STRING },
            introduction: { type: Type.STRING },
            beginnerExplanation: { type: Type.STRING },
            importantConcepts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  term: { type: Type.STRING },
                  meaning: { type: Type.STRING },
                },
                required: ['term', 'meaning'],
              },
            },
            mainConcepts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  keyPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
                },
                required: ['title', 'summary', 'keyPoints'],
              },
            },
            stepByStep: { type: Type.ARRAY, items: { type: Type.STRING } },
            formulas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  expression: { type: Type.STRING },
                  explanation: { type: Type.STRING },
                },
                required: ['label', 'expression', 'explanation'],
              },
            },
            solvedExamples: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  problemOrScenario: { type: Type.STRING },
                  steps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  solution: { type: Type.STRING },
                },
                required: ['title', 'problemOrScenario', 'steps', 'solution'],
              },
            },
            realLifeApplications: { type: Type.ARRAY, items: { type: Type.STRING } },
            keyTakeaways: { type: Type.ARRAY, items: { type: Type.STRING } },
            quiz: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  correctIndex: { type: Type.INTEGER },
                  explanation: { type: Type.STRING },
                },
                required: ['question', 'options', 'correctIndex', 'explanation'],
              },
            },
          },
          required: [
            'chapterSummary',
            'introduction',
            'beginnerExplanation',
            'importantConcepts',
            'mainConcepts',
            'stepByStep',
            'formulas',
            'solvedExamples',
            'realLifeApplications',
            'keyTakeaways',
            'quiz',
          ],
        },
      });
    } else {
      const inlinePart = extraParts[0]?.inlineData;
      const isImageInline =
        inlinePart && typeof inlinePart.mimeType === 'string' && inlinePart.mimeType.startsWith('image/');
      const canVision =
        isImageInline &&
        (currentStatus.activeProvider === 'xai_grok' ||
          currentStatus.activeProvider === 'openai' ||
          currentStatus.activeProvider === 'anthropic');

      const byokResult = await executeStudentByokCompletion({
        studentId: auth.studentId,
        operation: 'degree_study_kit',
        preferredProvider: currentStatus.activeProvider,
        systemInstruction:
          'Return strictly valid JSON with keys: chapterSummary, introduction, beginnerExplanation, importantConcepts ([{term, meaning}]), mainConcepts ([{title, summary, keyPoints}]), stepByStep (string[]), formulas ([{label, expression, explanation}]), solvedExamples ([{title, problemOrScenario, steps, solution}]), realLifeApplications (string[]), keyTakeaways (string[]), quiz ([{question, options (4), correctIndex (0-3), explanation}]).',
        messages: [{ role: 'user', content: promptText }],
        imagePart: canVision ? inlinePart : undefined,
        expectJson: true,
        maxTokens: 3500,
      });
      jsonText = byokResult.text;
    }

    const parsed = JSON.parse(jsonText);

    const importantConcepts = (Array.isArray(parsed?.importantConcepts) ? parsed.importantConcepts : [])
      .filter((c: any) => typeof c?.term === 'string' && typeof c?.meaning === 'string')
      .slice(0, 10)
      .map((c: any) => ({
        term: sanitizeShortText(c.term, 120),
        meaning: sanitizeShortText(c.meaning, 500),
      }));

    const mainConcepts = (Array.isArray(parsed?.mainConcepts) ? parsed.mainConcepts : [])
      .filter((m: any) => typeof m?.title === 'string')
      .slice(0, 4)
      .map((m: any) => ({
        title: sanitizeShortText(m.title, 120),
        summary: sanitizeShortText(m.summary, 400),
        keyPoints: (Array.isArray(m.keyPoints) ? m.keyPoints : [])
          .filter((p: any) => typeof p === 'string' && p.trim())
          .slice(0, 5)
          .map((p: string) => sanitizeShortText(p, 240)),
      }));

    const quiz = (Array.isArray(parsed?.quiz) ? parsed.quiz : [])
      .filter((q: any) => typeof q?.question === 'string' && Array.isArray(q?.options) && q.options.length >= 2)
      .slice(0, 8)
      .map((q: any, idx: number) => {
        const opts = q.options.slice(0, 4).map((o: any) => sanitizeShortText(String(o || ''), 200));
        while (opts.length < 4) opts.push('None of the above');
        const rawIdx = Number(q.correctIndex);
        const safeIdx = Number.isInteger(rawIdx) && rawIdx >= 0 && rawIdx < opts.length ? rawIdx : 0;
        return {
          id: `tb_q_${Date.now()}_${idx + 1}`,
          question: sanitizeShortText(q.question, 360),
          options: opts,
          correctIndex: safeIdx,
          explanation: sanitizeShortText(q.explanation || 'Review the chapter concepts above.', 450),
        };
      });

    if (byok) byok.recordSuccess();

    return res.json({
      studyKit: {
        chapterSummary: sanitizeShortText(parsed?.chapterSummary, 1400),
        introduction: sanitizeShortText(parsed?.introduction, 1200),
        beginnerExplanation: sanitizeShortText(parsed?.beginnerExplanation, 1600),
        importantConcepts,
        mainConcepts,
        stepByStep: (Array.isArray(parsed?.stepByStep) ? parsed.stepByStep : [])
          .filter((s: any) => typeof s === 'string' && s.trim())
          .slice(0, 7)
          .map((s: string) => sanitizeShortText(s, 300)),
        formulas: (Array.isArray(parsed?.formulas) ? parsed.formulas : [])
          .filter((f: any) => typeof f?.label === 'string' && typeof f?.expression === 'string')
          .slice(0, 5)
          .map((f: any) => ({
            label: sanitizeShortText(f.label, 120),
            expression: sanitizeShortText(f.expression, 240),
            explanation: sanitizeShortText(f.explanation, 320),
          })),
        solvedExamples: (Array.isArray(parsed?.solvedExamples) ? parsed.solvedExamples : [])
          .filter((ex: any) => typeof ex?.title === 'string')
          .slice(0, 3)
          .map((ex: any) => ({
            title: sanitizeShortText(ex.title, 140),
            problemOrScenario: sanitizeShortText(ex.problemOrScenario, 600),
            steps: (Array.isArray(ex.steps) ? ex.steps : [])
              .filter((st: any) => typeof st === 'string' && st.trim())
              .slice(0, 6)
              .map((st: string) => sanitizeShortText(st, 300)),
            solution: sanitizeShortText(ex.solution, 500),
          })),
        realLifeApplications: (Array.isArray(parsed?.realLifeApplications) ? parsed.realLifeApplications : [])
          .filter((a: any) => typeof a === 'string' && a.trim())
          .slice(0, 5)
          .map((a: string) => sanitizeShortText(a, 280)),
        keyTakeaways: (Array.isArray(parsed?.keyTakeaways) ? parsed.keyTakeaways : [])
          .filter((k: any) => typeof k === 'string' && k.trim())
          .slice(0, 6)
          .map((k: string) => sanitizeShortText(k, 280)),
        quiz,
      },
    });
  } catch (err: any) {
    const cleanErr = sanitizeSecretString(err, byok?.apiKey);
    console.error('Degree study kit generation failed:', cleanErr);
    if (byok) byok.recordFailure(cleanErr, err?.status);
    return sendMappedAiError(res, err, 'Failed to generate structured textbook study kit.', byok?.apiKey, auth.studentId);
  }
});

// -------------------------------------------------------------
// SCOPED STUDENT SERVER DATA INVENTORY & DELETION ENDPOINTS
// -------------------------------------------------------------
app.get('/api/student-data/summary', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId);
  if (!auth) return;
  const studentId = auth.studentId;

  const aptitudeStore = readAptitudeStore();
  const projectStore = readProjectSubmissionsStore();
  const weeklyStore = readWeeklyQuizStore();

  return res.json({
    studentId,
    aptitudeAttemptsCount: Array.isArray(aptitudeStore[studentId]) ? aptitudeStore[studentId].length : 0,
    weeklyQuizAttemptsCount: Array.isArray(weeklyStore.attemptsByStudent[studentId])
      ? weeklyStore.attemptsByStudent[studentId].length
      : 0,
    projectSubmissionsCount: Array.isArray(projectStore[studentId]) ? projectStore[studentId].length : 0,
  });
});

app.post('/api/student-data/migrate', (req, res) => {
  const fromStudentId = sanitizeStudentId(req.body?.fromStudentId);
  const toStudentId = sanitizeStudentId(req.body?.toStudentId);

  if (!fromStudentId || !toStudentId) {
    return res.status(400).json({ error: 'Both fromStudentId and toStudentId are required.' });
  }
  const authFrom = requireAuthenticatedStudent(req, res, fromStudentId);
  if (!authFrom) return;
  const authTo = requireAuthenticatedStudent(req, res, toStudentId);
  if (!authTo) return;

  if (fromStudentId === toStudentId) {
    return res.json({ ok: true, migratedRecords: 0, studentId: toStudentId });
  }

  let migratedRecords = 0;

  // 1. Aptitude store migration
  const aptitudeStore = readAptitudeStore();
  const fromAptitude = Array.isArray(aptitudeStore[fromStudentId]) ? aptitudeStore[fromStudentId] : [];
  if (fromAptitude.length > 0) {
    const toAptitude = Array.isArray(aptitudeStore[toStudentId]) ? aptitudeStore[toStudentId] : [];
    const remapped = fromAptitude.map((a: any) => ({ ...a, studentId: toStudentId }));
    const merged = [...toAptitude, ...remapped].filter(
      (v, idx, arr) => arr.findIndex((t) => t.id === v.id) === idx
    );
    aptitudeStore[toStudentId] = merged;
    delete aptitudeStore[fromStudentId];
    writeAptitudeStore(aptitudeStore);
    migratedRecords += remapped.length;
  }

  // 2. Project submissions store migration
  const projectStore = readProjectSubmissionsStore();
  const fromProjects = Array.isArray(projectStore[fromStudentId]) ? projectStore[fromStudentId] : [];
  if (fromProjects.length > 0) {
    const toProjects = Array.isArray(projectStore[toStudentId]) ? projectStore[toStudentId] : [];
    const remapped = fromProjects.map((p: any) => ({ ...p, studentId: toStudentId }));
    const merged = [...toProjects, ...remapped].filter(
      (v, idx, arr) =>
        arr.findIndex(
          (t) =>
            t.projectId === v.projectId &&
            (t.submittedAt === v.submittedAt || t.submissionVersion === v.submissionVersion)
        ) === idx
    );
    projectStore[toStudentId] = merged;
    delete projectStore[fromStudentId];
    writeProjectSubmissionsStore(projectStore);
    migratedRecords += remapped.length;
  }

  // 3. Weekly quiz attempts store migration
  const weeklyStore = readWeeklyQuizStore();
  const fromWeekly = Array.isArray(weeklyStore.attemptsByStudent[fromStudentId])
    ? weeklyStore.attemptsByStudent[fromStudentId]
    : [];
  if (fromWeekly.length > 0) {
    const toWeekly = Array.isArray(weeklyStore.attemptsByStudent[toStudentId])
      ? weeklyStore.attemptsByStudent[toStudentId]
      : [];
    const remapped = fromWeekly.map((w: any) => ({ ...w, studentId: toStudentId }));
    const merged = [...toWeekly, ...remapped].filter(
      (v, idx, arr) =>
        arr.findIndex(
          (t) =>
            (t.attemptId && t.attemptId === v.attemptId) ||
            (t.quizId === v.quizId && t.completedAt === v.completedAt)
        ) === idx
    );
    weeklyStore.attemptsByStudent[toStudentId] = merged;
    delete weeklyStore.attemptsByStudent[fromStudentId];
    writeWeeklyQuizStore(weeklyStore);
    migratedRecords += remapped.length;
  }

  return res.json({
    ok: true,
    fromStudentId,
    toStudentId,
    migratedRecords,
  });
});

function purgeStudentServerRecords(studentId: string, includeByok: boolean): number {
  let deletedRecords = 0;

  const aptitudeStore = readAptitudeStore();
  if (Object.prototype.hasOwnProperty.call(aptitudeStore, studentId)) {
    deletedRecords += Array.isArray(aptitudeStore[studentId]) ? aptitudeStore[studentId].length : 1;
    delete aptitudeStore[studentId];
    writeAptitudeStore(aptitudeStore);
  }

  const projectStore = readProjectSubmissionsStore();
  if (Object.prototype.hasOwnProperty.call(projectStore, studentId)) {
    deletedRecords += Array.isArray(projectStore[studentId]) ? projectStore[studentId].length : 1;
    delete projectStore[studentId];
    writeProjectSubmissionsStore(projectStore);
  }

  const weeklyStore = readWeeklyQuizStore();
  if (Object.prototype.hasOwnProperty.call(weeklyStore.attemptsByStudent, studentId)) {
    deletedRecords += Array.isArray(weeklyStore.attemptsByStudent[studentId])
      ? weeklyStore.attemptsByStudent[studentId].length
      : 1;
    delete weeklyStore.attemptsByStudent[studentId];
    writeWeeklyQuizStore(weeklyStore);
  }

  if (includeByok) {
    deleteStudentByokKey(studentId, 'all');
  }

  return deletedRecords;
}

app.delete('/api/student-data', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId || req.body?.studentId);
  if (!auth) return;
  const studentId = auth.studentId;
  const includeByok = req.query.includeByok === 'true' || req.body?.includeByok === true;
  const deletedRecords = purgeStudentServerRecords(studentId, includeByok);

  return res.json({
    deleted: true,
    studentId,
    deletedRecords,
  });
});

// -------------------------------------------------------------
// PROVIDER MATRIX, STUDENT PRIVACY & COMPLIANCE ROUTES
// -------------------------------------------------------------
app.get('/api/providers/status', (req, res) => {
  const auth = getAuthenticatedStudent(req);
  return res.json(getStudentProviderMatrix(auth?.studentId || null));
});

app.get('/api/privacy/overview', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId);
  if (!auth) return;

  const studentId = auth.studentId;
  const aptitudeStore = readAptitudeStore();
  const projectStore = readProjectSubmissionsStore();
  const weeklyStore = readWeeklyQuizStore();
  const securityMeta = getRegisteredAccountSecurityMeta(studentId);
  const byokStatus = getStudentByokStatus(studentId);
  const providerMatrix = getStudentProviderMatrix(studentId);

  return res.json({
    student: {
      studentId: auth.studentId,
      username: auth.username,
      displayName: auth.displayName,
    },
    compliance: providerMatrix.compliance,
    byokStatus,
    providers: providerMatrix.providers,
    hasAnyLiveAiReady: providerMatrix.hasAnyLiveAiReady,
    activeFallbackName: providerMatrix.activeFallbackName,
    serverDataCounts: {
      aptitudeAttempts: Array.isArray(aptitudeStore[studentId]) ? aptitudeStore[studentId].length : 0,
      weeklyQuizAttempts: Array.isArray(weeklyStore.attemptsByStudent[studentId])
        ? weeklyStore.attemptsByStudent[studentId].length
        : 0,
      projectSubmissions: Array.isArray(projectStore[studentId]) ? projectStore[studentId].length : 0,
    },
    securityStatus: {
      passwordHashing: 'scrypt (per-user 16-byte random salt)',
      sessionCookie: 'HMAC-SHA256 signed HttpOnly cookie with SameSite protection',
      apiKeyEncryption: 'AES-256-GCM bound to studentId AAD',
      accountIsolation: 'Server-enforced session ownership checks per studentId',
      accountCreatedAt: securityMeta.createdAt,
      accountUpdatedAt: securityMeta.updatedAt,
    },
    dataCollectionPurposes: [
      {
        category: 'Account Credentials & Session',
        fields: 'Username, Display Name, Salted Scrypt Passcode Hash',
        purpose: 'Authenticate your private student session and isolate your API key & progress from other students.',
        whereStored: 'Server JSON store (protected file permissions, salted hash only)',
      },
      {
        category: 'Age Group & Parent/Guardian Authorization Status',
        fields: 'Declared Age (optional), Age Group (Under 18 / 18+), Guardian Consent & Guardian BYOK Authorization Flags',
        purpose: 'Enforce age-appropriate AI provider compliance (enable 18+ BYOK or 13–17 parent/guardian-managed OpenAI/Mistral setup, block 18+-only providers under 18, and strip minor identifiers).',
        whereStored: 'Server student account record + browser profile',
      },
      {
        category: 'Academic Progress & Assessments',
        fields: 'Aptitude mock attempts, Weekly quiz scores, Project milestone submissions',
        purpose: 'Track study history, weak topics, and non-repeating test generation for your account.',
        whereStored: 'Server JSON store (scoped by studentId) & local browser workspace',
      },
      {
        category: 'Authorized AI Keys (18+ BYOK or 13–17 Parent/Guardian OpenAI/Mistral)',
        fields: 'AES-256-GCM encrypted provider key (Gemini, xAI Grok, OpenAI, Anthropic, Mistral, or Groq) + masked last-4 digits + usage counts',
        purpose: 'Allow verified 18+ students—and ages 13–17 with parent/guardian consent & authorization for OpenAI or Mistral—to connect an authorized key under their own or guardian provider quota, separate from PathFinder AI subscription rules.',
        whereStored: 'Server encrypted vault (AES-256-GCM per studentId/provider); never placed in browser storage',
      },
    ],
  });
});

app.post('/api/privacy/settings', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.body?.studentId);
  if (!auth) return;

  const updated = updateStudentComplianceState(auth.studentId, req.body || {});
  if (!updated.ok) {
    return res.status(updated.status).json({ error: updated.error });
  }

  // Reconcile stored BYOK slots with updated age/guardian authorization (auto-disconnects any newly ineligible slots)
  reconcileByokVaultWithCompliance(auth.studentId);

  const providerMatrix = getStudentProviderMatrix(auth.studentId);
  return res.json({
    ok: true,
    student: updated.account,
    compliance: updated.account.compliance,
    byokStatus: getStudentByokStatus(auth.studentId),
    providers: providerMatrix.providers,
  });
});

app.delete('/api/privacy/account', (req, res) => {
  const auth = requireAuthenticatedStudent(req, res, req.query.studentId || req.body?.studentId);
  if (!auth) return;

  const studentId = auth.studentId;
  const deletedRecords = purgeStudentServerRecords(studentId, true);
  const deletedAccount = deleteStudentAccountRecord(studentId);
  clearStudentSessionCookie(req, res);

  return res.json({
    deleted: true,
    accountDeleted: deletedAccount,
    deletedServerRecords: deletedRecords,
  });
});

// -------------------------------------------------------------
// ADMIN AUTHENTICATION & AI HEALTH MONITORING ROUTES
// -------------------------------------------------------------
app.get('/api/admin/session', (req, res) => {
  const configState = getAdminConfigurationState();
  return res.json({
    authenticated: isAdminAuthenticated(req),
    ...configState,
  });
});

app.post('/api/admin/claim', (req, res) => {
  if (!validateSameOriginForMutation(req)) {
    return res.status(403).json({ error: 'Cross-origin request rejected.' });
  }
  const rl = authRateLimiter.check(`admin_claim:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many setup attempts. Retry in ${rl.retryAfterSeconds} seconds.`,
    });
  }

  const result = claimInitialAdminPasscode(req.body?.passcode);
  if (!result.ok) {
    return res.status(result.status).json({ error: result.error });
  }
  setAdminSessionCookie(req, res);
  return res.status(201).json({
    authenticated: true,
    ...getAdminConfigurationState(),
  });
});

app.post('/api/admin/login', (req, res) => {
  if (!validateSameOriginForMutation(req)) {
    return res.status(403).json({ error: 'Cross-origin request rejected.' });
  }
  const rl = authRateLimiter.check(`admin_login:${getClientIpKey(req)}`);
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.retryAfterSeconds));
    return res.status(429).json({
      error: `Too many administrator login attempts. Retry in ${rl.retryAfterSeconds} seconds.`,
    });
  }

  const configState = getAdminConfigurationState();
  if (configState.needsSetup) {
    return res.status(400).json({
      error: 'Administrator passcode has not been set up yet. Complete first-time Admin Setup first.',
      needsSetup: true,
    });
  }

  if (!verifyAdminPasscode(req.body?.passcode)) {
    return res.status(401).json({ error: 'Invalid administrator passcode.' });
  }

  setAdminSessionCookie(req, res);
  return res.json({
    authenticated: true,
    ...getAdminConfigurationState(),
  });
});

app.post('/api/admin/logout', (req, res) => {
  if (!validateSameOriginForMutation(req)) {
    return res.status(403).json({ error: 'Cross-origin request rejected.' });
  }
  clearAdminSessionCookie(req, res);
  return res.json({ authenticated: false });
});

app.get('/api/admin/ai-health', (req, res) => {
  if (!requireAuthenticatedAdmin(req, res)) return;
  return res.json(getAdminAiHealthReport());
});

app.post('/api/admin/providers/test', async (req, res) => {
  if (!requireAuthenticatedAdmin(req, res)) return;
  const requestedId = typeof req.body?.providerId === 'string' ? req.body.providerId : null;
  const targetIds: AiProviderId[] = requestedId
    ? ([requestedId] as AiProviderId[])
    : AI_PROVIDER_REGISTRY.filter((p) => p.category !== 'student_byok').map((p) => p.id);

  const results = [];
  for (const id of targetIds) {
    results.push(await testPlatformProviderConnection(id));
  }

  return res.json({
    results,
    report: getAdminAiHealthReport(),
  });
});

// -------------------------------------------------------------
// YOUTUBE PLAYLIST VIDEO RETRIEVAL ENDPOINT (FULL PAGINATION)
// -------------------------------------------------------------
app.get('/api/youtube/playlist', async (req, res) => {
  const rawInput =
    typeof req.query.playlistId === 'string'
      ? req.query.playlistId
      : typeof req.query.url === 'string'
      ? req.query.url
      : '';
  const forceRefresh = req.query.refresh === 'true' || req.query.refresh === '1';

  if (!rawInput.trim()) {
    return res.status(400).json({
      ok: false,
      error: 'Missing playlistId or url query parameter.',
      videos: [],
    });
  }

  const result = await fetchYouTubePlaylistVideos(rawInput, { forceRefresh });
  if (!result.ok) {
    const statusCode = result.error.includes('Invalid YouTube playlist') ? 400 : 502;
    return res.status(statusCode).json(result);
  }

  return res.json(result);
});

app.get('/api/youtube/verify', async (req, res) => {
  const rawVideoId =
    typeof req.query.videoId === 'string'
      ? req.query.videoId
      : typeof req.query.url === 'string'
      ? req.query.url
      : '';
  const expectedTitle =
    typeof req.query.expectedTitle === 'string' ? req.query.expectedTitle : undefined;

  if (!rawVideoId.trim()) {
    return res.status(400).json({
      ok: false,
      exists: false,
      embeddable: false,
      error: 'Missing videoId or url query parameter.',
    });
  }

  const result = await verifyYouTubeVideoById(rawVideoId, expectedTitle);
  return res.status(result.ok ? 200 : result.error === 'Invalid YouTube video ID.' ? 400 : 200).json(result);
});

// -------------------------------------------------------------
// MULTILINGUAL API SETUP GUIDE & ERROR TRANSLATION ENDPOINTS (22 LANGUAGES)
// -------------------------------------------------------------
app.get('/api/i18n/languages', (_req, res) => {
  return res.json({
    ok: true,
    languages: getAvailableScheduledLanguages(),
  });
});

app.post('/api/i18n/translate', (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const languageCode = typeof body.languageCode === 'string' ? body.languageCode : 'en';
  const rawError = typeof body.errorText === 'string' ? sanitizeSecretString(body.errorText) : '';
  const payload = translateSetupBundle({
    languageCode,
    errorText: rawError,
  });
  return res.json(payload);
});

// Mount Vite middleware only in dev mode; serve static production bundle cleanly on Cloud Run
async function startServer() {
  assertSessionSecretConfigured();
  assertByokVaultKeyConfigured();

  const distDir = path.resolve(__dirname, 'dist');
  const distIndexPath = path.join(distDir, 'index.html');
  const hasDistBuild = fs.existsSync(distIndexPath);
  const isDevLifecycle =
    process.env.npm_lifecycle_event === 'dev' ||
    process.argv.some((arg) => arg.includes('tsx'));
  const useViteDevMiddleware = !isProd && (isDevLifecycle || !hasDistBuild);

  if (useViteDevMiddleware) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      if (fs.existsSync(distIndexPath)) {
        res.sendFile(distIndexPath);
      } else {
        res.status(200).send('PathFinder AI Server Ready');
      }
    });
  }

  const httpServer = http.createServer(app);
  const liveWss = new WebSocketServer({ noServer: true, maxPayload: 1024 * 1024 });

  httpServer.on('upgrade', (request, socket, head) => {
    try {
      const host = request.headers.host || 'localhost';
      const url = new URL(request.url || '/', `http://${host}`);
      if (url.pathname === '/api/live-voice') {
        const origin = request.headers.origin;
        if (origin && typeof origin === 'string') {
          try {
            const originHost = new URL(origin).host.toLowerCase();
            const requestHost = String(request.headers['x-forwarded-host'] || request.headers.host || '')
              .split(',')[0]
              .trim()
              .toLowerCase();
            if (requestHost && originHost !== requestHost) {
              socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
              socket.destroy();
              return;
            }
          } catch {
            socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
            socket.destroy();
            return;
          }
        }
        liveWss.handleUpgrade(request, socket, head, (ws) => {
          liveWss.emit('connection', ws, request);
        });
      }
      // Leave other upgrade paths (e.g. Vite) untouched
    } catch {
      socket.destroy();
    }
  });

  liveWss.on('connection', (clientWs: WebSocket, request: http.IncomingMessage) => {
    const auth = getAuthenticatedStudent(request);
    let liveSession: Awaited<ReturnType<GoogleGenAI['live']['connect']>> | null = null;
    let activeByok: ReturnType<typeof resolveStudentGeminiClient> | null = null;
    let isConnecting = false;
    let isClosed = false;

    const sendToClient = (payload: Record<string, unknown>) => {
      if (clientWs.readyState === WebSocket.OPEN) {
        clientWs.send(JSON.stringify(payload));
      }
    };

    const cleanupSession = () => {
      if (isClosed) return;
      isClosed = true;
      if (liveSession) {
        try {
          liveSession.close();
        } catch (err) {
          console.warn('Error closing Gemini Live session:', sanitizeSecretString(err, activeByok?.apiKey));
        }
        liveSession = null;
      }
    };

    if (!auth) {
      sendToClient({
        type: 'error',
        error: 'Please sign in to your student account before starting the English Voice Coach.',
        requiresAuth: true,
      });
      clientWs.close(1008, 'Authentication required');
      return;
    }

    clientWs.on('message', async (rawData) => {
      if (isClosed) return;

      let msg: any;
      try {
        msg = JSON.parse(rawData.toString());
      } catch {
        sendToClient({ type: 'error', error: 'Invalid JSON payload received by voice server.' });
        return;
      }

      if (!msg || typeof msg !== 'object') return;

      if (msg.type === 'start') {
        if (liveSession || isConnecting) return;

        const rl = voiceSessionRateLimiter.check(`voice:${auth.studentId}`);
        if (!rl.allowed) {
          sendToClient({
            type: 'error',
            error: `Too many voice sessions started. Please wait ${rl.retryAfterSeconds} seconds before starting another session.`,
            isQuotaExceeded: true,
          });
          clientWs.close(1008, 'Rate limit exceeded');
          return;
        }

        const currentStatus = getStudentByokStatus(auth.studentId);
        let byok: ReturnType<typeof resolveStudentGeminiClient>;
        try {
          if (
            currentStatus.activeProvider !== 'google_gemini' &&
            !currentStatus.providers.google_gemini?.connected
          ) {
            const geminiEligibility = checkProviderByokAgeEligibility(auth.studentId, 'google_gemini');
            const isAgeRestricted = !geminiEligibility.allowed;
            const activeDesc = BYOK_PROVIDER_CATALOG[currentStatus.activeProvider];
            sendToClient({
              type: 'error',
              error: isAgeRestricted
                ? geminiEligibility.reason ||
                  'Live Gemini Voice coaching strictly requires verified 18+ eligibility under Google Gemini API Additional Terms (guardian consent cannot bypass this). Aptitude Prep and text quizzes remain active under your PathFinder account access rules.'
                : `Real-time Gemini Live audio streaming requires a Google Gemini key when using the live microphone session (your active ${activeDesc.shortName} key powers AI Chat, Study Mentor, Aptitude Prep, Weekly Quizzes, and Textbook Study Kits). Connect Google Gemini or switch provider in Account Settings -> API Configuration.`,
              isApiKeyMissing: !isAgeRestricted,
              isAgeRestricted,
              isProviderUnavailable: true,
            });
            clientWs.close(1008, 'Gemini Live key not connected');
            return;
          }
          byok = resolveStudentGeminiClient(auth.studentId, 'english_voice_coach', { apiVersion: 'v1beta' });
          activeByok = byok;
        } catch (err: any) {
          const isAgeRestricted = !checkProviderByokAgeEligibility(auth.studentId, 'google_gemini').allowed;
          if (err instanceof ByokAccessError) {
            sendToClient({
              type: 'error',
              error: err.message,
              isApiKeyMissing: isAgeRestricted ? false : err.isApiKeyMissing,
              isApiKeyInvalid: err.isApiKeyInvalid,
              isAgeRestricted,
              isProviderUnavailable: true,
            });
          } else {
            sendToClient({
              type: 'error',
              error: 'Live audio voice coaching requires an active Google Gemini key in Account Settings -> API Configuration.',
              isApiKeyMissing: !isAgeRestricted,
              isAgeRestricted,
              isProviderUnavailable: true,
            });
          }
          clientWs.close(1008, 'API key missing');
          return;
        }

        const compliance = getStudentComplianceState(auth.studentId);
        const mode = ALLOWED_MODES.has(msg.mode) ? msg.mode : 'conversation';
        const level = ALLOWED_LEVELS.has(msg.level) ? msg.level : 'intermediate';
        const voiceName = ALLOWED_VOICES.has(msg.voiceName) ? msg.voiceName : 'Zephyr';
        const topic = sanitizeShortText(msg.topic, 150);
        const isMinor =
          Boolean(msg.isMinor) ||
          compliance.ageGroup !== 'adult_18_plus' ||
          compliance.privacySettings.minimizeAiContext;
        const studentName = isMinor ? '' : sanitizeShortText(msg.studentName, 60);
        const category = sanitizeShortText(msg.category, 60);
        const company = sanitizeShortText(msg.company, 80);
        const jobRole = sanitizeShortText(msg.jobRole, 80);
        const degree = sanitizeShortText(msg.degree, 60);
        const experienceLevel = msg.experienceLevel === 'experienced' ? 'experienced' : 'fresher';
        const interviewType = sanitizeShortText(msg.interviewType, 60);
        const selectedSkills: string[] = Array.isArray(msg.selectedSkills)
          ? msg.selectedSkills
              .filter((s: unknown) => typeof s === 'string' && s.trim().length > 0)
              .map((s: string) => sanitizeShortText(s, 60))
              .slice(0, 25)
          : [];

        const isInterviewMode = mode === 'interview' || category === 'interview';
        const activeWords = Array.isArray(msg.activeWords)
          ? msg.activeWords
              .filter((w: unknown) => typeof w === 'string' && w.trim().length > 0)
              .map((w: string) => sanitizeShortText(w, 40))
              .slice(0, 8)
          : [];

        isConnecting = true;
        try {
          const session = await byok.ai.live.connect({
            model: 'gemini-4-live',
            config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: {
                voiceConfig: {
                  prebuiltVoiceConfig: { voiceName },
                },
              },
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              systemInstruction: buildEnglishCoachInstruction({
                mode,
                level,
                topic,
                studentName,
                category: isInterviewMode ? category : category && category !== 'interview' ? category : undefined,
                company: isInterviewMode ? company : undefined,
                jobRole: isInterviewMode ? jobRole : undefined,
                degree: isInterviewMode ? degree : undefined,
                experienceLevel: isInterviewMode ? experienceLevel : undefined,
                interviewType: isInterviewMode ? interviewType : undefined,
                selectedSkills: isInterviewMode ? selectedSkills : [],
                cvFileName: isInterviewMode ? sanitizeShortText(msg.cvFileName, 100) : undefined,
                cvSkills:
                  isInterviewMode && Array.isArray(msg.cvSkills)
                    ? msg.cvSkills
                        .filter((s: unknown) => typeof s === 'string')
                        .map((s: string) => sanitizeShortText(s, 60))
                        .slice(0, 20)
                    : [],
                activeWords,
              }),
            },
            callbacks: {
              onopen: () => {
                byok.recordSuccess();
                sendToClient({ type: 'ready' });
              },
              onmessage: (message: LiveServerMessage) => {
                const content = message.serverContent;

                if (content?.inputTranscription?.text) {
                  sendToClient({
                    type: 'inputTranscript',
                    text: content.inputTranscription.text,
                  });
                }

                if (content?.outputTranscription?.text) {
                  sendToClient({
                    type: 'outputTranscript',
                    text: content.outputTranscription.text,
                  });
                }

                for (const part of content?.modelTurn?.parts ?? []) {
                  if (part.inlineData?.data) {
                    sendToClient({
                      type: 'audio',
                      data: part.inlineData.data,
                    });
                  }
                }

                if (content?.interrupted) {
                  sendToClient({ type: 'interrupted' });
                }

                if (content?.turnComplete) {
                  sendToClient({ type: 'turnComplete' });
                }
              },
              onerror: (err: any) => {
                const cleanErr = sanitizeSecretString(err, byok.apiKey) || 'Gemini Live connection encountered an error.';
                console.error('Gemini Live session error:', cleanErr);
                byok.recordFailure(cleanErr, err?.status);
                sendToClient({ type: 'error', error: cleanErr });
              },
              onclose: (event: any) => {
                sendToClient({
                  type: 'closed',
                  reason: sanitizeSecretString(event?.reason, byok.apiKey) || 'Voice session ended.',
                });
                liveSession = null;
              },
            },
          });

          if (isClosed || clientWs.readyState !== WebSocket.OPEN) {
            try {
              session.close();
            } catch (_) {}
            return;
          }

          liveSession = session;
          isConnecting = false;
          // Greet the student immediately to kick off the active coaching or interview session
          let greetingText = 'Hello! Please greet me warmly and start our Spoken English conversation practice.';
          if (isInterviewMode && company) {
            const skillsPart = selectedSkills.length > 0
              ? ` and my skills (${selectedSkills.slice(0, 5).join(', ')})`
              : '';
            const degreePart = degree ? `, holding a ${degree} degree` : '';
            greetingText = `Hello! Please greet me warmly as my mock interviewer for ${company}${jobRole ? ` for the ${jobRole} position` : ''}${degreePart} at ${experienceLevel} level${skillsPart}. Ask me my very first realistic practice interview question (one question only) to begin.`;
          } else if (isInterviewMode && selectedSkills.length > 0) {
            const skillsListStr = selectedSkills.slice(0, 4).join(', ') + (selectedSkills.length > 4 ? ` and ${selectedSkills.length - 4} more skills` : '');
            const itype = interviewType || 'Technical Mock Interview';
            greetingText = `Hello! Please greet me warmly as my interviewer for our ${itype} focusing on my selected skills: ${skillsListStr} at the ${level} level. Ask me my very first technical question to begin our interview.`;
          } else if (mode === 'grammar') {
            greetingText = `Hello! Please start our Grammar Correction and daily English communication practice${topic ? ` on "${topic}"` : ''}. Give one practical everyday sentence example or ask me a quick question to check my grammar and tenses in simple English.`;
          } else if (mode === 'vocabulary') {
            greetingText = `Hello! Please start our Vocabulary Builder practice${activeWords.length > 0 ? ` using today's words (${activeWords.join(', ')})` : ''}. Teach the first word with its simple meaning, example, and synonym/antonym, and ask me to make a spoken sentence with it.`;
          } else if (topic) {
            greetingText = `Hello! Please greet me warmly and start our Spoken Conversation English practice on "${topic}". Ask me one clear, friendly opening question.`;
          }
          session.sendRealtimeInput({ text: greetingText });
        } catch (err: any) {
          isConnecting = false;
          const cleanErr = sanitizeSecretString(err, byok.apiKey) || 'Failed to start Gemini Live session.';
          console.error('Failed to connect to Gemini Live API:', cleanErr);
          byok.recordFailure(cleanErr, err?.status);
          const isQuota =
            cleanErr.includes('429') ||
            cleanErr.includes('RESOURCE_EXHAUSTED') ||
            cleanErr.includes('Quota exceeded');
          const isAuthErr =
            cleanErr.includes('API_KEY_INVALID') ||
            cleanErr.includes('API key not valid') ||
            cleanErr.includes('PERMISSION_DENIED');
          sendToClient({
            type: 'error',
            error: isAuthErr
              ? 'Your Google Gemini API key was rejected. Please verify or replace it in Account Settings -> API Configuration.'
              : isQuota
              ? 'Your Google Gemini API key quota limit was reached right now. Check usage in Account Settings -> API Configuration.'
              : cleanErr,
            isApiKeyInvalid: isAuthErr,
            isQuotaExceeded: isQuota,
          });
        }
        return;
      }

      if (msg.type === 'audio' && typeof msg.data === 'string' && msg.data.length > 0) {
        if (liveSession) {
          try {
            liveSession.sendRealtimeInput({
              audio: {
                data: msg.data,
                mimeType: 'audio/pcm;rate=16000',
              },
            });
          } catch (err) {
            console.warn('Failed to forward audio chunk to Gemini Live:', sanitizeSecretString(err, activeByok?.apiKey));
          }
        }
        return;
      }

      if (msg.type === 'text' && typeof msg.text === 'string') {
        const cleanText = sanitizeShortText(msg.text, 500);
        if (liveSession && cleanText) {
          try {
            liveSession.sendRealtimeInput({ text: cleanText });
          } catch (err) {
            console.warn('Failed to forward text prompt to Gemini Live:', sanitizeSecretString(err, activeByok?.apiKey));
          }
        }
        return;
      }

      if (msg.type === 'stop') {
        cleanupSession();
        sendToClient({ type: 'closed', reason: 'Session stopped by user.' });
      }
    });

    clientWs.on('close', cleanupSession);
    clientWs.on('error', cleanupSession);
  });

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`PathFinder Full-Stack Server running on port ${PORT} [${isProd ? 'production' : 'development'}]`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
