import Link from "next/link"

import { Button } from "@/components/ui/button"

const stats = [
  { label: "Produk aktif", value: "12" },
  { label: "Pesanan baru", value: "4" },
  { label: "Pendapatan bulan ini", value: "Rp 3,2 jt" },
]

export default function SellerDashboardPage() {
  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-600">Seller Dashboard</p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Ringkasan toko Anda
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">Lihat produk</Button>
            <Button>Tambah produk</Button>
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-sm text-slate-600">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">
              Pesanan terbaru
            </h2>
            <Link
              href="/seller/orders"
              className="text-sm font-medium text-sky-600 hover:underline"
            >
              Lihat semua
            </Link>
          </div>
          <div className="mt-4 space-y-3">
            {[
              {
                id: "INV-001",
                customer: "Rina",
                total: "Rp 180.000",
                status: "Baru",
              },
              {
                id: "INV-002",
                customer: "Budi",
                total: "Rp 84.000",
                status: "Diproses",
              },
            ].map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between rounded-2xl border border-slate-200 p-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{order.id}</p>
                  <p className="text-sm text-slate-600">{order.customer}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {order.status}
                  </span>
                  <p className="font-semibold text-slate-900">{order.total}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
