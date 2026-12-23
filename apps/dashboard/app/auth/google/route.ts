import { NextRequest, NextResponse } from 'next/server';

function resolveRequestOrigin(request: NextRequest): string {
  const forwardedHost = request.headers.get('x-forwarded-host');
  const host = forwardedHost || request.headers.get('host');
  const proto = request.headers.get('x-forwarded-proto') || 'https';
  if (host) {
    return `${proto}://${host}`;
  }
  return request.nextUrl.origin;
}

/**
 * Fallback handler for `/auth/google` when Next.js rewrites are not active
 * (e.g., on Vercel without `API_INTERNAL_URL` or `NEXT_PUBLIC_API_URL` configured).
 * Prevents a raw 404 or 502 DNS_HOSTNAME_NOT_FOUND by either forwarding to a runtime
 * backend URL or redirecting cleanly back to `/login` with an inline error code.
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

  const origin = resolveRequestOrigin(request);
  const loginUrl = new URL('/login', origin);
  loginUrl.searchParams.set('error', 'AUTH_SERVICE_UNAVAILABLE');
  return NextResponse.redirect(loginUrl, 302);
}
