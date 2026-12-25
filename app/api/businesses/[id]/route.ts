import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'
import { z } from 'zod'

const businessUpdateSchema = z.object({
  name: z.string().min(1).optional(),
  category: z.string().optional(),
  model: z.string().optional(),
  status: z.string().optional(),
  industry: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  color: z.string().optional(),
  monthlyRevenue: z.number().optional(),
  monthlyExpenses: z.number().optional(),
  employees: z.number().optional(),
  tags: z.array(z.string()).optional(),
})

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  const business = await prisma.business.findUnique({
    where: { id: params.id },
    include: {
      branches: true,
      capTable: { include: { owner: true } },
      project: { include: { milestones: true } },
      consulting: true,
      equity: true,
      tasks: { orderBy: { createdAt: 'desc' } },
      transactions: { orderBy: { date: 'desc' } },
      activity: { orderBy: { timestamp: 'desc' }, take: 50 },
    },
  })
  if (!business) {
    return NextResponse.json({ error: 'Business not found' }, { status: 404 })
  }
  return NextResponse.json({ data: business })
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  try {
    const body = await req.json()
    const parsed = businessUpdateSchema.parse(body)

    const existing = await prisma.business.findUnique({ where: { id: params.id } })
    if (!existing) {
      return NextResponse.json({ error: 'Business not found' }, { status: 404 })
    }

    const updated = await prisma.$transaction(async (tx: any) => {
      const biz = await tx.business.update({
        where: { id: params.id },
        data: {
          name: parsed.name,
          category: parsed.category,
          model: parsed.model,
          status: parsed.status,
          industry: parsed.industry,
          tagline: parsed.tagline,
          description: parsed.description,
          color: parsed.color,
          monthlyRevenue: parsed.monthlyRevenue,
          monthlyExpenses: parsed.monthlyExpenses,
          employees: parsed.employees,
          tags: parsed.tags,
        },
      })

      await tx.activityEvent.create({
        data: {
          businessId: params.id,
          type: 'business',
          message: `Business "${biz.name}" updated`,
        },
      })

      return biz
    })

    return NextResponse.json({ data: updated })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors }, { status: 400 })
    }
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  const existing = await prisma.business.findUnique({ where: { id: params.id } })
  if (!existing) {
    return NextResponse.json({ error: 'Business not found' }, { status: 404 })
  }

  await prisma.business.delete({ where: { id: params.id } })
  return NextResponse.json({ success: true })
}
