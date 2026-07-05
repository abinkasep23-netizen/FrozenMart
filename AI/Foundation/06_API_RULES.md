# FrozenMart - API Rules

## 1. API Architecture

FrozenMart menggunakan:

- REST API (utama)
- Next.js API Routes (backend layer)
- Supabase client (database access)

---

## 2. API Design Principle

Semua API harus:

- Konsisten
- Predictable
- Secure
- Scalable
- Versioned (future-ready)

---

## 3. Base Response Format

### Success Response
```json
{
  "success": true,
  "message": "string",
  "data": {}
}