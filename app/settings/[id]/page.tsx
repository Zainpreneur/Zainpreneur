import { prisma } from '@/lib/db'
import { Metadata } from 'next'

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: 'User Settings',
    description: 'Manage your account settings',
  }
}

export default async function SettingsUserPage({
  params,
}: {
  params: { id: string }
}) {
  const settings = await prisma.appSettings.findUnique({
    where: { userId: params.id },
  })

  if (!settings) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500">Settings not found for this user.</p>
      </div>
    )
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">User Settings</h1>
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
        <p className="text-slate-600">Theme: {settings.theme}</p>
        <p className="text-slate-600">Currency: {settings.currency}</p>
      </div>
    </div>
  )
}
