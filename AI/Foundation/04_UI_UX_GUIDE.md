# FrozenMart - UI / UX Design Guide

## 1. Design Philosophy

FrozenMart harus terasa seperti marketplace modern skala besar:

- Simple but powerful
- Clean interface
- Fast interaction
- Mobile-first experience
- Familiar like Shopee / Tokopedia / TikTok Shop

---

## 2. Color System

### Primary Color
- Blue: #2563EB

### Background
- White: #FFFFFF
- Light Gray: #F3F4F6

### Text
- Primary Text: #111827
- Secondary Text: #6B7280

### Status Colors
- Success (Checkout): #22C55E
- Error (Out of Stock): #EF4444
- Warning: #F59E0B
- Disabled: #9CA3AF

---

## 3. Typography

- Font: Inter / system-ui
- Heading: Bold, large
- Body: Regular, readable
- Small text: Gray tone

Hierarchy:
- H1: 32–40px
- H2: 24–32px
- H3: 18–24px
- Body: 14–16px

---

## 4. Layout System

- Grid-based layout
- Max width: 1200–1400px
- Mobile-first design
- Responsive breakpoints:
  - Mobile: < 640px
  - Tablet: 640px – 1024px
  - Desktop: > 1024px

---

## 5. UI Components

### Core Components:
- Button
- Input
- Card
- Modal
- Navbar
- Sidebar
- Footer
- Badge
- Toast
- Skeleton Loader

---

## 6. Product Card Design

Each product card must include:

- Product image
- Product name
- Price
- Stock status
- Seller name
- Rating (optional)
- Add to cart button

---

## 7. Product States

### In Stock:
- Normal display

### Low Stock:
- Warning badge

### Out of Stock:
- Grayed out
- Disabled button
- “Habis” label

---

## 8. UX Flow

### Customer Flow:
Home → Search → Product Detail → Add to Cart → Checkout → Payment → Success

### Seller Flow:
Dashboard → Add Product → Manage Stock → View Orders

---

## 9. Animation Rules

- Subtle transitions only
- Hover effects on cards
- Smooth page transitions
- Loading skeleton instead of spinner

Use Framer Motion for:
- Page transitions
- Modal open/close
- Product card hover

---

## 10. Mobile First Rules

- All UI must work on mobile first
- Buttons must be touch friendly
- No tiny text
- Bottom navigation for mobile (optional)

---

## 11. Accessibility

- Contrast must be readable
- Buttons must have labels
- Forms must have validation messages
- Keyboard navigation supported

---

## 12. UI Mood

FrozenMart should feel:

- Clean
- Fast
- Trustworthy
- Modern marketplace
- Not cluttered

---

## 13. Inspiration

- Shopee UI (structure)
- Tokopedia (layout logic)
- TikTok Shop (product flow)
- GrabMart (simplicity)