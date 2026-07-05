import { Button } from "@/components/ui/button"
import type { Product } from "@/types/product.types"
import { formatCurrency } from "@/utils/formatCurrency"

interface CartItemProps {
  product: Product
  quantity: number
  onIncrease: (productId: string) => void
  onDecrease: (productId: string) => void
  onRemove: (productId: string) => void
}

export function CartItem({
  product,
  quantity,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemProps) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-slate-100 text-sm text-slate-500">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-full w-full rounded-xl object-cover"
            />
          ) : (
            "IMG"
          )}
        </div>

        <div>
          <p className="font-semibold text-slate-900">{product.name}</p>
          <p className="text-sm text-slate-600">
            {formatCurrency(product.price)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onDecrease(product.id)}
          >
            −
          </Button>
          <span className="min-w-6 text-center text-sm font-medium">
            {quantity}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => onIncrease(product.id)}
          >
            +
          </Button>
        </div>
        <Button variant="ghost" size="sm" onClick={() => onRemove(product.id)}>
          Hapus
        </Button>
      </div>
    </div>
  )
}
