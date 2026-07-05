# FrozenMart - Database Rules

## 1. Database Type

FrozenMart menggunakan:

- PostgreSQL (via Supabase)

Alasan:
- Relational database cocok untuk marketplace
- Stabil untuk transaksi
- Support scaling besar

---

## 2. Core Principle

Database harus:

- Konsisten
- Tidak redundant
- Relational dengan benar
- Aman dari data corruption

---

## 3. Primary Key Rule

- Semua tabel wajib menggunakan UUID sebagai primary key
- Tidak boleh menggunakan auto increment integer

---

## 4. Timestamp Rule

Setiap tabel wajib memiliki:

- created_at
- updated_at

Optional:
- deleted_at (soft delete)

---

## 5. Core Tables Structure

### USERS
- id (UUID)
- name
- email
- password_hash
- role (customer | seller | admin)
- phone
- created_at
- updated_at

---

### PRODUCTS
- id (UUID)
- seller_id (FK → USERS)
- name
- description
- price
- stock
- category_id
- image_url
- status (active | inactive | out_of_stock)
- created_at
- updated_at

---

### CATEGORIES
- id (UUID)
- name
- slug
- created_at
- updated_at

---

### CARTS
- id (UUID)
- user_id
- product_id
- quantity
- created_at
- updated_at

---

### ORDERS
- id (UUID)
- user_id
- total_price
- status (pending | paid | processing | shipped | completed | cancelled)
- created_at
- updated_at

---

### ORDER_ITEMS
- id (UUID)
- order_id
- product_id
- quantity
- price_snapshot
- created_at
- updated_at

---

### SELLERS
- id (UUID)
- user_id
- store_name
- store_description
- rating
- created_at
- updated_at

---

### REVIEWS
- id (UUID)
- user_id
- product_id
- rating (1–5)
- comment
- created_at
- updated_at

---

### WISHLISTS
- id (UUID)
- user_id
- product_id
- created_at
- updated_at

---

## 6. RELATIONSHIP RULES

- 1 user can have many carts
- 1 user can create many orders
- 1 seller can have many products
- 1 product belongs to 1 seller
- 1 order has many order_items
- 1 product can have many reviews

---

## 7. STOCK RULE

- Stock hanya berkurang saat order berhasil dibuat
- Tidak boleh stock minus
- Jika stock = 0 → status out_of_stock

---

## 8. DATA INTEGRITY RULES

- Tidak boleh ada order tanpa user
- Tidak boleh ada product tanpa seller
- Tidak boleh ada order_item tanpa order

---

## 9. INDEX RULE

Index wajib dibuat untuk:

- user_id
- product_id
- seller_id
- category_id

Untuk performa search & filtering

---

## 10. SECURITY RULE

- Password wajib di-hash
- Tidak menyimpan data sensitif plain text
- Role-based access wajib diterapkan

---

## 11. FUTURE EXPANSION

Database harus siap untuk:

- Payment system
- Chat system
- Notification system
- Promo system
- Flash sale