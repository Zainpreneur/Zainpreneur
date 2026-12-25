import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const vendors = await prisma.vendor.findMany({
    include: { purchaseOrders: true },
    orderBy: { name: 'asc' },
  })
  return NextResponse.json({ data: vendors })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const vendor = await prisma.vendor.create({ data: body })
    return NextResponse.json({ data: vendor }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
