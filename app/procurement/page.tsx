import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.vendor.count()
  return {
    title: 'Procurement',
    description: `Manage ${count} vendors`,
  }
}

export default async function ProcurementPage() {
  const vendors = await prisma.vendor.findMany({
    include: { purchaseOrders: true },
    orderBy: { name: 'asc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Procurement</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Vendor</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Email</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Payment Terms</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Purchase Orders</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {vendors.map((v) => (
              <tr key={v.id}>
                <td className="px-4 py-3 text-slate-900 font-medium">{v.name}</td>
                <td className="px-4 py-3 text-slate-600">{v.email || '—'}</td>
                <td className="px-4 py-3 text-slate-600">{v.paymentTerms}</td>
                <td className="px-4 py-3 text-slate-600">{v.purchaseOrders.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
