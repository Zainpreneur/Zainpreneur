import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  const branches = await prisma.branch.findMany({
    where: { businessId: params.id },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ data: branches })
}

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json()
    const branch = await prisma.branch.create({
      data: {
        ...body,
        businessId: params.id,
      },
    })
    return NextResponse.json({ data: branch }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
