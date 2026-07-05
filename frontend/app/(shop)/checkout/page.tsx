"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { Product } from "@/types/product.types"
import { formatCurrency } from "@/utils/formatCurrency"

const checkoutItems: Array<{ product: Product; quantity: number }> = [
  {
    product: {
      id: "prod-1",
      sellerId: "seller-1",
      name: "Frozen Salmon Fillet",
      description: "Salmon beku premium siap dipanggang.",
      price: 180000,
      stock: 24,
      categoryId: "seafood",
      imageUrl:
        "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=800&q=80",
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    quantity: 1,
  },
  {
    product: {
      id: "prod-2",
      sellerId: "seller-2",
      name: "Frozen Mixed Vegetables",
      description: "Campuran sayur beku praktis untuk masakan harian.",
      price: 42000,
      stock: 56,
      categoryId: "vegetables",
      status: "active",
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    quantity: 2,
  },
]

export default function CheckoutPage() {
  const [submitted, setSubmitted] = useState(false)

  const subtotal = useMemo(
    () =>
      checkoutItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    []
  )

  const shipping = 15000
  const total = subtotal + shipping

  function handleSubmit() {
    setSubmitted(true)
  }

  return (
    <main className="min-h-svh bg-slate-50 p-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-sky-600">Checkout</p>
            <h1 className="text-3xl font-semibold text-slate-900">
              Lengkapi pesanan Anda
            </h1>
          </div>
          <Link
            href="/cart"
            className="text-sm font-medium text-sky-600 hover:underline"
          >
            Kembali ke keranjang
          </Link>
        </div>

        {submitted ? (
          <section className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 text-emerald-800 shadow-sm">
            <h2 className="text-xl font-semibold">Pesanan berhasil dibuat</h2>
            <p className="mt-2 text-sm">
              Terima kasih! Pesanan Anda sedang diproses dan akan segera kami
              siapkan.
            </p>
          </section>
        ) : null}

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              Alamat pengiriman
            </h2>
            <div className="space-y-3 text-sm text-slate-600">
              <div>
                <p className="font-medium text-slate-900">Nama penerima</p>
                <p>Rina Putri</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">Alamat</p>
                <p>Jl. Merdeka No. 12, Jakarta Selatan</p>
              </div>
              <div>
                <p className="font-medium text-slate-900">Kontak</p>
                <p>+62 812 3456 7890</p>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-slate-900">
                Item pesanan
              </h3>
              {checkoutItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 p-3"
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {item.product.name}
                    </p>
                    <p className="text-sm text-slate-600">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-slate-900">
                    {formatCurrency(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">
              Ringkasan bayar
            </h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Ongkir</span>
                <span>{formatCurrency(shipping)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
            <Button className="mt-6 w-full" onClick={handleSubmit}>
              {submitted ? "Pesanan diproses" : "Bayar sekarang"}
            </Button>
          </aside>
        </div>
      </div>
    </main>
  )
}
