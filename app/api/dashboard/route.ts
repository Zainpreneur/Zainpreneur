import { NextResponse } from 'next/server'
export const runtime = 'nodejs';
import { prisma } from '@/lib/db'

export async function GET() {
  const [businessCount, taskCount, transactionCount, ownerCount] = await Promise.all([
    prisma.business.count(),
    prisma.task.count(),
    prisma.transaction.count(),
    prisma.owner.count(),
  ])

  return NextResponse.json({
    data: {
      businesses: businessCount,
      tasks: taskCount,
      transactions: transactionCount,
      owners: ownerCount,
    },
  })
}
