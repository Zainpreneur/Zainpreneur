import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'
import { signToken, verifyToken, type AuthTokenPayload } from '@/lib/auth'
import { compare, hash } from 'bcryptjs'
import { z } from 'zod'

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(4, 'Password must be at least 4 characters'),
})

const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required'),
})

export async function POST(req: NextRequest) {
  const { pathname } = new URL(req.url)

  try {
    if (pathname.endsWith('/login')) {
      const body = await req.json()
      const parsed = loginSchema.parse(body)

      const user = await prisma.user.findUnique({ where: { email: parsed.email } })
      if (!user) {
        return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
      }

      const valid = await compare(parsed.password, user.passwordHash)
      if (!valid) {
        return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 })
      }

      const token = signToken(
        { userId: user.id, email: user.email },
        (process.env.JWT_EXPIRES_IN ?? '7d') as any,
      )

      const profile = await prisma.userProfile.findUnique({ where: { userId: user.id } })
      const settings = await prisma.appSettings.findUnique({ where: { userId: user.id } })

      return NextResponse.json({
        token,
        user: { id: user.id, email: user.email, name: user.name, role: user.role },
        profile: profile ?? {
          id: user.id, name: user.name, email: user.email, role: user.role,
          enterprise: 'Zainpreneur',
          initials: user.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2),
          bio: '', timezone: 'Asia/Karachi', businessSince: '', avatarColor: '#6366f1',
        },
        settings: settings ? { ...settings, notifications: settings.notifications as any } : {
          theme: 'system', currency: 'PKR', compactSidebar: false, showFinancialTotals: true,
          defaultCategoryFilter: 'all',
          notifications: { taskReminders: true, paymentAlerts: true, weeklyDigest: true, milestoneAlerts: true, marketingEmails: false },
        },
      })
    }

    if (pathname.endsWith('/register')) {
      const body = await req.json()
      const parsed = registerSchema.parse(body)

      const existing = await prisma.user.findUnique({ where: { email: parsed.email } })
      if (existing) {
        return NextResponse.json({ error: 'Email already registered' }, { status: 409 })
      }

      const passwordHash = await hash(parsed.password, 12)

      const user = await prisma.user.create({
        data: { email: parsed.email, passwordHash, name: parsed.name },
      })

      await prisma.userProfile.create({
        data: {
          userId: user.id,
          initials: parsed.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().slice(0, 2),
        },
      })

      await prisma.appSettings.create({ data: { userId: user.id } })

      const token = signToken(
        { userId: user.id, email: user.email },
        (process.env.JWT_EXPIRES_IN ?? '7d') as any,
      )

      return NextResponse.json({
        token,
        user: { id: user.id, email: user.email, name: user.name },
      }, { status: 201 })
    }

    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors }, { status: 400 })
    }
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}

export async function GET(req: NextRequest) {
  const { pathname } = new URL(req.url)

  if (pathname.endsWith('/me')) {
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

  return NextResponse.json({ error: 'Not found' }, { status: 404 })
}
