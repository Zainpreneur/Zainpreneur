import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const contracts = await prisma.hrContract.findMany({
    include: { member: true },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ data: contracts })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const contract = await prisma.hrContract.create({ data: body })
    return NextResponse.json({ data: contract }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
