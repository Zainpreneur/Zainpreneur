import { prisma } from '@/lib/db'
import { notFound } from 'next/navigation'
import { Metadata } from 'next'

export const generateMetadata = async ({ params }: { params: { id: string } }): Promise<Metadata> => {
  const business = await prisma.business.findUnique({ where: { id: params.id } })
  return {
    title: business?.name ?? 'Business',
    description: `View details for ${business?.name ?? 'business'}`,
  }
}

export default async function BusinessDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const business = await prisma.business.findUnique({
    where: { id: params.id },
    include: {
      branches: true,
      capTable: { include: { owner: true } },
      project: { include: { milestones: true } },
      consulting: true,
      equity: true,
      tasks: { orderBy: { createdAt: 'desc' } },
      transactions: { orderBy: { date: 'desc' } },
      activity: { orderBy: { timestamp: 'desc' }, take: 50 },
    },
  })

  if (!business) notFound()

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">{business.name}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Category</p>
          <p className="text-lg font-semibold text-slate-900">{business.category}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Status</p>
          <p className="text-lg font-semibold text-slate-900">{business.status}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Monthly Revenue</p>
          <p className="text-lg font-semibold text-slate-900">${business.monthlyRevenue}</p>
        </div>
        <div className="bg-white p-4 rounded-lg border border-slate-200">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Employees</p>
          <p className="text-lg font-semibold text-slate-900">{business.employees}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white rounded-lg border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Branches</h2>
            <div className="space-y-3">
              {business.branches.map((b) => (
                <div key={b.id} className="flex justify-between items-center p-3 bg-slate-50 rounded border border-slate-100">
                  <span className="font-medium text-slate-900">{b.name}</span>
                  <span className="text-sm text-slate-500">{b.city}, {b.country}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-white rounded-lg border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {business.activity.map((a) => (
                <div key={a.id} className="flex items-start gap-3 text-sm">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-slate-900 font-medium">{a.message}</p>
                    <p className="text-slate-500 text-xs">{new Date(a.timestamp).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-white rounded-lg border border-slate-200 p-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Cap Table</h2>
            <div className="space-y-2">
              {business.capTable.map((s) => (
                <div key={s.id} className="flex justify-between text-sm">
                  <span className="text-slate-600">{s.owner.name}</span>
                  <span className="font-medium text-slate-900">{s.percentage}%</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
