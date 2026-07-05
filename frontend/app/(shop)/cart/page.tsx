"use client"

import Link from "next/link"

import { CartItem } from "@/components/cart/cart-item"
import { Button } from "@/components/ui/button"
import { useCart } from "@/hooks/useCart"
import { formatCurrency } from "@/utils/formatCurrency"

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCart()

  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )

  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-sky-600">Keranjang</p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Belanjaan Anda
            </h1>
          </div>
          <Link
            href="/"
            className="text-sm font-medium text-sky-600 hover:underline"
          >
            Lanjutkan belanja
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-3">
            {items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-600">
                Keranjang Anda masih kosong.
              </div>
            ) : (
              items.map((item) => (
                <CartItem
                  key={item.product.id}
                  product={item.product}
                  quantity={item.quantity}
                  onIncrease={(productId) => updateQuantity(productId, 1)}
                  onDecrease={(productId) => updateQuantity(productId, -1)}
                  onRemove={removeItem}
                />
              ))
            )}
          </section>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Ringkasan</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(total)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Ongkir</span>
                <span>Gratis</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-2">
              <Link href="/checkout" className="block">
                <Button className="w-full">Lanjut ke checkout</Button>
              </Link>
              <Button variant="outline" className="w-full" onClick={clearCart}>
                Kosongkan keranjang
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
