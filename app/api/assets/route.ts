import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const assets = await prisma.asset.findMany({
    include: { deployments: true },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ data: assets })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const asset = await prisma.asset.create({ data: body })
    return NextResponse.json({ data: asset }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
