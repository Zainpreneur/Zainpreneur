import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const invoices = await prisma.invoice.findMany({
    orderBy: { issueDate: 'desc' },
  })
  return NextResponse.json({ data: invoices })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const invoice = await prisma.invoice.create({ data: body })
    return NextResponse.json({ data: invoice }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
