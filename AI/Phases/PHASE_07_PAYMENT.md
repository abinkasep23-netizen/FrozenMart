# PHASE 07 - PAYMENT SYSTEM

## 🧭 PURPOSE
Phase ini bertujuan untuk mendefinisikan sistem pembayaran dan transaksi finansial dalam aplikasi.

Ini adalah phase yang menghubungkan user action dengan nilai ekonomi (money flow).

---

## 🎯 OUTPUT TARGET PHASE

Di akhir phase ini harus ada:

- Struktur sistem pembayaran
- Flow transaksi uang
- Metode pembayaran yang didukung
- Status pembayaran
- Integrasi dengan marketplace flow

---

## 🧠 FOUNDATION DEPENDENCY

Wajib mengikuti:

- 01_BUSINESS_RULES.md
- 02_MASTER_RULES.md
- 05_DATABASE_RULES.md
- 06_API_RULES.md

Jika konflik:
👉 MASTER_RULES menang

---

## 💳 PAYMENT FLOW OVERVIEW

Alur dasar:

1. User melakukan order / checkout
2. Sistem membuat invoice
3. User memilih metode pembayaran
4. Payment diproses
5. Sistem verifikasi pembayaran
6. Status transaksi diperbarui

---

## 🧾 PAYMENT METHODS (LOGICAL)

Contoh metode:

- Bank Transfer
- E-Wallet
- Virtual Account
- Manual confirmation (fallback)

⚠️ Detail gateway tidak dibahas di phase ini

---

## 📊 PAYMENT STATUS SYSTEM

Setiap transaksi harus punya status:

- PENDING (menunggu pembayaran)
- PAID (sudah dibayar)
- FAILED (gagal)
- EXPIRED (waktu habis)
- REFUNDED (dikembalikan)

---

## 🧱 PAYMENT ENTITY (LOGICAL STRUCTURE)

Minimal data:

- payment_id
- user_id
- order_id
- amount
- method
- status
- created_at
- updated_at

---

## 🔄 PAYMENT FLOW DETAIL

### 1. CREATE PAYMENT
- User checkout
- Sistem buat invoice
- Status = PENDING

### 2. PROCESS PAYMENT
- User bayar via metode pilihan
- Sistem menerima konfirmasi

### 3. VERIFY PAYMENT
- Validasi pembayaran
- Cocokkan nominal & order

### 4. UPDATE STATUS
- Jika valid → PAID
- Jika gagal → FAILED

---

## 🔐 SECURITY RULES

- Semua pembayaran harus tervalidasi
- Tidak boleh trust client-side data
- Semua transaksi harus tercatat
- Tidak boleh ada fake "PAID" status tanpa verifikasi

---

## 🧠 BUSINESS RULE

- Tidak ada order tanpa payment record
- Tidak ada payment tanpa order
- Semua transaksi harus traceable
- Refund harus punya alasan dan log

---

## ⚙️ INTEGRATION FLOW

Payment terhubung dengan:

- Marketplace (Phase 05)
- Database (Phase 02)
- Auth (Phase 03)
- Admin (Phase 06)

---

## ❌ LARANGAN PHASE 07

- Tidak boleh implementasi payment gateway asli
- Tidak boleh coding backend real
- Tidak boleh deploy sistem
- Tidak boleh bypass verifikasi

---

## 🧩 OUTPUT FORMAT

- Payment flow diagram (text)
- Status lifecycle
- Entity structure
- Integration mapping

---

## ✅ COMPLETION CRITERIA

Phase 07 selesai jika:

- Payment flow jelas
- Status sistem lengkap
- Entity payment sudah terdefinisi
- Integrasi dengan marketplace jelas

---

## 🚀 NEXT PHASE

➡️ PHASE_08_SECURITY.md