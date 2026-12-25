import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.teamMember.count()
  return {
    title: 'Team',
    description: `Manage ${count} team members`,
  }
}

export default async function TeamPage() {
  const team = await prisma.teamMember.findMany({
    include: { contracts: true, timesheets: true },
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Team</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Name</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Email</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Role</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Department</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Contracts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {team.map((m) => (
              <tr key={m.id}>
                <td className="px-4 py-3 text-slate-900 font-medium">{m.name}</td>
                <td className="px-4 py-3 text-slate-600">{m.email}</td>
                <td className="px-4 py-3 text-slate-600">{m.role}</td>
                <td className="px-4 py-3 text-slate-600">{m.department}</td>
                <td className="px-4 py-3 text-slate-600">{m.contracts.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
