export function calculateStock(current: number, requested: number): number {
  return Math.max(0, current - requested)
}
