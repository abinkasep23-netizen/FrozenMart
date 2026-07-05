const products = [
  {
    name: "Frozen Salmon Fillet",
    seller: "Seller A",
    status: "Aktif",
    stock: 24,
  },
  {
    name: "Frozen Mixed Vegetables",
    seller: "Seller B",
    status: "Terverifikasi",
    stock: 56,
  },
  {
    name: "Beef Meatball Frozen",
    seller: "Seller C",
    status: "Perlu review",
    stock: 8,
  },
]

export default function AdminProductsPage() {
  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div>
          <p className="text-sm font-medium text-sky-600">Produk Platform</p>
          <h1 className="text-3xl font-semibold text-slate-900">
            Kelola produk semua seller
          </h1>
        </div>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="space-y-3">
            {products.map((product) => (
              <div
                key={product.name}
                className="flex items-center justify-between rounded-2xl border border-slate-200 p-4"
              >
                <div>
                  <p className="font-medium text-slate-900">{product.name}</p>
                  <p className="text-sm text-slate-600">{product.seller}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                    {product.status}
                  </span>
                  <span className="text-sm text-slate-600">
                    Stok: {product.stock}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
