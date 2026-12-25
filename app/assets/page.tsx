import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.asset.count()
  return {
    title: 'Assets',
    description: `Manage ${count} assets`,
  }
}

export default async function AssetsPage() {
  const assets = await prisma.asset.findMany({
    include: { deployments: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Assets</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Name</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Category</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Status</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500 text-right">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {assets.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3 text-slate-900 font-medium">{a.name}</td>
                <td className="px-4 py-3 text-slate-600">{a.category}</td>
                <td className="px-4 py-3 text-slate-600">{a.status}</td>
                <td className="px-4 py-3 text-right font-medium text-slate-900">{a.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
