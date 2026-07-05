"use client"

import { useMemo, useState } from "react"

import { ProductCard } from "@/components/product/product-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useProducts } from "@/hooks/useProducts"

const categories = [
  { label: "Semua", value: "all" },
  { label: "Seafood", value: "seafood" },
  { label: "Meat", value: "meat" },
  { label: "Vegetables", value: "vegetables" },
  { label: "Snacks", value: "snacks" },
]

export default function ProductsPage() {
  const { products, isLoading } = useProducts()
  const [query, setQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.toLowerCase()

    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "all" || product.categoryId === activeCategory
      const matchesQuery =
        product.name.toLowerCase().includes(normalizedQuery) ||
        product.description.toLowerCase().includes(normalizedQuery) ||
        product.categoryId.toLowerCase().includes(normalizedQuery)

      return matchesCategory && matchesQuery
    })
  }, [activeCategory, products, query])

  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium tracking-[0.3em] text-sky-600 uppercase">
                Katalog produk
              </p>
              <h1 className="text-2xl font-semibold text-slate-900">
                Temukan frozen food favoritmu
              </h1>
            </div>
            <p className="text-sm text-slate-600">
              {products.length} produk tersedia saat ini
            </p>
          </div>

          <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari produk atau kategori"
              className="max-w-xl"
            />
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={
                    activeCategory === category.value ? "default" : "outline"
                  }
                  size="sm"
                  onClick={() => setActiveCategory(category.value)}
                >
                  {category.label}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {isLoading ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 shadow-sm">
            Memuat produk...
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600 shadow-sm">
            Tidak ada produk yang cocok dengan pencarian saat ini.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
