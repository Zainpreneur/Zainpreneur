import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.owner.count()
  return {
    title: 'Owners',
    description: `Manage ${count} business owners`,
  }
}

export default async function OwnersPage() {
  const owners = await prisma.owner.findMany({
    include: { shares: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Owners</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Name</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Email</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Role</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Shares</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {owners.map((o) => (
              <tr key={o.id}>
                <td className="px-4 py-3 text-slate-900 font-medium">{o.name}</td>
                <td className="px-4 py-3 text-slate-600">{o.email}</td>
                <td className="px-4 py-3 text-slate-600">{o.role || '—'}</td>
                <td className="px-4 py-3 text-slate-600">{o.shares.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
