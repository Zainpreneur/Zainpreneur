import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  const count = await prisma.task.count()
  return {
    title: 'Tasks',
    description: `Manage ${count} tasks`,
  }
}

export default async function TasksPage() {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Tasks</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Title</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Status</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Priority</th>
              <th className="px-4 py-3 text-sm font-medium text-slate-500">Due Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {tasks.map((t) => (
              <tr key={t.id}>
                <td className="px-4 py-3 text-slate-900 font-medium">{t.title}</td>
                <td className="px-4 py-3 text-slate-600">
                  <span className="px-2 py-1 rounded bg-blue-100 text-blue-700 text-xs font-medium">
                    {t.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-600">{t.priority}</td>
                <td className="px-4 py-3 text-slate-600">{t.dueDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
