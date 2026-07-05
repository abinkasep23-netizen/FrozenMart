const users = [
  {
    name: "Rina Putri",
    email: "rina@example.com",
    role: "Customer",
    status: "Aktif",
  },
  {
    name: "Budi Santoso",
    email: "budi@example.com",
    role: "Seller",
    status: "Aktif",
  },
  {
    name: "Admin FrozenMart",
    email: "admin@example.com",
    role: "Admin",
    status: "Aktif",
  },
]

export default function AdminUsersPage() {
  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div>
          <p className="text-sm font-medium text-sky-600">User Management</p>
          <h1 className="text-3xl font-semibold text-slate-900">
            Kelola pengguna
          </h1>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-3">
            {users.map((user) => (
              <div
                key={user.email}
                className="flex items-center justify-between rounded-2xl border border-slate-200 p-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-600">{user.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {user.role}
                  </span>
                  <span className="text-sm text-slate-600">{user.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
