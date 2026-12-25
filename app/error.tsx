'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div className="flex h-screen flex-col items-center justify-center text-slate-900">
      <h2 className="text-2xl font-bold mb-2">Something went wrong</h2>
      <p className="text-slate-500 mb-6">{error.message}</p>
      <button
        onClick={reset}
        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
      >
        Try again
      </button>
    </div>
  )
}
