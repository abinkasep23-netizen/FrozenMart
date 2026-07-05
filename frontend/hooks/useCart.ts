"use client"

import { useMemo } from "react"

import { useCartStore } from "@/store/cart.store"
import type { Product } from "@/types/product.types"

export function useCart() {
  const items = useCartStore((state) => state.items)
  const addItem = useCartStore((state) => state.addItem)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const clearCart = useCartStore((state) => state.clearCart)

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  )

  return {
    items,
    totalItems,
    isLoading: false,
    addItem: (product: Product) => addItem(product),
    removeItem: (productId: string) => removeItem(productId),
    updateQuantity: (productId: string, quantity: number) =>
      updateQuantity(productId, quantity),
    clearCart,
  }
}
