import Link from "next/link"

const metrics = [
  { label: "Seller aktif", value: "18" },
  { label: "Produk terdaftar", value: "132" },
  { label: "Order hari ini", value: "27" },
]

export default function AdminDashboardPage() {
  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-600">Admin Dashboard</p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Ringkasan platform
            </h1>
          </div>
          <div className="flex flex-wrap gap-2 text-sm">
            <Link
              href="/admin/products"
              className="rounded-full border border-slate-300 px-3 py-2 text-slate-700 transition hover:bg-slate-100"
            >
              Kelola produk
            </Link>
            <Link
              href="/admin/users"
              className="rounded-full border border-slate-300 px-3 py-2 text-slate-700 transition hover:bg-slate-100"
            >
              Kelola pengguna
            </Link>
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-slate-600">{metric.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {metric.value}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">
            Aktivitas terbaru
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>• 3 seller menunggu verifikasi.</li>
            <li>• 2 produk ditandai sebagai stok habis.</li>
            <li>• 1 laporan pembatalan perlu ditinjau.</li>
          </ul>
        </section>
      </div>
    </main>
  )
}
