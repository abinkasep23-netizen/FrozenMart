"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart"
import type { Product } from "@/types/product.types"

interface AddToCartButtonProps {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart()
  const [feedback, setFeedback] = useState<string | null>(null)

  useEffect(() => {
    if (!feedback) {
      return
    }

    const timer = window.setTimeout(() => setFeedback(null), 1800)
    return () => window.clearTimeout(timer)
  }, [feedback])

  function handleAddToCart() {
    addItem(product)
    setFeedback("Produk ditambahkan ke keranjang")
  }

  if (product.stock <= 0) {
    return (
      <Button variant="outline" className="w-full" disabled>
        Stok habis
      </Button>
    )
  }

  return (
    <div className="flex w-full flex-col gap-2">
      <Button onClick={handleAddToCart} className="w-full">
        Tambah ke keranjang
      </Button>
      {feedback ? <p className="text-sm text-emerald-600">{feedback}</p> : null}
    </div>
  )
}
