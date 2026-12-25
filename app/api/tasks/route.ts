import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ data: tasks })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const task = await prisma.task.create({ data: body })
    return NextResponse.json({ data: task }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
