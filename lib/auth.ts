import { sign, verify, type SignOptions } from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET
if (!JWT_SECRET || JWT_SECRET.length < 32) {
  throw new Error('JWT_SECRET must be at least 32 characters')
}

export interface AuthTokenPayload {
  userId: string
  email: string
}

export function signToken(payload: AuthTokenPayload, expiresIn: SignOptions['expiresIn'] = '7d'): string {
  return sign(payload, JWT_SECRET!, { expiresIn })
}

export function verifyToken(token: string): AuthTokenPayload {
  return verify(token, JWT_SECRET!) as AuthTokenPayload
}

export function parseExpiresIn(val: string): number | string {
  const match = val.match(/^(\d+)([smhd])$/)
  if (!match) return '7d'
  const n = parseInt(match[1], 10)
  switch (match[2]) {
    case 's': return n
    case 'm': return n * 60
    case 'h': return n * 3600
    case 'd': return n * 86400
    default: return '7d'
  }
}
