"use client"

import { useEffect, useState } from "react"

import { getProducts } from "@/services/product.service"
import type { Product } from "@/types/product.types"

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true)
      const data = await getProducts()
      setProducts(data)
      setIsLoading(false)
    }

    loadProducts()
  }, [])

  return {
    products,
    isLoading,
  }
}
