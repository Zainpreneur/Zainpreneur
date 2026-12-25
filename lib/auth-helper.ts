export function getTokenFromHeaders(headers: Headers): string | null {
  const auth = headers.get('authorization')
  if (!auth?.startsWith('Bearer ')) return null
  return auth.slice(7)
}

export function requireAuth(token: string | null) {
  if (!token) {
    return { error: 'Missing or invalid authorization header', status: 401 }
  }
  try {
    const payload = require('../lib/auth').verifyToken(token)
    return { payload }
  } catch {
    return { error: 'Invalid or expired token', status: 401 }
  }
}
