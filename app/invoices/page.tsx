import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.invoice.count()
  return {
    title: 'Invoices',
    description: `Manage ${count} invoices`,
  }
}

export default async function InvoicesPage() {
  const invoices = await prisma.invoice.findMany({
    orderBy: { issueDate: 'desc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Invoices</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Invoice No.</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Issue Date</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Due Date</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500 text-right">Amount</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {invoices.map((i) => (
              <tr key={i.id}>
                <td className="px-4 py-3 text-slate-900 font-medium">{i.invoiceNo}</td>
                <td className="px-4 py-3 text-slate-600">{i.issueDate}</td>
                <td className="px-4 py-3 text-slate-600">{i.dueDate}</td>
                <td className="px-4 py-3 text-right font-medium text-slate-900">{i.amount}</td>
                <td className="px-4 py-3 text-slate-600">{i.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
