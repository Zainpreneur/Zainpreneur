import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Manage your account settings',
}

export default async function SettingsPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">Settings</h1>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Theme</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option value="system">System</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Currency</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-md">
              <option value="PKR">PKR — Pakistani Rupee</option>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — British Pound</option>
              <option value="AED">AED — UAE Dirham</option>
              <option value="INR">INR — Indian Rupee</option>
            </select>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" defaultChecked={false} />
            <label className="text-sm font-medium text-slate-700">Compact Sidebar</label>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" defaultChecked={true} />
            <label className="text-sm font-medium text-slate-700">Show Financial Totals</label>
          </div>
        </div>
      </div>
    </div>
  )
}
