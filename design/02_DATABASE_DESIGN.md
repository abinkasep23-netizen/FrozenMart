# FrozenMart - Database Design (Phase 02)

## Overview

Database FrozenMart dirancang dengan PostgreSQL melalui Supabase dan diakses via Prisma ORM. Desain mengikuti aturan di `DATABASE_RULES.md`: UUID primary key, timestamp wajib, relasi jelas, dan tidak ada data orphan.

---

## Entities

### 1. users

Profil pengguna aplikasi. Autentikasi password ditangani oleh Supabase Auth; kolom `password_hash` disediakan sebagai fallback dokumentasi jika diperlukan migrasi manual.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK, mengacu ke `auth.users(id)` |
| name | String | Nama lengkap |
| email | String | Unique |
| password_hash | String | Opsional, managed by Supabase Auth |
| role | Enum | `customer`, `seller`, `admin` |
| phone | String | Nomor telepon |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `email`

---

### 2. sellers

Data toko penjual. Satu user hanya bisa memiliki satu toko.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| user_id | UUID | FK → users.id, unique |
| store_name | String | Nama toko |
| store_description | String | Deskripsi toko |
| rating | Float | Rata-rata rating, default 0 |
| status | Enum | `active`, `pending`, `suspended` |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `user_id`

---

### 3. categories

Kategori produk frozen food.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| name | String | Nama kategori |
| slug | String | Unique, URL-friendly |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `slug`

---

### 4. products

Daftar produk yang dijual seller.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| seller_id | UUID | FK → sellers.id |
| category_id | UUID | FK → categories.id |
| name | String | Nama produk |
| description | String | Deskripsi |
| price | Int | Harga dalam Rupiah (sen) |
| stock | Int | Stok tersedia |
| weight_gram | Int | Berat produk dalam gram |
| image_url | String | URL gambar utama |
| status | Enum | `active`, `inactive`, `out_of_stock` |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `seller_id`, `category_id`

---

### 5. carts

Keranjang belanja per user. Satu user bisa memiliki banyak item cart.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| user_id | UUID | FK → users.id |
| product_id | UUID | FK → products.id |
| quantity | Int | Jumlah item |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `user_id`, `product_id`

**Rules**:
- Quantity harus ≥ 1.
- Tidak boleh melebihi stock produk.

---

### 6. addresses

Alamat pengiriman customer.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| user_id | UUID | FK → users.id |
| label | String | Label alamat (Rumah, Kantor) |
| recipient_name | String | Nama penerima |
| phone | String | Telepon penerima |
| address_line | String | Alamat lengkap |
| city | String | Kota |
| postal_code | String | Kode pos |
| is_default | Boolean | Default address |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `user_id`

---

### 7. orders

Pesanan customer.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| user_id | UUID | FK → users.id |
| address_id | UUID | FK → addresses.id |
| total_price | Int | Total harga produk |
| shipping_cost | Int | Biaya ongkir (dummy di phase awal) |
| status | Enum | `pending`, `paid`, `processing`, `shipped`, `completed`, `cancelled` |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `user_id`, `address_id`

---

### 8. order_items

Item dalam satu pesanan. Menyimpan snapshot harga agar historis tetap konsisten.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| order_id | UUID | FK → orders.id |
| product_id | UUID | FK → products.id |
| seller_id | UUID | FK → sellers.id |
| quantity | Int | Jumlah |
| price_snapshot | Int | Harga saat checkout |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `order_id`, `product_id`, `seller_id`

---

### 9. reviews

Review produk oleh customer yang sudah membeli.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| user_id | UUID | FK → users.id |
| product_id | UUID | FK → products.id |
| order_id | UUID | FK → orders.id |
| rating | Int | 1-5 |
| comment | String | Teks review |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `user_id`, `product_id`, `order_id`

**Rules**:
- Hanya user yang memiliki order completed untuk produk tersebut yang boleh review.
- Satu order item → maksimal 1 review per produk.

---

### 10. wishlists

Produk favorit user.

| Field | Type | Notes |
|-------|------|-------|
| id | UUID | PK |
| user_id | UUID | FK → users.id |
| product_id | UUID | FK → products.id |
| created_at | DateTime | Timestamp |
| updated_at | DateTime | Timestamp |

**Indexes**: `user_id`, `product_id`

---

## Relations

```text
users ──▶ sellers           (1 → 1)
users ──▶ carts             (1 → n)
users ──▶ addresses         (1 → n)
users ──▶ orders            (1 → n)
users ──▶ reviews           (1 → n)
users ──▶ wishlists         (1 → n)

sellers ──▶ products        (1 → n)
sellers ──▶ order_items     (1 → n)

categories ──▶ products     (1 → n)

products ──▶ carts          (1 → n)
products ──▶ order_items   (1 → n)
products ──▶ reviews       (1 → n)
products ──▶ wishlists     (1 → n)

orders ──▶ order_items      (1 → n)
orders ──▶ addresses        (n → 1)
```

---

## Data Flow

1. **User action di UI** (misal: tambah ke cart).
2. **API route** menerima request.
3. **Service layer** memvalidasi input (stock, quantity, user).
4. **Prisma** melakukan operasi database (insert/update).
5. **Response** dikembalikan ke UI dengan data terbaru.

### Contoh Flow: Checkout

```text
Cart → Validasi stock → Buat Order → Kurangi stock produk → Buat OrderItems → Kosongkan cart → Response order_id
```

---

## Business Rules Enforcement

- **Stock tidak minus**: stok dikurangi hanya saat order berhasil dibuat; jika stok tidak cukup, transaksi gagal.
- **Produk habis**: jika `stock` = 0, `status` otomatis `out_of_stock`.
- **Data orphan**: semua tabel wajib memiliki relasi ke user, seller, atau order.
- **Price snapshot**: `order_items.price_snapshot` menyimpan harga saat checkout, tidak berubah meskipun harga produk berubah.
