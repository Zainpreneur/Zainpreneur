import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.business.count()
  return {
    title: 'Businesses',
    description: `Manage ${count} businesses`,
  }
}

export default async function BusinessesPage() {
  const businesses = await prisma.business.findMany({
    include: {
      branches: true,
      capTable: { include: { owner: true } },
    },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Businesses</h1>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Name</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Category</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Status</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Branches</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {businesses.map((b) => (
              <tr key={b.id} className="hover:bg-slate-50 cursor-pointer">
                <td className="px-4 py-3 text-slate-900 font-medium">{b.name}</td>
                <td className="px-4 py-3 text-slate-600">{b.category}</td>
                <td className="px-4 py-3 text-slate-600">
                  <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs font-medium">
                    {b.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">{b.branches.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
