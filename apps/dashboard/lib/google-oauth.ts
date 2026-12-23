import crypto from 'crypto';
import type { NextRequest } from 'next/server';

export const OAUTH_STATE_COOKIE = 'nst_oauth_state';
export const WEB_SESSION_COOKIE = 'nst_web_session';
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

export interface WebSessionPayload {
  sub: string;
  email: string;
  name: string;
  picture: string | null;
  global_role: 'STUDENT' | 'FACULTY_ADMIN';
  exp: number;
}

export function resolveRequestOrigin(request: NextRequest): string {
  const forwardedHost = request.headers.get('x-forwarded-host');
  const host = forwardedHost || request.headers.get('host');
  const proto =
    request.headers.get('x-forwarded-proto') ||
    (host?.startsWith('localhost') || host?.startsWith('127.0.0.1') ? 'http' : 'https');
  if (host) {
    return `${proto}://${host}`;
  }
  return request.nextUrl.origin;
}

export function getAllowedDomains(): string[] {
  const raw = process.env.ALLOWED_EMAIL_DOMAINS || 'adypu.edu.in,newtonschool.co';
  return raw
    .split(',')
    .map((d) => d.trim().toLowerCase())
    .filter(Boolean);
}

export function getOAuthConfig(request: NextRequest) {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  if (!clientId || !clientSecret) return null;

  const origin = resolveRequestOrigin(request);
  const redirectUri = `${origin}/auth/google/callback`;
  return { clientId, clientSecret, origin, redirectUri };
}

function getSigningSecret(): string | null {
  const secret = process.env.SESSION_SECRET?.trim() || process.env.GOOGLE_CLIENT_SECRET?.trim();
  return secret || null;
}

export function signSession(payload: WebSessionPayload): string {
  const secret = getSigningSecret();
  if (!secret) throw new Error('SESSION_SECRET or GOOGLE_CLIENT_SECRET is required');
  const body = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  return `${body}.${sig}`;
}

export function verifySession(token: string | undefined | null): WebSessionPayload | null {
  if (!token) return null;
  const secret = getSigningSecret();
  if (!secret) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [body, sig] = parts;
  const expected = crypto.createHmac('sha256', secret).update(body).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8')) as WebSessionPayload;
    if (!parsed?.exp || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    if (!parsed.email || !parsed.sub) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Encodes a client-readable JWT-shaped token containing the non-sensitive user
 * claims so `extractJwtSubject` and client UI hooks can hydrate the profile.
 * Authorization on the server always verifies the HttpOnly `nst_web_session` cookie.
 */
export function buildClientDisplayToken(session: WebSessionPayload): string {
  const claims = Buffer.from(
    JSON.stringify({
      sub: session.sub,
      email: session.email,
      name: session.name,
      picture: session.picture,
      global_role: session.global_role,
      exp: session.exp,
    })
  ).toString('base64url');
  return `nst-web.${claims}.signed`;
}
