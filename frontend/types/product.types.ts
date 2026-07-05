export type ProductStatus = "active" | "inactive" | "out_of_stock"

export interface Product {
  id: string
  sellerId: string
  name: string
  description: string
  price: number
  stock: number
  categoryId: string
  imageUrl?: string
  status: ProductStatus
  createdAt: Date
  updatedAt: Date
}
