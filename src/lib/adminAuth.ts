import crypto from 'crypto';

// Admin authentication helpers. Server side only.
// ADMIN_PASSWORD_HASH holds a scrypt hash in the form: scrypt$<saltHex>$<hashHex>
// There is no default password: when the variable is missing or malformed every login fails.

export const SESSION_COOKIE = 'bfx_admin_session';
const SESSION_SECONDS = 60 * 60 * 8;

function getHashEnv(): { salt: Buffer; hash: Buffer; raw: string } | null {
  const raw = process.env.ADMIN_PASSWORD_HASH || '';
  const parts = raw.split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return null;
  try {
    const salt = Buffer.from(parts[1], 'hex');
    const hash = Buffer.from(parts[2], 'hex');
    if (salt.length < 8 || hash.length !== 64) return null;
    return { salt, hash, raw };
  } catch {
    return null;
  }
}

export function isAuthConfigured(): boolean {
  return getHashEnv() !== null;
}

export function verifyPassword(candidate: string): boolean {
  const cfg = getHashEnv();
  if (!cfg || typeof candidate !== 'string' || candidate.length === 0 || candidate.length > 256) return false;
  const derived = crypto.scryptSync(candidate, cfg.salt, 64);
  return crypto.timingSafeEqual(derived, cfg.hash);
}

function sessionKey(): Buffer | null {
  const cfg = getHashEnv();
  if (!cfg) return null;
  return crypto.createHmac('sha256', 'bfx-admin-session-v1').update(cfg.raw).digest();
}

export function createSessionToken(): string | null {
  const key = sessionKey();
  if (!key) return null;
  const exp = Math.floor(Date.now() / 1000) + SESSION_SECONDS;
  const nonce = crypto.randomBytes(12).toString('hex');
  const payload = `${exp}.${nonce}`;
  const sig = crypto.createHmac('sha256', key).update(payload).digest('hex');
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined | null): boolean {
  const key = sessionKey();
  if (!key || !token) return false;
  const parts = token.split('.');
  if (parts.length !== 3) return false;
  const [expStr, nonce, sig] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp < Math.floor(Date.now() / 1000)) return false;
  const expected = crypto.createHmac('sha256', key).update(`${expStr}.${nonce}`).digest();
  let given: Buffer;
  try {
    given = Buffer.from(sig, 'hex');
  } catch {
    return false;
  }
  return given.length === expected.length && crypto.timingSafeEqual(given, expected);
}

export function getCookie(req: Request, name: string): string | null {
  const header = req.headers.get('cookie') || '';
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) return decodeURIComponent(part.slice(idx + 1).trim());
  }
  return null;
}

export function isAdminRequest(req: Request): boolean {
  return verifySessionToken(getCookie(req, SESSION_COOKIE));
}

export const SESSION_MAX_AGE = SESSION_SECONDS;

// Basic failed login lockout (per server instance): 5 failures lock the address for 15 minutes.
const MAX_FAILS = 5;
const LOCK_MS = 15 * 60 * 1000;
const attempts = new Map<string, { fails: number; lockedUntil: number }>();

export function clientKey(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for') || '';
  return fwd.split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown';
}

export function lockRemainingSeconds(key: string): number {
  const rec = attempts.get(key);
  if (!rec) return 0;
  const left = rec.lockedUntil - Date.now();
  if (left <= 0) {
    if (rec.lockedUntil !== 0) attempts.delete(key);
    return 0;
  }
  return Math.ceil(left / 1000);
}

export function recordFailure(key: string) {
  const rec = attempts.get(key) || { fails: 0, lockedUntil: 0 };
  rec.fails += 1;
  if (rec.fails >= MAX_FAILS) {
    rec.lockedUntil = Date.now() + LOCK_MS;
    rec.fails = 0;
  }
  attempts.set(key, rec);
  if (attempts.size > 5000) attempts.clear();
}

export function recordSuccess(key: string) {
  attempts.delete(key);
}

// Content is public. Never let credentials travel through the content API.
export function sanitizePublicContent<T>(content: T): T {
  if (!content || typeof content !== 'object') return content;
  const copy: any = Array.isArray(content) ? [...(content as any)] : { ...(content as any) };
  delete copy.smtpSettings;
  return copy;
}
