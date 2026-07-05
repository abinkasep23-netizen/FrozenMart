# FrozenMart - Tech Stack

## 1. Frontend Framework

### Next.js (App Router)
Alasan:
- SEO friendly
- Scalable
- Fullstack support
- Industry standard (2025+)

---

## 2. Language

### TypeScript
Alasan:
- Type safety
- Mengurangi bug
- Lebih mudah maintain project besar
- Wajib untuk production-level app

---

## 3. UI Styling

### Tailwind CSS
Alasan:
- Cepat dalam development
- Consistent design system
- Mudah responsive

---

## 4. Backend

### Supabase + Next.js API Routes

Alasan:
- Supabase menyediakan Auth + Database + Storage
- Mengurangi kompleksitas backend awal
- Bisa scale ke full backend nanti

---

## 5. Database

### PostgreSQL (via Supabase)

Alasan:
- Relational database
- Cocok untuk marketplace
- Stabil dan scalable

---

## 6. ORM

### Prisma

Alasan:
- Type-safe database query
- Mudah maintain schema
- Integrasi bagus dengan PostgreSQL

---

## 7. Authentication

### Supabase Auth

Fitur:
- Email login
- OAuth (future)
- Session management
- Secure token handling

---

## 8. State Management

### TanStack Query (React Query)

Alasan:
- Server state management terbaik
- Cache otomatis
- Reduce API calls

Optional:
- Zustand (local UI state)

---

## 9. Form Handling

### React Hook Form + Zod

Alasan:
- Validation kuat
- Performance bagus
- Clean code

---

## 10. Payment Gateway

### Midtrans

Alasan:
- Support Indonesia
- Mudah integrasi
- Support berbagai metode pembayaran

---

## 11. Image Storage

### Supabase Storage / Cloudinary

Alasan:
- Upload gambar produk
- Optimized image delivery

---

## 12. UI Components

### shadcn/ui

Alasan:
- Modern UI components
- Customizable
- Clean design system

---

## 13. Animation

### Framer Motion

Alasan:
- Smooth UI interaction
- Marketplace feel modern

---

## 14. Deployment

### Vercel

Alasan:
- Native Next.js support
- Fast deployment
- Free tier cukup untuk development

---

## 15. Code Quality Tools

- ESLint
- Prettier
- Husky (optional git hooks)

---

## 16. Summary Stack

Frontend:
- Next.js + TypeScript + Tailwind + shadcn/ui

Backend:
- Next.js API + Supabase

Database:
- PostgreSQL

Auth:
- Supabase Auth

State:
- React Query + Zustand

Payment:
- Midtrans

Deploy:
- Vercel