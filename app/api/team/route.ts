import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const team = await prisma.teamMember.findMany({
    include: { contracts: true, timesheets: true },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ data: team })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const member = await prisma.teamMember.create({ data: body })
    return NextResponse.json({ data: member }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
