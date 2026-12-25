import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const accounts = await prisma.ledgerAccount.findMany({
    include: { lines: true },
    orderBy: { code: 'asc' },
  })
  return NextResponse.json({ data: accounts })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const account = await prisma.ledgerAccount.create({ data: body })
    return NextResponse.json({ data: account }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
