import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'
import { verifyToken, type AuthTokenPayload } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization')
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })
    }

    const token = authHeader.slice(7)
    const payload = verifyToken(token) as AuthTokenPayload

    const user = await prisma.user.findUnique({ where: { id: payload.userId } })
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    const profile = await prisma.userProfile.findUnique({ where: { userId: user.id } })
    const settings = await prisma.appSettings.findUnique({ where: { userId: user.id } })

    return NextResponse.json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      profile,
      settings: settings ? { ...settings, notifications: settings.notifications as any } : null,
    })
  } catch {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 401 })
  }
}
