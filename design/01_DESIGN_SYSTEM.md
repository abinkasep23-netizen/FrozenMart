# FrozenMart - Design System (Phase 01)

## Brand Identity

FrozenMart adalah marketplace modern khusus frozen food di Indonesia. Visual identity mengedepankan kesan **bersih, segar, terpercaya, dan familiar** seperti Shopee/Tokopedia namun dengan sentuhan "frosty" yang ringan.

---

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `--color-primary` | `#2563EB` | Primary buttons, active nav, links, CTA |
| `--color-primary-foreground` | `#FFFFFF` | Text on primary background |
| `--color-background` | `#FFFFFF` | Page background |
| `--color-surface` | `#F3F4F6` | Section backgrounds, card separators |
| `--color-muted` | `#E0F2FE` | Soft badges, category icon backgrounds, hover |
| `--color-foreground` | `#111827` | Primary text |
| `--color-secondary-foreground` | `#6B7280` | Secondary text, placeholder, captions |
| `--color-success` | `#22C55E` | Checkout success, stock ok |
| `--color-error` | `#EF4444` | Out of stock, validation errors |
| `--color-warning` | `#F59E0B` | Flash sale, low stock, ratings |
| `--color-disabled` | `#9CA3AF` | Disabled elements |
| `--color-border` | `#E5E7EB` | Card borders, dividers |

---

## Typography

- **Font Family**: `Inter, system-ui, sans-serif` for all UI text.
- **Numeric Font**: `Geist Mono` or tabular numbers for prices and stock counts.
- **Headings**: Bold, tight line-height.
- **Body**: Regular, readable.

### Type Scale

| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | 32-40px | 700 | 1.2 |
| H2 | 24-32px | 700 | 1.25 |
| H3 | 18-24px | 600 | 1.3 |
| Body | 14-16px | 400 | 1.5 |
| Caption | 12px | 400 | 1.4 |
| Button | 14px | 500 | 1 |
| Price | 16-18px | 700 | 1.2 |

---

## Spacing & Layout

- **Max Container Width**: 1280px
- **Page Padding**: 16px mobile, 24px tablet, 32px desktop
- **Card Radius**: 12px
- **Button Radius**: 8px (default), 9999px (pill for search/chips)
- **Grid**: 2 columns mobile, 4-6 columns desktop
- **Shadows**: Subtle, only for cards and floating nav: `0 1px 3px rgba(0,0,0,0.08)`

---

## Component Primitives

### Buttons
- **Primary**: `bg-primary text-white rounded-lg h-10 px-4`
- **Secondary/Outline**: `border border-border bg-white text-foreground`
- **Ghost**: `hover:bg-muted`
- **Icon Button (Add to Cart)**: Circular, primary background, white icon

### Inputs
- Rounded-lg, border `#E5E7EB`, focus ring primary
- Search input: pill shape with shadow

### Cards
- White background, 12px radius, 1px border `#F3F4F6`
- Image area top, content padding 12px
- Hover: subtle shadow + translateY(-2px)

### Badges
- **Discount**: Red background, white text
- **Category**: Light blue muted background, primary text
- **Stock Warning**: Orange background
- **Out of Stock**: Gray background

### Navigation
- **Mobile**: Fixed bottom nav with 4-5 items
- **Desktop**: Top navbar with search, cart, account
- **Seller/Admin**: Sidebar on desktop, top bar + bottom sheet on mobile

---

## Animation & Interaction

- Subtle transitions only (150-200ms ease)
- Product card hover: lift + shadow
- Button hover: opacity/background darken
- Page transitions: fade (Framer Motion)
- Loading: skeleton instead of spinner
- Modal/sheet: slide up on mobile, fade on desktop

---

## Accessibility

- Minimum contrast ratio 4.5:1 for body text
- Touch targets minimum 44x44px
- Form inputs must have associated labels
- Focus indicators visible
- Keyboard navigation supported
