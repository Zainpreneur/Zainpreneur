import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.hrContract.count()
  return {
    title: 'HR',
    description: `Manage ${count} HR contracts`,
  }
}

export default async function HrPage() {
  const contracts = await prisma.hrContract.findMany({
    include: { member: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">HR</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Member</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Kind</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500 text-right">Base Amount</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Billing Cycle</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {contracts.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 text-slate-900 font-medium">{c.member.name}</td>
                <td className="px-4 py-3 text-slate-600">{c.kind}</td>
                <td className="px-4 py-3 text-right font-medium text-slate-900">{c.baseAmount}</td>
                <td className="px-4 py-3 text-slate-600">{c.billingCycle}</td>
                <td className="px-4 py-3 text-slate-600">{c.isActive ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
