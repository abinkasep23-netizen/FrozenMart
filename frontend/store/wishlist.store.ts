import { create } from "zustand"

import type { Product } from "@/types/product.types"

interface WishlistState {
  items: Product[]
  toggleItem: (product: Product) => void
  removeItem: (productId: string) => void
  clearWishlist: () => void
}

export const useWishlistStore = create<WishlistState>((set) => ({
  items: [],
  toggleItem: (product) =>
    set((state) => {
      const exists = state.items.some((item) => item.id === product.id)
      return {
        items: exists
          ? state.items.filter((item) => item.id !== product.id)
          : [...state.items, product],
      }
    }),
  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
    })),
  clearWishlist: () => set({ items: [] }),
}))
