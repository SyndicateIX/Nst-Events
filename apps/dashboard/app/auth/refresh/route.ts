import { NextRequest, NextResponse } from 'next/server';
import {
  buildClientDisplayToken,
  verifySession,
  WEB_SESSION_COOKIE,
} from '@/lib/google-oauth';

export async function POST(request: NextRequest) {
  const raw = request.cookies.get(WEB_SESSION_COOKIE)?.value;
  const session = verifySession(raw);

  if (!session) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }

  return NextResponse.json({
    access_token: buildClientDisplayToken(session),
    user: {
      id: session.sub,
      email: session.email,
      full_name: session.name,
      avatar_url: session.picture,
      global_role: session.global_role,
    },
  });
}
