import Link from "next/link"

import { WishlistButton } from "@/components/product/wishlist-button"
import type { Product } from "@/types/product.types"
import { formatCurrency } from "@/utils/formatCurrency"

interface ProductCardProps {
  product: Product
}

const categoryLabels: Record<string, string> = {
  seafood: "Seafood",
  meat: "Meat",
  vegetables: "Vegetables",
  snacks: "Snacks",
}

export function ProductCard({ product }: ProductCardProps) {
  const categoryLabel = categoryLabels[product.categoryId] ?? product.categoryId

  return (
    <Link
      href={`/product/${product.id}`}
      className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className="relative aspect-square bg-slate-100">
        {product.imageUrl ? (
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            Gambar produk
          </div>
        )}
        <div className="absolute top-3 right-3">
          <WishlistButton product={product} />
        </div>
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-sm font-medium text-sky-600">{categoryLabel}</p>
          <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
            Tersedia
          </span>
        </div>
        <h3 className="font-semibold text-slate-900">{product.name}</h3>
        <p className="line-clamp-2 text-sm text-slate-600">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-sky-600">
            {formatCurrency(product.price)}
          </span>
          <span className="text-sm text-slate-500">Stok {product.stock}</span>
        </div>
      </div>
    </Link>
  )
}
