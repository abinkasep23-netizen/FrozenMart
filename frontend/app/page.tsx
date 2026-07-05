import Link from "next/link"

import { ProductCard } from "@/components/product/product-card"
import { mockProducts } from "@/lib/mock-data"

const categories = [
  { name: "Seafood", description: "Ikan dan hasil laut beku" },
  { name: "Meat", description: "Daging premium beku" },
  { name: "Vegetables", description: "Sayur segar beku" },
]

export default function Page() {
  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="rounded-3xl border border-slate-200 bg-gradient-to-r from-sky-600 to-cyan-500 p-8 text-white shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm font-medium tracking-[0.3em] text-sky-100 uppercase">
                FrozenMart
              </p>
              <h1 className="text-3xl font-semibold sm:text-4xl">
                Belanja frozen food favoritmu dengan cepat dan aman
              </h1>
              <p className="text-sm text-sky-50 sm:text-base">
                Temukan produk beku berkualitas dari berbagai seller terpercaya.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-full bg-white px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-slate-100"
              >
                Lihat produk
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-white/70 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Masuk
              </Link>
            </div>
          </div>
        </section>

        <section className="grid gap-3 md:grid-cols-3">
          {categories.map((category) => (
            <div
              key={category.name}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <h2 className="font-semibold text-slate-900">{category.name}</h2>
              <p className="mt-1 text-sm text-slate-600">
                {category.description}
              </p>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-slate-900">
              Produk terlaris
            </h2>
            <p className="text-sm text-slate-600">Pilihan terbaik hari ini</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
