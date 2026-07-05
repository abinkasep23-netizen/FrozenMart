import Link from "next/link"

import { Button } from "@/components/ui/button"
import { formatCurrency } from "@/utils/formatCurrency"

const orders = [
  {
    id: "ORD-1001",
    status: "Diproses",
    total: 198000,
    items: 2,
    date: "04 Jul 2026",
    payment: "Transfer Bank",
  },
  {
    id: "ORD-1002",
    status: "Selesai",
    total: 42000,
    items: 1,
    date: "02 Jul 2026",
    payment: "QRIS",
  },
]

export default function OrdersPage() {
  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-600">Pesanan</p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Riwayat Pemesanan
            </h1>
          </div>
          <Link
            href="/products"
            className="text-sm font-medium text-sky-600 hover:underline"
          >
            Kembali ke katalog
          </Link>
        </div>

        <section className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{order.id}</p>
                  <p className="text-sm text-slate-600">
                    {order.date} • {order.items} item • {order.payment}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
                    {order.status}
                  </span>
                  <p className="text-sm font-semibold text-slate-900">
                    {formatCurrency(order.total)}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  Lihat detail
                </Button>
                {order.status === "Selesai" ? (
                  <Button variant="outline" size="sm">
                    Beri ulasan
                  </Button>
                ) : null}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  )
}
