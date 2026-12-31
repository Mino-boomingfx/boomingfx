import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  clientKey,
  createSessionToken,
  isAdminRequest,
  isAuthConfigured,
  lockRemainingSeconds,
  recordFailure,
  recordSuccess,
  verifyPassword,
} from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'no-store' };

function sleep(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

// Session check
export async function GET(req: Request) {
  return NextResponse.json({ authenticated: isAdminRequest(req) }, { headers: NO_STORE });
}

// Login
export async function POST(req: Request) {
  try {
    if (!isAuthConfigured()) {
      // Fail closed: no password configured means nobody can log in.
      return NextResponse.json({ success: false, error: 'Admin login is not configured.' }, { status: 503, headers: NO_STORE });
    }

    const key = clientKey(req);
    const locked = lockRemainingSeconds(key);
    if (locked > 0) {
      return NextResponse.json(
        { success: false, error: 'Too many failed attempts. Try again later.' },
        { status: 429, headers: { ...NO_STORE, 'Retry-After': String(locked) } }
      );
    }

    const body = await req.json().catch(() => ({}));
    const password = typeof body?.password === 'string' ? body.password : '';
    if (!password) {
      return NextResponse.json({ success: false, error: 'Password is required' }, { status: 400, headers: NO_STORE });
    }

    if (verifyPassword(password)) {
      recordSuccess(key);
      const token = createSessionToken();
      if (!token) {
        return NextResponse.json({ success: false, error: 'Admin login is not configured.' }, { status: 503, headers: NO_STORE });
      }
      const res = NextResponse.json({ success: true, message: 'Authenticated successfully' }, { headers: NO_STORE });
      res.cookies.set(SESSION_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/',
        maxAge: SESSION_MAX_AGE,
      });
      return res;
    }

    recordFailure(key);
    await sleep(600);
    return NextResponse.json({ success: false, error: 'Incorrect password' }, { status: 401, headers: NO_STORE });
  } catch {
    return NextResponse.json({ success: false, error: 'Server error' }, { status: 500, headers: NO_STORE });
  }
}

// Logout
export async function DELETE() {
  const res = NextResponse.json({ success: true }, { headers: NO_STORE });
  res.cookies.set(SESSION_COOKIE, '', { httpOnly: true, path: '/', maxAge: 0 });
  return res;
}
