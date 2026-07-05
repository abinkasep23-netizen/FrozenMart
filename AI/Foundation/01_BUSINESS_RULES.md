# FrozenMart - Business Rules

## 1. Marketplace Model
FrozenMart adalah marketplace multi-vendor.
Artinya:
- Banyak seller bisa jual produk
- Customer bisa beli dari banyak seller
- FrozenMart hanya sebagai platform perantara

---

## 2. User Roles

### 2.1 Customer
- Bisa browsing produk
- Bisa membeli produk
- Bisa checkout
- Bisa menyimpan wishlist
- Bisa memberikan review
- Bisa melihat riwayat order

### 2.2 Seller
- Bisa menambahkan produk
- Bisa mengedit produk
- Bisa mengatur stok
- Bisa melihat pesanan masuk
- Bisa mengelola pengiriman

### 2.3 Admin
- Mengontrol semua sistem
- Mengelola user (seller & customer)
- Menghapus produk tidak valid
- Mengontrol kategori
- Melihat laporan transaksi

---

## 3. Product Rules

- Produk hanya boleh kategori frozen food
- Setiap produk wajib punya:
  - Nama
  - Harga
  - Gambar
  - Deskripsi
  - Stok
  - Kategori
  - Berat (gram/kg)
  - Status (aktif / nonaktif)

---

## 4. Stock Rules

- Stock hanya bisa dikurangi ketika order berhasil dibuat
- Stock tidak boleh minus
- Jika stock = 0 → status "Habis"
- Produk habis tetap tampil tapi disabled (abu-abu)

---

## 5. Order Flow

1. Customer pilih produk
2. Masuk ke cart
3. Checkout
4. Sistem membuat order
5. Stock dikurangi otomatis
6. Seller menerima order
7. Seller memproses barang
8. Order dikirim
9. Customer menyelesaikan order
10. Customer bisa review

---

## 6. Cart Rules

- Cart bersifat per-user
- Cart bisa berisi banyak produk
- Quantity bisa diubah
- Harga dihitung real-time
- Cart tersimpan di database (bukan hanya localStorage)

---

## 7. Checkout Rules

- Checkout harus valid alamat
- Checkout harus ada minimal 1 item
- Total harga dihitung otomatis
- Ongkir sementara dummy (Phase awal)
- Payment integration belum aktif (Phase lanjut)

---

## 8. Pricing Rules

- Harga dalam Rupiah (IDR)
- Tidak ada pajak di Phase awal
- Diskon bisa diterapkan per produk atau voucher

---

## 9. Review System

- Hanya user yang sudah membeli bisa review
- 1 order = 1 review per product
- Rating 1–5 bintang
- Review bisa berisi teks + rating

---

## 10. Wishlist Rules

- User bisa simpan produk
- Wishlist tidak mengurangi stock
- Wishlist bisa dihapus kapan saja

---

## 11. Marketplace Rules

- Seller hanya bisa akses produk miliknya
- Admin bisa akses semua data
- Customer tidak bisa melihat data internal seller

---

## 12. Data Integrity Rules

- Tidak boleh ada order tanpa user
- Tidak boleh ada product tanpa seller
- Tidak boleh ada cart tanpa user

---

## 13. Future Expansion

Sistem akan dikembangkan ke:
- Payment gateway
- Real-time chat seller-customer
- Tracking pengiriman
- Promo system
- Flash sale