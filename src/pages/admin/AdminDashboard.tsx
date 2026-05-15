import { useUser } from "@clerk/react"

export function AdminDashboard() {
  const { user } = useUser()
  const role = user?.publicMetadata?.role as string | undefined

  return (
    <div className="min-h-screen bg-gray-50 px-6 pt-28">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-semibold text-gray-900">
          Admin Dashboard
        </h1>
        {role === "admin" ? (
          <p className="mt-4 rounded-md bg-green-50 px-4 py-3 text-2xl text-green-800">
            You are signed in as an admin (role: {role}).
          </p>
        ) : (
          <p className="mt-4 rounded-md bg-yellow-50 px-4 py-3 text-2xl text-yellow-800">
            You don't have admin access. Your role: {role ?? "(none)"}
          </p>
        )}
      </div>
    </div>
  )
}
