import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'
import { signToken } from '@/lib/auth'
import { hash } from 'bcryptjs'
import { z } from 'zod'

const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, 'Name is required'),
})

export async function POST(req: NextRequest) {
  try {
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
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors }, { status: 400 })
    }
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
