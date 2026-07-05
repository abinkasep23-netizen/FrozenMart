# FrozenMart - Folder Structure

## 1. Principle

Struktur project harus:
- Modular
- Scalable
- Feature-based (bukan type-based)
- Clean separation of concerns
- Mudah dikembangkan tim besar

---

## 2. Root Structure (Next.js App Router)

- app/
- components/
- lib/
- hooks/
- services/
- store/
- types/
- utils/
- styles/
- prisma/
- public/

---

## 3. App Router Structure

app/
- (auth)/
  - login/
  - register/

- (shop)/
  - products/
  - product/[id]/
  - cart/
  - checkout/

- (seller)/
  - dashboard/
  - products/
  - orders/

- (admin)/
  - dashboard/
  - users/
  - products/

- api/
  - auth/
  - products/
  - cart/
  - orders/
  - sellers/
  - reviews/

---

## 4. Components Structure

components/
- ui/
- shared/
- layout/
- product/
- cart/
- seller/

---

## 5. Services Layer

services/
- auth.service.ts
- product.service.ts
- cart.service.ts
- order.service.ts
- seller.service.ts

---

## 6. Hooks

hooks/
- useAuth.ts
- useCart.ts
- useProducts.ts
- useOrders.ts

---

## 7. State Management

store/
- auth.store.ts
- cart.store.ts
- ui.store.ts

---

## 8. Utils

utils/
- formatCurrency.ts
- validateInput.ts
- calculateStock.ts

---

## 9. Types

types/
- user.types.ts
- product.types.ts
- order.types.ts
- cart.types.ts

---

## 10. Database (Prisma)

prisma/
- schema.prisma
- migrations/

---

## 11. Styles

styles/
- globals.css
- variables.css

---

## 12. Rules

- Jangan campur UI logic dan business logic
- Services wajib untuk API call
- Components harus reusable
- Tidak boleh duplicate code
- Struktur harus tetap feature-based