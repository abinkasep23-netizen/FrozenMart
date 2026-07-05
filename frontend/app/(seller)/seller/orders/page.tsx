import { Button } from "@/components/ui/button"

const orders = [
  { id: "INV-001", customer: "Rina", status: "Baru", total: "Rp 180.000" },
  { id: "INV-002", customer: "Budi", status: "Diproses", total: "Rp 84.000" },
  { id: "INV-003", customer: "Sari", status: "Selesai", total: "Rp 95.000" },
]

export default function SellerOrdersPage() {
  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-600">Pesanan Seller</p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Kelola pesanan Anda
            </h1>
          </div>
          <Button variant="outline">Lihat semua</Button>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-medium text-slate-900">{order.id}</p>
                  <p className="text-sm text-slate-600">{order.customer}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {order.status}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {order.total}
                  </span>
                  <Button variant="outline" size="sm">
                    Detail
                  </Button>
                  {order.status !== "Selesai" ? (
                    <Button size="sm">Proses</Button>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
