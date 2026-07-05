"use client"

import { Heart } from "lucide-react"

import { Button } from "@/components/ui/button"
import { useWishlistStore } from "@/store/wishlist.store"
import type { Product } from "@/types/product.types"

interface WishlistButtonProps {
  product: Product
}

export function WishlistButton({ product }: WishlistButtonProps) {
  const items = useWishlistStore((state) => state.items)
  const toggleItem = useWishlistStore((state) => state.toggleItem)

  const isSaved = items.some((item) => item.id === product.id)

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        toggleItem(product)
      }}
      aria-label={isSaved ? "Hapus dari wishlist" : "Simpan ke wishlist"}
    >
      <Heart
        className={`h-4 w-4 ${isSaved ? "fill-rose-500 text-rose-500" : "text-slate-600"}`}
      />
    </Button>
  )
}
