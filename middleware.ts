import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const PUBLIC_PATHS = ['/api/auth/login', '/api/auth/register']
const API_PREFIX = '/api/'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Allow public auth paths
  if (PUBLIC_PATHS.includes(pathname)) {
    return NextResponse.next()
  }

  // Protect API routes - check token presence (full verification in route handlers)
  if (pathname.startsWith(API_PREFIX)) {
    const token = request.headers.get('authorization')?.replace('Bearer ', '')
    if (!token) {
      return NextResponse.json({ error: 'Missing authorization header' }, { status: 401 })
    }
    return NextResponse.next()
  }

  // Protect dashboard pages (except login)
  if (pathname !== '/login' && pathname !== '/register' && !pathname.startsWith('/api')) {
    const token = request.cookies.get('zp:auth:token')?.value
    if (!token) {
      const loginUrl = new URL('/login', request.url)
      loginUrl.searchParams.set('callbackUrl', pathname)
      return NextResponse.redirect(loginUrl)
    }
    return NextResponse.next()
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.png$).*)'],
}
