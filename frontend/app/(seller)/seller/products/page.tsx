import { Button } from "@/components/ui/button"

const products = [
  {
    name: "Frozen Salmon Fillet",
    stock: 24,
    status: "Aktif",
    price: "Rp 180.000",
  },
  {
    name: "Frozen Mixed Vegetables",
    stock: 56,
    status: "Aktif",
    price: "Rp 42.000",
  },
  {
    name: "Beef Meatball Frozen",
    stock: 8,
    status: "Stok menipis",
    price: "Rp 95.000",
  },
]

export default function SellerProductsPage() {
  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-600">Produk Saya</p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Kelola produk
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">Export data</Button>
            <Button>Tambah produk</Button>
          </div>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.name}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-medium text-slate-900">{product.name}</p>
                  <p className="text-sm text-slate-600">
                    Stok: {product.stock}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {product.status}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {product.price}
                  </span>
                  <Button variant="outline" size="sm">
                    Edit
                  </Button>
                  <Button variant="outline" size="sm">
                    Detail
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
