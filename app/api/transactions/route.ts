import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const transactions = await prisma.transaction.findMany({
    orderBy: { date: 'desc' },
  })
  return NextResponse.json({ data: transactions })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const transaction = await prisma.transaction.create({ data: body })
    return NextResponse.json({ data: transaction }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
