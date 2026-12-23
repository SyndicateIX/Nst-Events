import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import {
  getAllowedDomains,
  getOAuthConfig,
  OAUTH_STATE_COOKIE,
  resolveRequestOrigin,
  SESSION_TTL_SECONDS,
  signSession,
  WEB_SESSION_COOKIE,
} from '@/lib/google-oauth';

interface GoogleUserInfo {
  sub?: string;
  email?: string;
  email_verified?: boolean;
  name?: string;
  picture?: string;
}

function redirectToLoginError(origin: string, code: string) {
  const url = new URL('/login', origin);
  url.searchParams.set('error', code);
  const res = NextResponse.redirect(url, 302);
  res.cookies.delete(OAUTH_STATE_COOKIE);
  return res;
}

export async function GET(request: NextRequest) {
  const origin = resolveRequestOrigin(request);
  const error = request.nextUrl.searchParams.get('error');
  if (error) {
    return redirectToLoginError(origin, error === 'access_denied' ? 'ACCESS_DENIED' : 'AUTHENTICATION_FAILED');
  }

  const code = request.nextUrl.searchParams.get('code');
  const state = request.nextUrl.searchParams.get('state');
  const expectedState = request.cookies.get(OAUTH_STATE_COOKIE)?.value;

  if (!code || !state || !expectedState) {
    return redirectToLoginError(origin, 'AUTHENTICATION_FAILED');
  }

  const a = Buffer.from(state);
  const b = Buffer.from(expectedState);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return redirectToLoginError(origin, 'AUTHENTICATION_FAILED');
  }

  const config = getOAuthConfig(request);
  if (!config) {
    return redirectToLoginError(origin, 'AUTH_SERVICE_UNAVAILABLE');
  }

  try {
    // Exchange authorization code for tokens
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: config.clientId,
        client_secret: config.clientSecret,
        redirect_uri: config.redirectUri,
        grant_type: 'authorization_code',
      }),
    });
    if (!tokenRes.ok) {
      return redirectToLoginError(origin, 'AUTHENTICATION_FAILED');
    }
    const tokenData = (await tokenRes.json()) as { access_token?: string };
    if (!tokenData.access_token) {
      return redirectToLoginError(origin, 'AUTHENTICATION_FAILED');
    }

    // Fetch verified profile
    const userRes = await fetch('https://openidconnect.googleapis.com/v1/userinfo', {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    });
    if (!userRes.ok) {
      return redirectToLoginError(origin, 'AUTHENTICATION_FAILED');
    }
    const profile = (await userRes.json()) as GoogleUserInfo;
    const email = (profile.email || '').trim().toLowerCase();
    const domain = email.split('@')[1] || '';

    if (!profile.sub || !email || !profile.email_verified) {
      return redirectToLoginError(origin, 'AUTHENTICATION_FAILED');
    }

    const allowedDomains = getAllowedDomains();
    if (!allowedDomains.includes(domain)) {
      return redirectToLoginError(origin, 'INSTITUTIONAL_DOMAIN_NOT_ALLOWED');
    }

    const globalRole = domain === 'newtonschool.co' ? 'FACULTY_ADMIN' : 'STUDENT';
    const sessionToken = signSession({
      sub: profile.sub,
      email,
      name: profile.name || email.split('@')[0],
      picture: profile.picture || null,
      global_role: globalRole,
      exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
    });

    const isSecure = config.origin.startsWith('https://');
    const destination = globalRole === 'STUDENT' ? '/student/home' : '/dashboard';
    const response = NextResponse.redirect(new URL(destination, origin), 302);
    response.cookies.delete(OAUTH_STATE_COOKIE);
    response.cookies.set(WEB_SESSION_COOKIE, sessionToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: isSecure,
      path: '/',
      maxAge: SESSION_TTL_SECONDS,
    });
    response.cookies.set('user_role', globalRole, {
      httpOnly: false,
      sameSite: 'lax',
      secure: isSecure,
      path: '/',
      maxAge: SESSION_TTL_SECONDS,
    });
    return response;
  } catch {
    return redirectToLoginError(origin, 'AUTHENTICATION_FAILED');
  }
}
