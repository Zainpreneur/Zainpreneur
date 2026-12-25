import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const owners = await prisma.owner.findMany({
    include: { shares: true },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ data: owners })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const owner = await prisma.owner.create({ data: body })
    return NextResponse.json({ data: owner }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
