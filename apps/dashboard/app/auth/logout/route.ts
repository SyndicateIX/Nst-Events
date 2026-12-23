import { NextResponse } from 'next/server';
import { WEB_SESSION_COOKIE } from '@/lib/google-oauth';

export async function POST() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(WEB_SESSION_COOKIE);
  response.cookies.delete('user_role');
  return response;
}
