"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

import { useAuth } from "@/hooks/useAuth"

const links = [
  {
    href: "/",
    label: "Beranda",
    roles: ["customer", "seller", "admin"] as const,
  },
  {
    href: "/products",
    label: "Produk",
    roles: ["customer", "seller", "admin"] as const,
  },
  {
    href: "/wishlist",
    label: "Wishlist",
    roles: ["customer", "seller", "admin"] as const,
  },
  {
    href: "/cart",
    label: "Keranjang",
    roles: ["customer", "seller", "admin"] as const,
  },
  {
    href: "/orders",
    label: "Pesanan",
    roles: ["customer", "seller", "admin"] as const,
  },
  { href: "/seller/dashboard", label: "Seller", roles: ["seller"] as const },
  { href: "/admin/dashboard", label: "Admin", roles: ["admin"] as const },
]

export function Navbar() {
  const pathname = usePathname()
  const { user, isLoading } = useAuth()

  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          FrozenMart
        </Link>
        <nav className="flex flex-wrap items-center gap-2 text-sm">
          {links
            .filter((link) => {
              if (isLoading) return true
              if (!user) {
                return link.href === "/" || link.href === "/products"
              }

              return (link.roles as unknown as string[]).includes(user.role)
            })

            .map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === link.href
                  : pathname.startsWith(link.href)

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-1.5 transition ${
                    isActive
                      ? "bg-sky-600 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-sky-600"
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
        </nav>
      </div>
    </header>
  )
}
