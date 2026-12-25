import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const [businessCount, taskCount, transactionCount] = await Promise.all([
    prisma.business.count(),
    prisma.task.count(),
    prisma.transaction.count(),
  ])

  return {
    title: 'Dashboard',
    description: `Overview of ${businessCount} businesses, ${taskCount} tasks, and ${transactionCount} transactions`,
  }
}

export default async function DashboardDataPage() {
  const [businessCount, taskCount, transactionCount, ownerCount] = await Promise.all([
    prisma.business.count(),
    prisma.task.count(),
    prisma.transaction.count(),
    prisma.owner.count(),
  ])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Businesses</p>
          <p className="text-2xl font-bold text-slate-900">{businessCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Tasks</p>
          <p className="text-2xl font-bold text-slate-900">{taskCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Transactions</p>
          <p className="text-2xl font-bold text-slate-900">{transactionCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Owners</p>
          <p className="text-2xl font-bold text-slate-900">{ownerCount}</p>
        </div>
      </div>
    </div>
  )
}
