import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/90 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-slate-600 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-slate-900">FrozenMart</p>
          <p>
            Marketplace frozen food modern untuk kebutuhan harian dan bisnis.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/products" className="transition hover:text-sky-600">
            Produk
          </Link>
          <Link href="/cart" className="transition hover:text-sky-600">
            Keranjang
          </Link>
          <Link
            href="/seller/dashboard"
            className="transition hover:text-sky-600"
          >
            Seller Area
          </Link>
          <Link
            href="/admin/dashboard"
            className="transition hover:text-sky-600"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
