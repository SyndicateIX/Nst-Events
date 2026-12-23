import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getOAuthConfig, OAUTH_STATE_COOKIE, resolveRequestOrigin } from '@/lib/google-oauth';

/**
 * Handles `/auth/google` login initiation:
 * 1. If an external Express backend URL is configured, delegates to it.
 * 2. Otherwise, if `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET` are set in Next.js,
 *    runs Google OAuth 2.0 directly so Vercel works standalone with zero separate API.
 * 3. Otherwise redirects cleanly back to `/login?error=AUTH_SERVICE_UNAVAILABLE`.
 */
export async function GET(request: NextRequest) {
  const backendUrl =
    process.env.API_INTERNAL_URL ||
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL;

  if (backendUrl && /^https?:\/\//i.test(backendUrl.trim())) {
    const target = `${backendUrl.trim().replace(/\/+$/, '')}/auth/google${request.nextUrl.search}`;
    return NextResponse.redirect(target, 302);
  }

  const config = getOAuthConfig(request);
  if (config) {
    const state = crypto.randomBytes(24).toString('base64url');
    const authUrl = new URL('https://accounts.google.com/o/oauth2/v2/auth');
    authUrl.searchParams.set('client_id', config.clientId);
    authUrl.searchParams.set('redirect_uri', config.redirectUri);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('scope', 'openid email profile');
    authUrl.searchParams.set('state', state);
    authUrl.searchParams.set('prompt', 'select_account');

    const response = NextResponse.redirect(authUrl.toString(), 302);
    response.cookies.set(OAUTH_STATE_COOKIE, state, {
      httpOnly: true,
      sameSite: 'lax',
      secure: config.origin.startsWith('https://'),
      path: '/',
      maxAge: 600,
    });
    return response;
  }

  const origin = resolveRequestOrigin(request);
  const loginUrl = new URL('/login', origin);
  loginUrl.searchParams.set('error', 'AUTH_SERVICE_UNAVAILABLE');
  return NextResponse.redirect(loginUrl, 302);
}
