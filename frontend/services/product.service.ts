import { mockProducts } from "@/lib/mock-data"

const PRODUCTS_API_URL = "/api/products"

export async function getProducts() {
  try {
    const response = await fetch(PRODUCTS_API_URL, { cache: "no-store" })
    if (!response.ok) {
      throw new Error("Unable to load products")
    }

    const payload = await response.json()
    return Array.isArray(payload?.data) ? payload.data : mockProducts
  } catch {
    return mockProducts
  }
}

export async function getProductById(id: string) {
  try {
    const response = await fetch(
      `${PRODUCTS_API_URL}?id=${encodeURIComponent(id)}`,
      { cache: "no-store" }
    )
    if (!response.ok) {
      throw new Error("Unable to load product")
    }

    const payload = await response.json()
    return payload?.data ?? null
  } catch {
    return mockProducts.find((product) => product.id === id) ?? null
  }
}
