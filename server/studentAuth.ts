import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type http from 'http';
import type express from 'express';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.resolve(__dirname, '..', '.data');
const ACCOUNTS_FILE = path.join(DATA_DIR, 'student_accounts.json');
const SESSION_SECRET_FILE = path.join(DATA_DIR, '.session_secret');

export const SESSION_COOKIE_NAME = 'pf_student_session';
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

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
  guardianByokAuthorized: boolean;
  guardianByokAuthorizedAt: string | null;
  privacySettings: StudentPrivacySettings;
}

export function isMinorUnder13Compliance(compliance: StudentComplianceState): boolean {
  return typeof compliance.declaredAge === 'number' && compliance.declaredAge < 13;
}

export function isMinorUnder15Compliance(compliance: StudentComplianceState): boolean {
  return typeof compliance.declaredAge === 'number' && compliance.declaredAge < 15;
}

export function isMinor13To17Compliance(compliance: StudentComplianceState): boolean {
  if (typeof compliance.declaredAge === 'number') {
    return compliance.declaredAge >= 13 && compliance.declaredAge < 18;
  }
  return compliance.ageGroup === 'under_18';
}

export function isMinor15To17Compliance(compliance: StudentComplianceState): boolean {
  if (typeof compliance.declaredAge === 'number') {
    return compliance.declaredAge >= 15 && compliance.declaredAge < 18;
  }
  return compliance.ageGroup === 'under_18';
}

export interface StudentAccountRecord {
  studentId: string;
  username: string;
  displayName: string;
  passcodeSalt: string;
  passcodeHash: string;
  compliance?: StudentComplianceState;
  createdAt: string;
  updatedAt: string;
}

export interface AuthenticatedStudent {
  studentId: string;
  username: string;
  displayName: string;
  compliance: StudentComplianceState;
}

let cachedSessionSecret: Buffer | null = null;

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function validateSecretValue(raw: string | undefined, secretName: string): string {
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
      `Invalid ${secretName}. Must be a secure random secret of at least 32 characters without placeholder words (e.g. changeme, example, MY_SESSION_SECRET).`
    );
  }
  return trimmed;
}

function getSessionSecret(): Buffer {
  if (cachedSessionSecret) return cachedSessionSecret;

  const envSecret = process.env.SESSION_SECRET;
  const trimmed = typeof envSecret === 'string' ? envSecret.trim() : '';
  const lower = trimmed.toLowerCase();
  const isPlaceholder =
    lower.includes('my_session_secret') ||
    lower.includes('my_byok_encryption_key') ||
    lower.includes('changeme') ||
    lower.includes('example');

  if (trimmed && !isPlaceholder) {
    if (trimmed.length < 32) {
      console.warn('SESSION_SECRET is shorter than 32 characters; stretching via scrypt for session signing.');
      cachedSessionSecret = crypto.scryptSync(trimmed, 'pathfinder-session-salt-v1', 32);
    } else {
      cachedSessionSecret = crypto.createHash('sha256').update(trimmed).digest();
    }
    return cachedSessionSecret;
  }

  if (process.env.NODE_ENV === 'production') {
    console.warn(
      trimmed
        ? 'Placeholder SESSION_SECRET detected in environment; using server-generated persisted random session secret.'
        : 'SESSION_SECRET not set in environment; using server-generated persisted random session secret.'
    );
  }

  // Generate cryptographically random secret and persist in DATA_DIR (with in-memory fallback)
  try {
    ensureDataDir();
    if (fs.existsSync(SESSION_SECRET_FILE)) {
      const hex = fs.readFileSync(SESSION_SECRET_FILE, 'utf-8').trim();
      if (/^[0-9a-f]{64}$/i.test(hex)) {
        cachedSessionSecret = Buffer.from(hex, 'hex');
        return cachedSessionSecret;
      }
    }
    const generated = crypto.randomBytes(32);
    fs.writeFileSync(SESSION_SECRET_FILE, generated.toString('hex'), { encoding: 'utf-8', mode: 0o600 });
    cachedSessionSecret = generated;
    return cachedSessionSecret;
  } catch {
    cachedSessionSecret = crypto.randomBytes(32);
    return cachedSessionSecret;
  }
}

export function assertSessionSecretConfigured(): void {
  getSessionSecret();
}

export function sanitizeAccountStudentId(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 80);
}

export function normalizeUsername(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.trim().toLowerCase().replace(/[^a-z0-9_.-]/g, '').slice(0, 48);
}

export function validateUsernameFormat(raw: unknown): { valid: boolean; username: string; error?: string } {
  if (typeof raw !== 'string') {
    return { valid: false, username: '', error: 'Username is required.' };
  }
  const trimmed = raw.trim();
  if (!/^[a-zA-Z0-9_.-]{3,40}$/.test(trimmed)) {
    return {
      valid: false,
      username: '',
      error: 'Username must be 3 to 40 characters using only letters, numbers, dots, underscores, or hyphens.',
    };
  }
  return { valid: true, username: trimmed.toLowerCase() };
}

export function validatePasscodeStrength(raw: unknown): { valid: boolean; passcode: string; error?: string } {
  if (typeof raw !== 'string') {
    return { valid: false, passcode: '', error: 'Account passcode is required.' };
  }
  if (raw.length < 6 || raw.length > 128) {
    return {
      valid: false,
      passcode: '',
      error: 'Passcode must be between 6 and 128 characters long.',
    };
  }
  return { valid: true, passcode: raw };
}

function readAccountsStore(): Record<string, StudentAccountRecord> {
  try {
    if (!fs.existsSync(ACCOUNTS_FILE)) return {};
    const raw = fs.readFileSync(ACCOUNTS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (err) {
    console.warn('Could not read student accounts store:', err);
    return {};
  }
}

function writeAccountsStore(store: Record<string, StudentAccountRecord>): void {
  ensureDataDir();
  const tmpFile = `${ACCOUNTS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), { encoding: 'utf-8', mode: 0o600 });
  fs.renameSync(tmpFile, ACCOUNTS_FILE);
}

function hashPasscode(passcode: string, saltHex?: string): { saltHex: string; hashHex: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64, { N: 16384, r: 8, p: 1 });
  return { saltHex: salt, hashHex: derived.toString('hex') };
}

function verifyPasscode(passcode: string, saltHex: string, storedHashHex: string): boolean {
  try {
    const derived = crypto.scryptSync(passcode, saltHex, 64, { N: 16384, r: 8, p: 1 });
    const storedBuf = Buffer.from(storedHashHex, 'hex');
    if (derived.length !== storedBuf.length) return false;
    return crypto.timingSafeEqual(derived, storedBuf);
  } catch {
    return false;
  }
}

export function normalizeComplianceState(raw?: Partial<StudentComplianceState> | null): StudentComplianceState {
  const age =
    typeof raw?.declaredAge === 'number' &&
    Number.isInteger(raw.declaredAge) &&
    raw.declaredAge >= 5 &&
    raw.declaredAge <= 100
      ? raw.declaredAge
      : undefined;

  let ageGroup: StudentAgeGroup = 'unverified';
  if (age !== undefined) {
    ageGroup = age < 18 ? 'under_18' : 'adult_18_plus';
  } else if (raw?.ageGroup === 'under_18' || raw?.ageGroup === 'adult_18_plus') {
    ageGroup = raw.ageGroup;
  }

  const isEligibleForGuardianByokFlag =
    ageGroup === 'under_18' && (age === undefined || (age >= 13 && age < 18));
  const rawParentalConsent = Boolean(raw?.parentalConsentConfirmed);
  const rawGuardianByok = Boolean(raw?.guardianByokAuthorized);
  const parentalConsentConfirmed = rawParentalConsent || (isEligibleForGuardianByokFlag && rawGuardianByok);
  const guardianByokAuthorized = Boolean(isEligibleForGuardianByokFlag && parentalConsentConfirmed && rawGuardianByok);

  return {
    ageGroup,
    declaredAge: age,
    parentalConsentConfirmed,
    parentalConsentAt: parentalConsentConfirmed
      ? (typeof raw?.parentalConsentAt === 'string' && raw.parentalConsentAt ? raw.parentalConsentAt : null)
      : null,
    guardianByokAuthorized,
    guardianByokAuthorizedAt: guardianByokAuthorized
      ? (typeof raw?.guardianByokAuthorizedAt === 'string' && raw.guardianByokAuthorizedAt
          ? raw.guardianByokAuthorizedAt
          : null)
      : null,
    privacySettings: {
      minimizeAiContext: raw?.privacySettings?.minimizeAiContext ?? (ageGroup === 'under_18'),
      allowPersonalization: raw?.privacySettings?.allowPersonalization ?? true,
    },
  };
}

export function registerStudentAccount(params: {
  username: unknown;
  passcode: unknown;
  displayName?: unknown;
  studentId?: unknown;
  declaredAge?: unknown;
  ageGroup?: unknown;
  parentalConsentConfirmed?: unknown;
  guardianByokAuthorized?: unknown;
}): { ok: true; account: AuthenticatedStudent } | { ok: false; status: number; error: string } {
  const userCheck = validateUsernameFormat(params.username);
  if (!userCheck.valid) {
    return { ok: false, status: 400, error: userCheck.error || 'Invalid username.' };
  }

  const passCheck = validatePasscodeStrength(params.passcode);
  if (!passCheck.valid) {
    return { ok: false, status: 400, error: passCheck.error || 'Invalid passcode.' };
  }

  const store = readAccountsStore();

  // Enforce unique username across all accounts
  const usernameTaken = Object.values(store).some(
    (acc) => acc.username.toLowerCase() === userCheck.username
  );
  if (usernameTaken) {
    return {
      ok: false,
      status: 409,
      error: 'This username is already registered. Please sign in instead or choose another username.',
    };
  }

  let targetStudentId = sanitizeAccountStudentId(params.studentId);
  if (targetStudentId) {
    if (store[targetStudentId]) {
      return {
        ok: false,
        status: 409,
        error: 'This student profile already has a protected account. Please sign in with its passcode.',
      };
    }
  } else {
    targetStudentId = `stu_${crypto.randomBytes(8).toString('hex')}`;
  }

  const rawDisplay =
    typeof params.displayName === 'string'
      ? params.displayName.replace(/[\r\n\t]+/g, ' ').trim().slice(0, 80)
      : '';
  const displayName = rawDisplay || userCheck.username;
  const now = new Date().toISOString();
  const { saltHex, hashHex } = hashPasscode(passCheck.passcode);

  const parsedAge =
    typeof params.declaredAge === 'number' && Number.isInteger(params.declaredAge)
      ? params.declaredAge
      : typeof params.declaredAge === 'string' && /^\d+$/.test(params.declaredAge.trim())
      ? Number.parseInt(params.declaredAge.trim(), 10)
      : undefined;

  const requestedAgeGroup: StudentAgeGroup | undefined =
    params.ageGroup === 'under_18' || params.ageGroup === 'adult_18_plus' || params.ageGroup === 'unverified'
      ? params.ageGroup
      : undefined;

  const guardianAuthorizedInput = Boolean(params.guardianByokAuthorized);
  const parentalConfirmed = Boolean(params.parentalConsentConfirmed) || guardianAuthorizedInput;
  const compliance = normalizeComplianceState({
    declaredAge: parsedAge,
    ageGroup: requestedAgeGroup,
    parentalConsentConfirmed: parentalConfirmed,
    parentalConsentAt: parentalConfirmed ? now : null,
    guardianByokAuthorized: guardianAuthorizedInput,
    guardianByokAuthorizedAt: guardianAuthorizedInput ? now : null,
  });

  store[targetStudentId] = {
    studentId: targetStudentId,
    username: userCheck.username,
    displayName,
    passcodeSalt: saltHex,
    passcodeHash: hashHex,
    compliance,
    createdAt: now,
    updatedAt: now,
  };
  writeAccountsStore(store);

  return {
    ok: true,
    account: {
      studentId: targetStudentId,
      username: userCheck.username,
      displayName,
      compliance,
    },
  };
}

export function authenticateStudentCredentials(params: {
  identifier: unknown;
  passcode: unknown;
}): { ok: true; account: AuthenticatedStudent } | { ok: false; status: number; error: string } {
  const rawIdentifier = typeof params.identifier === 'string' ? params.identifier.trim() : '';
  const passcode = typeof params.passcode === 'string' ? params.passcode : '';

  if (!rawIdentifier || !passcode) {
    return { ok: false, status: 400, error: 'Username and passcode are required.' };
  }

  const store = readAccountsStore();
  const normalizedUser = rawIdentifier.toLowerCase();
  const cleanId = sanitizeAccountStudentId(rawIdentifier);

  const matched =
    Object.values(store).find((acc) => acc.username.toLowerCase() === normalizedUser) ||
    (cleanId ? store[cleanId] : undefined);

  if (!matched || !verifyPasscode(passcode, matched.passcodeSalt, matched.passcodeHash)) {
    return { ok: false, status: 401, error: 'Invalid username or passcode.' };
  }

  return {
    ok: true,
    account: {
      studentId: matched.studentId,
      username: matched.username,
      displayName: matched.displayName,
      compliance: normalizeComplianceState(matched.compliance),
    },
  };
}

export function changeStudentPasscode(params: {
  studentId: string;
  currentPasscode: unknown;
  newPasscode: unknown;
}): { ok: true } | { ok: false; status: number; error: string } {
  const store = readAccountsStore();
  const existing = store[params.studentId];
  if (!existing) {
    return { ok: false, status: 404, error: 'Student account not found.' };
  }

  const cur = typeof params.currentPasscode === 'string' ? params.currentPasscode : '';
  if (!cur || !verifyPasscode(cur, existing.passcodeSalt, existing.passcodeHash)) {
    return { ok: false, status: 401, error: 'Current passcode is incorrect.' };
  }

  const passCheck = validatePasscodeStrength(params.newPasscode);
  if (!passCheck.valid) {
    return { ok: false, status: 400, error: passCheck.error || 'New passcode is invalid.' };
  }

  const { saltHex, hashHex } = hashPasscode(passCheck.passcode);
  store[params.studentId] = {
    ...existing,
    passcodeSalt: saltHex,
    passcodeHash: hashHex,
    updatedAt: new Date().toISOString(),
  };
  writeAccountsStore(store);
  return { ok: true };
}

export function accountExistsForStudentId(studentId: string): boolean {
  const clean = sanitizeAccountStudentId(studentId);
  if (!clean) return false;
  const store = readAccountsStore();
  return Boolean(store[clean]);
}

export function getStudentComplianceState(studentId: string): StudentComplianceState {
  const clean = sanitizeAccountStudentId(studentId);
  if (!clean) return normalizeComplianceState(null);
  const store = readAccountsStore();
  const existing = store[clean];
  return normalizeComplianceState(existing?.compliance);
}

export function updateStudentComplianceState(
  studentId: string,
  updates: {
    declaredAge?: unknown;
    ageGroup?: unknown;
    parentalConsentConfirmed?: unknown;
    guardianByokAuthorized?: unknown;
    minimizeAiContext?: unknown;
    allowPersonalization?: unknown;
  }
): { ok: true; account: AuthenticatedStudent } | { ok: false; status: number; error: string } {
  const clean = sanitizeAccountStudentId(studentId);
  const store = readAccountsStore();
  const existing = store[clean];
  if (!existing) {
    return { ok: false, status: 404, error: 'Student account not found.' };
  }

  const prev = normalizeComplianceState(existing.compliance);
  let nextAge = prev.declaredAge;
  let nextAgeGroup = prev.ageGroup;

  if (updates.declaredAge === null || updates.declaredAge === '') {
    nextAge = undefined;
  } else if (updates.declaredAge !== undefined) {
    const rawStr = String(updates.declaredAge).trim();
    if (!/^\d+$/.test(rawStr)) {
      return { ok: false, status: 400, error: 'Age must be a whole number between 5 and 100.' };
    }
    const parsed = Number.parseInt(rawStr, 10);
    if (parsed < 5 || parsed > 100) {
      return { ok: false, status: 400, error: 'Age must be between 5 and 100 years.' };
    }
    nextAge = parsed;
    nextAgeGroup = parsed < 18 ? 'under_18' : 'adult_18_plus';
  }

  if (
    updates.declaredAge === undefined &&
    (updates.ageGroup === 'under_18' || updates.ageGroup === 'adult_18_plus' || updates.ageGroup === 'unverified')
  ) {
    nextAgeGroup = updates.ageGroup;
    if (nextAgeGroup === 'under_18' && nextAge !== undefined && nextAge >= 18) {
      nextAge = undefined;
    }
    if (nextAgeGroup === 'adult_18_plus' && nextAge !== undefined && nextAge < 18) {
      nextAge = undefined;
    }
  }

  const nextGuardianAuthInput =
    updates.guardianByokAuthorized !== undefined
      ? Boolean(updates.guardianByokAuthorized)
      : prev.guardianByokAuthorized;

  const nextConsent =
    updates.parentalConsentConfirmed !== undefined
      ? Boolean(updates.parentalConsentConfirmed) || nextGuardianAuthInput
      : prev.parentalConsentConfirmed || nextGuardianAuthInput;

  const nextGuardianAuth = nextConsent ? nextGuardianAuthInput : false;

  const now = new Date().toISOString();
  const nextCompliance = normalizeComplianceState({
    declaredAge: nextAge,
    ageGroup: nextAgeGroup,
    parentalConsentConfirmed: nextConsent,
    parentalConsentAt: nextConsent ? prev.parentalConsentAt || now : null,
    guardianByokAuthorized: nextGuardianAuth,
    guardianByokAuthorizedAt: nextGuardianAuth ? prev.guardianByokAuthorizedAt || now : null,
    privacySettings: {
      minimizeAiContext:
        updates.minimizeAiContext !== undefined
          ? Boolean(updates.minimizeAiContext)
          : nextAgeGroup === 'under_18'
          ? true
          : prev.privacySettings.minimizeAiContext,
      allowPersonalization:
        updates.allowPersonalization !== undefined
          ? Boolean(updates.allowPersonalization)
          : prev.privacySettings.allowPersonalization,
    },
  });

  store[clean] = {
    ...existing,
    compliance: nextCompliance,
    updatedAt: now,
  };
  writeAccountsStore(store);

  return {
    ok: true,
    account: {
      studentId: existing.studentId,
      username: existing.username,
      displayName: existing.displayName,
      compliance: nextCompliance,
    },
  };
}

export function deleteStudentAccountRecord(studentId: string): boolean {
  const clean = sanitizeAccountStudentId(studentId);
  if (!clean) return false;
  const store = readAccountsStore();
  if (!Object.prototype.hasOwnProperty.call(store, clean)) {
    return false;
  }
  delete store[clean];
  writeAccountsStore(store);
  return true;
}

export function getRegisteredAccountSecurityMeta(studentId: string): {
  createdAt: string | null;
  updatedAt: string | null;
  username: string | null;
} {
  const clean = sanitizeAccountStudentId(studentId);
  const store = readAccountsStore();
  const acc = clean ? store[clean] : undefined;
  return {
    createdAt: acc?.createdAt || null,
    updatedAt: acc?.updatedAt || null,
    username: acc?.username || null,
  };
}

function createSignedSessionToken(account: AuthenticatedStudent): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = {
    sub: account.studentId,
    usr: account.username,
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payloadB64).digest('base64url');
  return `${payloadB64}.${sig}`;
}

export function verifySignedSessionToken(token: string): AuthenticatedStudent | null {
  if (!token || typeof token !== 'string') return null;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx === token.length - 1) return null;

  const payloadB64 = token.slice(0, dotIdx);
  const sigB64 = token.slice(dotIdx + 1);
  if (!payloadB64 || !sigB64) return null;

  try {
    const expectedSig = crypto
      .createHmac('sha256', getSessionSecret())
      .update(payloadB64)
      .digest('base64url');

    const providedBuf = Buffer.from(sigB64, 'utf8');
    const expectedBuf = Buffer.from(expectedSig, 'utf8');
    if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
      return null;
    }

    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!decoded || typeof decoded !== 'object') return null;
    const nowSec = Math.floor(Date.now() / 1000);
    if (typeof decoded.exp !== 'number' || decoded.exp < nowSec) {
      return null;
    }

    const cleanStudentId = sanitizeAccountStudentId(decoded.sub);
    if (!cleanStudentId) return null;

    const store = readAccountsStore();
    const acc = store[cleanStudentId];
    if (!acc) return null;

    return {
      studentId: acc.studentId,
      username: acc.username,
      displayName: acc.displayName,
      compliance: normalizeComplianceState(acc.compliance),
    };
  } catch {
    return null;
  }
}

function parseCookiesFromHeader(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return result;

  const parts = cookieHeader.split(';');
  for (const part of parts) {
    const eqIdx = part.indexOf('=');
    if (eqIdx <= 0) continue;
    const name = part.slice(0, eqIdx).trim();
    const rawVal = part.slice(eqIdx + 1).trim();
    if (!name) continue;
    try {
      result[name] = decodeURIComponent(rawVal);
    } catch {
      result[name] = rawVal;
    }
  }
  return result;
}

export function getAuthenticatedStudent(
  req: express.Request | http.IncomingMessage
): AuthenticatedStudent | null {
  const cookieHeader = typeof req.headers?.cookie === 'string' ? req.headers.cookie : undefined;
  const cookies = parseCookiesFromHeader(cookieHeader);
  const sessionCookie = cookies[SESSION_COOKIE_NAME];
  if (sessionCookie) {
    const verified = verifySignedSessionToken(sessionCookie);
    if (verified) return verified;
  }
  return null;
}

function isHttpsRequest(req: express.Request): boolean {
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto = Array.isArray(protoHeader) ? protoHeader[0] : protoHeader;
  return Boolean(req.secure || (typeof proto === 'string' && proto.split(',')[0].trim().toLowerCase() === 'https'));
}

export function setStudentSessionCookie(
  req: express.Request,
  res: express.Response,
  account: AuthenticatedStudent
): void {
  const token = createSignedSessionToken(account);
  const isHttps = isHttpsRequest(req);
  const parts = [
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    `Max-Age=${SESSION_TTL_SECONDS}`,
  ];
  if (isHttps) {
    parts.push('SameSite=None', 'Secure', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearStudentSessionCookie(req: express.Request, res: express.Response): void {
  const isHttps = isHttpsRequest(req);
  const parts = [
    `${SESSION_COOKIE_NAME}=`,
    'Path=/',
    'HttpOnly',
    'Max-Age=0',
  ];
  if (isHttps) {
    parts.push('SameSite=None', 'Secure', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function validateSameOriginForMutation(req: express.Request): boolean {
  const origin = req.headers.origin;
  if (!origin || typeof origin !== 'string') {
    return true;
  }
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim().toLowerCase();
    if (!requestHost) return true;
    return originHost === requestHost;
  } catch {
    return false;
  }
}

export function requireAuthenticatedStudent(
  req: express.Request,
  res: express.Response,
  targetStudentId?: unknown
): AuthenticatedStudent | null {
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method.toUpperCase()) && !validateSameOriginForMutation(req)) {
    res.status(403).json({ error: 'Cross-origin request rejected.' });
    return null;
  }

  const auth = getAuthenticatedStudent(req);
  if (!auth) {
    res.status(401).json({
      error: 'Please sign in to your student account to access this feature.',
      requiresAuth: true,
    });
    return null;
  }

  if (targetStudentId !== undefined && targetStudentId !== null && String(targetStudentId).trim() !== '') {
    const cleanTarget = sanitizeAccountStudentId(targetStudentId);
    if (!cleanTarget || cleanTarget !== auth.studentId) {
      res.status(403).json({
        error: 'Access denied: you can only access your own student account data and API key.',
      });
      return null;
    }
  }

  return auth;
}
