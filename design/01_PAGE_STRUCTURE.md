# FrozenMart - Page Structure (Phase 01)

## Route Groups (Next.js App Router)

| Route Group | Path | Purpose |
|-------------|------|---------|
| `(auth)` | `/login`, `/register` | Authentication pages |
| `(shop)` | `/`, `/products`, `/product/[id]`, `/cart`, `/checkout` | Customer shopping flow |
| `(seller)` | `/seller/dashboard`, `/seller/products`, `/seller/orders` | Seller management |
| `(admin)` | `/admin/dashboard`, `/admin/users`, `/admin/products` | Admin management |
| `api` | `/api/*` | Next.js API routes |

## Page Descriptions

### Customer Pages

| Page | URL | Layout | Key Elements |
|------|-----|--------|--------------|
| Home | `/` | Mobile-first feed | Search bar, hero banner, category grid, flash sale, product grid, bottom nav |
| Products | `/products` | Feed with filters | Filter pills, sort, product grid |
| Product Detail | `/product/[id]` | Detail page | Image gallery, price, stock, seller info, add to cart, reviews |
| Cart | `/cart` | List page | Cart items, quantity controls, summary, checkout CTA |
| Checkout | `/checkout` | Form page | Address, order summary, payment method, confirm |

### Seller Pages

| Page | URL | Layout | Key Elements |
|------|-----|--------|--------------|
| Seller Dashboard | `/seller/dashboard` | Dashboard layout | Stats cards, recent orders, quick actions |
| Manage Products | `/seller/products` | Table + grid | Product list, add/edit, stock status |
| Seller Orders | `/seller/orders` | Table | Incoming orders, status update |

### Admin Pages

| Page | URL | Layout | Key Elements |
|------|-----|--------|--------------|
| Admin Dashboard | `/admin/dashboard` | Dashboard layout | Platform stats, charts, recent activity |
| Manage Users | `/admin/users` | Table | User list, role management |
| Manage Products | `/admin/products` | Table | All products, moderation actions |

## Layout Rules

- **Global Layout**: Header (desktop) / Bottom Nav (mobile), Toaster, ThemeProvider.
- **Auth Layout**: Centered card, minimal distractions.
- **Shop Layout**: Header with search + cart, max-width container, bottom nav mobile.
- **Seller/Admin Layout**: Sidebar (desktop) / top bar + sheet menu (mobile).
- All layouts are responsive and mobile-first.
