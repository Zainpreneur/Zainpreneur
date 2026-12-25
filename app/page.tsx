import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const [businesses, tasks, transactions] = await Promise.all([
    prisma.business.count(),
    prisma.task.count(),
    prisma.transaction.count(),
  ])

  return {
    title: 'Dashboard',
    description: `Overview of ${businesses} businesses, ${tasks} tasks, and ${transactions} transactions`,
  }
}

export default async function DashboardPage() {
  const [businessCount, taskCount, transactionCount] = await Promise.all([
    prisma.business.count(),
    prisma.task.count(),
    prisma.transaction.count(),
  ])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500 mb-2">Total Businesses</h3>
          <p className="text-3xl font-bold text-slate-900">{businessCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500 mb-2">Active Tasks</h3>
          <p className="text-3xl font-bold text-slate-900">{taskCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
          <h3 className="text-sm font-medium text-slate-500 mb-2">Total Transactions</h3>
          <p className="text-3xl font-bold text-slate-900">{transactionCount}</p>
        </div>
      </div>
    </div>
  )
}
