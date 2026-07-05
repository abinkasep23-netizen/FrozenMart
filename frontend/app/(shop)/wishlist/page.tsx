"use client"

import Link from "next/link"

import { ProductCard } from "@/components/product/product-card"
import { Button } from "@/components/ui/button"
import { useWishlistStore } from "@/store/wishlist.store"

export default function WishlistPage() {
  const items = useWishlistStore((state) => state.items)
  const clearWishlist = useWishlistStore((state) => state.clearWishlist)

  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium text-sky-600">Wishlist</p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Produk yang kamu simpan
            </h1>
          </div>
          {items.length > 0 ? (
            <Button variant="outline" onClick={clearWishlist}>
              Kosongkan wishlist
            </Button>
          ) : null}
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-600 shadow-sm">
            <p className="font-medium text-slate-900">
              Belum ada produk yang disimpan.
            </p>
            <p className="mt-2 text-sm">
              Simpan produk favoritmu dari katalog untuk dilihat lagi nanti.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex text-sm font-medium text-sky-600 hover:underline"
            >
              Jelajahi produk
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
