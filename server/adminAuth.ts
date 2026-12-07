import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import type express from 'express';
import { fileURLToPath } from 'url';
import { validateSameOriginForMutation } from './studentAuth.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.resolve(__dirname, '..', '.data');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'admin_auth.json');

export const ADMIN_SESSION_COOKIE_NAME = 'pf_admin_session';
const ADMIN_SESSION_TTL_SECONDS = 12 * 60 * 60; // 12 hours

interface StoredAdminClaim {
  passcodeSalt: string;
  passcodeHash: string;
  claimedAt: string;
}

let inMemorySigningSecret: Buffer | null = null;

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true, mode: 0o700 });
  }
}

function getAdminSigningSecret(): Buffer {
  const envSessionSecret = process.env.SESSION_SECRET?.trim();
  if (envSessionSecret && envSessionSecret.length >= 32) {
    return crypto.createHash('sha256').update(`admin:${envSessionSecret}`).digest();
  }
  if (!inMemorySigningSecret) {
    inMemorySigningSecret = crypto.randomBytes(32);
  }
  return inMemorySigningSecret;
}

function getEnvAdminPasscode(): string | null {
  const raw = process.env.ADMIN_PASSCODE;
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length < 8) return null;
  const lower = trimmed.toLowerCase();
  if (lower.includes('changeme') || lower.includes('example') || lower === 'admin123') {
    return null;
  }
  return trimmed;
}

function readClaimedAdmin(): StoredAdminClaim | null {
  try {
    if (!fs.existsSync(ADMIN_AUTH_FILE)) return null;
    const parsed = JSON.parse(fs.readFileSync(ADMIN_AUTH_FILE, 'utf-8'));
    if (
      parsed &&
      typeof parsed.passcodeSalt === 'string' &&
      typeof parsed.passcodeHash === 'string'
    ) {
      return parsed as StoredAdminClaim;
    }
    return null;
  } catch {
    return null;
  }
}

function writeClaimedAdmin(claim: StoredAdminClaim): void {
  ensureDataDir();
  const tmpFile = `${ADMIN_AUTH_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(claim, null, 2), { encoding: 'utf-8', mode: 0o600 });
  fs.renameSync(tmpFile, ADMIN_AUTH_FILE);
}

function hashAdminPasscode(passcode: string, saltHex?: string): { saltHex: string; hashHex: string } {
  const salt = saltHex || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 64, { N: 16384, r: 8, p: 1 });
  return { saltHex: salt, hashHex: derived.toString('hex') };
}

function verifyAdminPasscodeHash(passcode: string, saltHex: string, storedHashHex: string): boolean {
  try {
    const derived = crypto.scryptSync(passcode, saltHex, 64, { N: 16384, r: 8, p: 1 });
    const storedBuf = Buffer.from(storedHashHex, 'hex');
    if (derived.length !== storedBuf.length) return false;
    return crypto.timingSafeEqual(derived, storedBuf);
  } catch {
    return false;
  }
}

export function getAdminConfigurationState(): {
  configuredViaEnv: boolean;
  hasClaimedAdmin: boolean;
  needsSetup: boolean;
} {
  const envPass = getEnvAdminPasscode();
  const claimed = readClaimedAdmin();
  return {
    configuredViaEnv: Boolean(envPass),
    hasClaimedAdmin: Boolean(claimed),
    needsSetup: !envPass && !claimed,
  };
}

export function claimInitialAdminPasscode(passcode: unknown): {
  ok: boolean;
  status: number;
  error?: string;
} {
  const state = getAdminConfigurationState();
  if (!state.needsSetup) {
    return {
      ok: false,
      status: 409,
      error: 'Administrator access is already configured. Please sign in with the administrator passcode.',
    };
  }
  if (typeof passcode !== 'string' || passcode.length < 8 || passcode.length > 128) {
    return {
      ok: false,
      status: 400,
      error: 'Administrator passcode must be between 8 and 128 characters long.',
    };
  }
  const { saltHex, hashHex } = hashAdminPasscode(passcode);
  writeClaimedAdmin({
    passcodeSalt: saltHex,
    passcodeHash: hashHex,
    claimedAt: new Date().toISOString(),
  });
  return { ok: true, status: 201 };
}

export function verifyAdminPasscode(passcode: unknown): boolean {
  if (typeof passcode !== 'string' || !passcode) return false;
  // Configured process.env ADMIN_PASSCODE always takes precedence
  const envPass = getEnvAdminPasscode();
  if (envPass) {
    const providedBuf = crypto.createHash('sha256').update(passcode).digest();
    const expectedBuf = crypto.createHash('sha256').update(envPass).digest();
    return crypto.timingSafeEqual(providedBuf, expectedBuf);
  }
  const claimed = readClaimedAdmin();
  if (!claimed) return false;
  return verifyAdminPasscodeHash(passcode, claimed.passcodeSalt, claimed.passcodeHash);
}

function createSignedAdminToken(): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = {
    role: 'admin',
    iat: nowSec,
    exp: nowSec + ADMIN_SESSION_TTL_SECONDS,
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAdminSigningSecret())
    .update(payloadB64)
    .digest('base64url');
  return `${payloadB64}.${sig}`;
}

function verifySignedAdminToken(token: string): boolean {
  if (!token || typeof token !== 'string') return false;
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0 || dotIdx === token.length - 1) return false;
  const payloadB64 = token.slice(0, dotIdx);
  const sigB64 = token.slice(dotIdx + 1);
  try {
    const expectedSig = crypto
      .createHmac('sha256', getAdminSigningSecret())
      .update(payloadB64)
      .digest('base64url');
    const a = Buffer.from(sigB64, 'utf8');
    const b = Buffer.from(expectedSig, 'utf8');
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
    const decoded = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
    if (!decoded || decoded.role !== 'admin') return false;
    const nowSec = Math.floor(Date.now() / 1000);
    return typeof decoded.exp === 'number' && decoded.exp >= nowSec;
  } catch {
    return false;
  }
}

function parseCookies(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    if (!k) continue;
    try {
      out[k] = decodeURIComponent(v);
    } catch {
      out[k] = v;
    }
  }
  return out;
}

function isHttpsRequest(req: express.Request): boolean {
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto = Array.isArray(protoHeader) ? protoHeader[0] : protoHeader;
  return Boolean(
    req.secure || (typeof proto === 'string' && proto.split(',')[0].trim().toLowerCase() === 'https')
  );
}

export function setAdminSessionCookie(req: express.Request, res: express.Response): void {
  const token = createSignedAdminToken();
  const isHttps = isHttpsRequest(req);
  const parts = [
    `${ADMIN_SESSION_COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    `Max-Age=${ADMIN_SESSION_TTL_SECONDS}`,
  ];
  if (isHttps) {
    parts.push('SameSite=None', 'Secure', 'Partitioned');
  } else {
    parts.push('SameSite=Lax');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearAdminSessionCookie(req: express.Request, res: express.Response): void {
  const isHttps = isHttpsRequest(req);
  const parts = [
    `${ADMIN_SESSION_COOKIE_NAME}=`,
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

export function isAdminAuthenticated(req: express.Request): boolean {
  const cookies = parseCookies(req.headers.cookie);
  const token = cookies[ADMIN_SESSION_COOKIE_NAME];
  return Boolean(token && verifySignedAdminToken(token));
}

export function requireAuthenticatedAdmin(req: express.Request, res: express.Response): boolean {
  if (
    ['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method.toUpperCase()) &&
    !validateSameOriginForMutation(req)
  ) {
    res.status(403).json({ error: 'Cross-origin request rejected.' });
    return false;
  }
  if (!isAdminAuthenticated(req)) {
    res.status(401).json({
      error: 'Administrator authentication is required to access AI Health monitoring.',
      requiresAdminAuth: true,
    });
    return false;
  }
  return true;
}
