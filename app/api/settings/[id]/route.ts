import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  const settings = await prisma.appSettings.findUnique({ where: { userId: params.id } })
  if (!settings) {
    return NextResponse.json({ error: 'Settings not found' }, { status: 404 })
  }
  return NextResponse.json({ data: { ...settings, notifications: settings.notifications as any } })
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json()
    const settings = await prisma.appSettings.update({
      where: { userId: params.id },
      data: body,
    })
    return NextResponse.json({ data: { ...settings, notifications: settings.notifications as any } })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
