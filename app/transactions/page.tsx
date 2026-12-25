import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.transaction.count()
  return {
    title: 'Transactions',
    description: `View ${count} transactions`,
  }
}

export default async function TransactionsPage() {
  const transactions = await prisma.transaction.findMany({
    orderBy: { date: 'desc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Transactions</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Date</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Description</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Category</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Type</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {transactions.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 text-slate-600">{t.date}</td>
                <td className="px-4 py-3 text-slate-900 font-medium">{t.description}</td>
                <td className="px-4 py-3 text-slate-600">{t.category}</td>
                <td className="px-4 py-3 text-slate-600">{t.type}</td>
                <td className="px-4 py-3 text-right font-medium text-slate-900">{t.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
