import { NextRequest, NextResponse } from 'next/server'
import { verifyEntryLink, createSessionCookieValue, SESSION_COOKIE_NAME, SESSION_MAX_AGE } from '@/lib/session'
import { upsertUser, getUser } from '@/lib/store'

// Railway (and most PaaS reverse proxies) terminate TLS in front of the app
// and forward to it over an internal address, so req.url's host is not the
// public one — trust the forwarded headers instead when building redirects.
function getBaseUrl(req: NextRequest) {
  const host = req.headers.get('x-forwarded-host') || process.env.RAILWAY_PUBLIC_DOMAIN || req.headers.get('host')
  const proto = req.headers.get('x-forwarded-proto') || 'https'
  return `${proto}://${host}`
}

// Entry point for the "Open Mentorship Hub" link the Discord bot posts in a
// mentee's private ticket. The link is HMAC-signed with HUB_AUTH_SECRET, so
// no email/password step is needed — Discord identity is the account.
export async function GET(req: NextRequest) {
  const baseUrl = getBaseUrl(req)
  const { searchParams } = new URL(req.url)
  const uid = searchParams.get('uid') || ''
  const username = searchParams.get('username') || 'there'
  const exp = searchParams.get('exp') || ''
  const sig = searchParams.get('sig') || ''

  const verified = verifyEntryLink(uid, exp, sig)
  if (!verified) {
    return NextResponse.redirect(new URL('/?error=invalid_link', baseUrl))
  }

  await upsertUser(uid, username)
  const user = await getUser(uid)
  const dest = user?.questionnaireCompletedAt ? '/dashboard' : '/onboarding'

  const res = NextResponse.redirect(new URL(dest, baseUrl))
  res.cookies.set(SESSION_COOKIE_NAME, createSessionCookieValue(uid), {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })
  return res
}
