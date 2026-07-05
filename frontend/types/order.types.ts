export type OrderStatus = "pending" | "paid" | "processing" | "shipped" | "completed" | "cancelled"

export interface Order {
  id: string
  userId: string
  totalPrice: number
  status: OrderStatus
  createdAt: Date
  updatedAt: Date
}
