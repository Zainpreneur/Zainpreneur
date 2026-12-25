import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'
import { z } from 'zod'

const businessCreateSchema = z.object({
  name: z.string().min(1),
  model: z.string(),
  category: z.string(),
  status: z.string().optional(),
  tagline: z.string().optional(),
  description: z.string().optional(),
  industry: z.string(),
  foundedYear: z.number().optional(),
  color: z.string().optional(),
  monthlyRevenue: z.number().optional(),
  monthlyExpenses: z.number().optional(),
  employees: z.number().optional(),
  tags: z.array(z.string()).optional(),
  project: z.object({
    budget: z.number(),
    deliverables: z.number(),
  }).optional(),
  consulting: z.object({
    hourlyRate: z.number(),
    retainerMonthly: z.number(),
    billableHoursTarget: z.number(),
    billableHoursLogged: z.number(),
    contracts: z.number(),
  }).optional(),
  equity: z.object({
    valuation: z.number(),
    dividendYield: z.number(),
    dividendsReceived: z.number(),
  }).optional(),
  capTable: z.array(z.object({
    ownerId: z.string(),
    percentage: z.number(),
    role: z.string().optional(),
    primary: z.boolean().optional(),
  })).optional(),
})

export async function GET() {
  const businesses = await prisma.business.findMany({
    include: {
      branches: true,
      capTable: { include: { owner: true } },
      project: { include: { milestones: true } },
      consulting: true,
      equity: true,
    },
    orderBy: { createdAt: 'desc' },
  })
  return NextResponse.json({ data: businesses })
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = businessCreateSchema.parse(body)

    const business = await prisma.$transaction(async (tx: any) => {
      const created = await tx.business.create({
        data: {
          name: parsed.name,
          model: parsed.model,
          category: parsed.category,
          status: parsed.status ?? 'active',
          tagline: parsed.tagline ?? '',
          description: parsed.description ?? '',
          industry: parsed.industry,
          foundedYear: parsed.foundedYear ?? new Date().getFullYear(),
          color: parsed.color ?? '#6366f1',
          monthlyRevenue: parsed.monthlyRevenue ?? 0,
          monthlyExpenses: parsed.monthlyExpenses ?? 0,
          employees: parsed.employees ?? 0,
          tags: parsed.tags ?? [],
        },
      })

      if (parsed.model === 'project' && parsed.project) {
        await tx.projectDetails.create({
          data: {
            businessId: created.id,
            budget: parsed.project.budget,
            deliverables: parsed.project.deliverables,
          },
        })
      }

      if (parsed.model === 'consulting' && parsed.consulting) {
        await tx.consultingDetails.create({
          data: {
            businessId: created.id,
            hourlyRate: parsed.consulting.hourlyRate,
            retainerMonthly: parsed.consulting.retainerMonthly,
            billableHoursTarget: parsed.consulting.billableHoursTarget,
            billableHoursLogged: parsed.consulting.billableHoursLogged,
            contracts: parsed.consulting.contracts,
          },
        })
      }

      if (parsed.model === 'equity' && parsed.equity) {
        await tx.equityDetails.create({
          data: {
            businessId: created.id,
            valuation: parsed.equity.valuation,
            dividendYield: parsed.equity.dividendYield,
            dividendsReceived: parsed.equity.dividendsReceived,
          },
        })
      }

      if (parsed.capTable?.length) {
        await tx.capShare.createMany({
          data: parsed.capTable.map((share: any) => ({
            businessId: created.id,
            ownerId: share.ownerId,
            percentage: share.percentage,
            role: share.role,
            isPrimary: share.primary ?? false,
          })),
        })
      }

      await tx.activityEvent.create({
        data: {
          businessId: created.id,
          type: 'business',
          message: `Business "${created.name}" created`,
        },
      })

      return created
    })

    return NextResponse.json({ data: business }, { status: 201 })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: err.errors }, { status: 400 })
    }
    return NextResponse.json({ error: err.message || 'Internal server error' }, { status: 500 })
  }
}
