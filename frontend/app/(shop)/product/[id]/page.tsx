import Link from "next/link"
import { notFound } from "next/navigation"

import { AddToCartButton } from "@/components/product/add-to-cart-button"
import { ProductCard } from "@/components/product/product-card"
import { getProductById, getProducts } from "@/services/product.service"
import type { Product } from "@/types/product.types"
import { formatCurrency } from "@/utils/formatCurrency"

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = await getProductById(id)

  if (!product) {
    notFound()
  }

  const relatedProducts = (await getProducts())
    .filter((item: Product) => item.id !== product.id)
    .slice(0, 2)

  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <Link
          href="/"
          className="text-sm font-medium text-sky-600 hover:underline"
        >
          ← Kembali ke katalog
        </Link>

        <section className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:grid-cols-[1.1fr_0.9fr]">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-slate-100">
            {product.imageUrl ? (
              <img
                src={product.imageUrl}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-500">
                Gambar produk
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium tracking-[0.2em] text-sky-600 uppercase">
                {product.categoryId}
              </p>
              <h1 className="text-3xl font-semibold text-slate-900">
                {product.name}
              </h1>
              <p className="text-sm text-slate-600">{product.description}</p>
            </div>

            <div className="rounded-2xl bg-slate-50 p-4">
              <p className="text-3xl font-semibold text-slate-900">
                {formatCurrency(product.price)}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Stok tersedia: {product.stock}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex-1">
                <AddToCartButton product={product} />
              </div>
              <Link
                href="/checkout"
                className="flex-1 rounded-full border border-slate-300 px-4 py-2 text-center text-sm font-medium text-slate-700 transition hover:bg-slate-100"
              >
                Beli sekarang
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-600">
              <p className="font-medium text-slate-900">Informasi seller</p>
              <p className="mt-2">Seller ID: {product.sellerId}</p>
              <p className="mt-1">
                Produk ini akan dikirim dalam kondisi beku.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-4 text-sm text-slate-600">
              <p className="font-medium text-slate-900">Review pelanggan</p>
              <p className="mt-2">⭐ 4.8 dari 5 · 24 ulasan</p>
              <p className="mt-1">“Fresh dan praktis untuk masakan harian.”</p>
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-slate-900">
            Produk serupa
          </h2>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {relatedProducts.map((item: Product) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
