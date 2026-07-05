# FrozenMart - Component Library (Phase 01)

## shadcn/ui Base Components (Installed)

| Component | Path | Usage |
|-----------|------|-------|
| Button | `components/ui/button.tsx` | All actions |
| Input | `components/ui/input.tsx` | Forms, search |
| Card | `components/ui/card.tsx` | Product cards, stat cards |
| Dialog | `components/ui/dialog.tsx` | Modals |
| Sheet | `components/ui/sheet.tsx` | Mobile menus, filters |
| Badge | `components/ui/badge.tsx` | Status, labels |
| Sonner | `components/ui/sonner.tsx` | Toast notifications |
| Skeleton | `components/ui/skeleton.tsx` | Loading states |
| Separator | `components/ui/separator.tsx` | Dividers |

## Planned Custom Components

### Layout Components

| Component | Path | Responsibility |
|-----------|------|----------------|
| `MainHeader` | `components/layout/main-header.tsx` | Top navbar with search, cart, menu |
| `BottomNav` | `components/layout/bottom-nav.tsx` | Mobile bottom navigation |
| `Sidebar` | `components/layout/sidebar.tsx` | Seller/Admin sidebar |
| `Footer` | `components/layout/footer.tsx` | Site footer |

### Shared Components

| Component | Path | Responsibility |
|-----------|------|----------------|
| `ProductCard` | `components/product/product-card.tsx` | Product item card |
| `ProductGrid` | `components/product/product-grid.tsx` | Grid layout for products |
| `CategoryGrid` | `components/shared/category-grid.tsx` | Category shortcut grid |
| `HeroBanner` | `components/shared/hero-banner.tsx` | Promotional carousel |
| `FlashSale` | `components/shared/flash-sale.tsx` | Horizontal flash sale section |
| `CartItem` | `components/cart/cart-item.tsx` | Cart line item |
| `OrderCard` | `components/shared/order-card.tsx` | Order summary card |

### Seller Components

| Component | Path | Responsibility |
|-----------|------|----------------|
| `SellerStats` | `components/seller/seller-stats.tsx` | Dashboard stat cards |
| `ProductForm` | `components/seller/product-form.tsx` | Add/Edit product form |
| `OrderTable` | `components/seller/order-table.tsx` | Orders data table |

## Component Behavior Rules

- All data-fetching must happen in hooks/services, not inside UI components.
- Keep components under 200 lines; split when growing.
- Use TypeScript interfaces from `types/`.
- Use Tailwind tokens; avoid hardcoded values.
- All interactive elements must have hover/focus/active states.
