import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.ledgerAccount.count()
  return {
    title: 'Ledger',
    description: `Manage ${count} ledger accounts`,
  }
}

export default async function LedgerPage() {
  const accounts = await prisma.ledgerAccount.findMany({
    include: { lines: true },
    orderBy: { code: 'asc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Ledger</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Code</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Account Name</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Type</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Lines</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {accounts.map((a) => (
              <tr key={a.id}>
                <td className="px-4 py-3 text-slate-900 font-medium">{a.code}</td>
                <td className="px-4 py-3 text-slate-600">{a.name}</td>
                <td className="px-4 py-3 text-slate-600">{a.type}</td>
                <td className="px-4 py-3 text-slate-600">{a.lines.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
