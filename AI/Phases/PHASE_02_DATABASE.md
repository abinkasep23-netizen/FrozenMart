# PHASE 02 - DATABASE SYSTEM

## 🧭 PURPOSE
Phase ini bertujuan untuk mendefinisikan struktur data (database) dari seluruh aplikasi berdasarkan UI/UX yang sudah dibuat di Phase 01.

Database belum diimplementasikan, hanya desain struktur.

---

## 🎯 OUTPUT TARGET PHASE

Di akhir phase ini harus ada:

- Entity / tabel utama
- Relasi antar data
- Struktur field setiap tabel
- Data flow dasar (input → simpan → ambil)
- Aturan database (rules)

---

## 🧠 FOUNDATION DEPENDENCY

Wajib mengikuti:

- 05_DATABASE_RULES.md
- 02_MASTER_RULES.md
- 03_TECH_STACK.md

Jika konflik:
👉 MASTER_RULES menang

---

## 🗂️ CORE ENTITIES (WAJIB DIDEFINE)

Minimal sistem harus memiliki entity seperti:

- User
- Session / Auth Data
- Core Feature Data (sesuai aplikasi kamu)
- System Logs (opsional tapi disarankan)

---

## 👤 USER ENTITY

Contoh struktur dasar:

- id
- name
- email
- password_hash
- role
- created_at
- updated_at

---

## 🔐 AUTH / SESSION DATA

- user_id
- token / session_id
- expired_at
- created_at

---

## 🧠 CORE DATA RULE

- Semua data harus punya ID unik
- Semua data harus punya timestamp
- Tidak boleh ada data tanpa tujuan jelas
- Tidak boleh bikin tabel tanpa kebutuhan dari UI/UX Phase

---

## 🔄 DATA FLOW RULE

Alur data wajib jelas:

1. User action (UI)
2. Request dikirim
3. Data divalidasi
4. Data disimpan ke database
5. Response dikembalikan ke UI

---

## ⚙️ DATABASE DESIGN RULES

- Gunakan struktur yang scalable
- Hindari duplikasi data
- Normalisasi data jika perlu
- Jangan bikin tabel berlebihan
- Semua relasi harus jelas (1-1, 1-n, n-n)

---

## ❌ LARANGAN PHASE 02

- Tidak boleh implementasi database beneran
- Tidak boleh coding backend
- Tidak boleh bikin API logic detail
- Tidak boleh lompat ke authentication system full

---

## 📊 OUTPUT FORMAT

Semua database harus ditulis dalam bentuk:

- Tabel
- Field list
- Relasi diagram (teks)

---

## 🧩 EXAMPLE FORMAT

### USER TABLE
- id (PK)
- name
- email

### RELATION
User → Many Posts (jika ada fitur posting)

---

## ✅ COMPLETION CRITERIA

Phase 02 selesai jika:

- Semua entity utama sudah didefinisikan
- Relasi data sudah jelas
- Data flow sudah sesuai UI/UX
- Tidak ada tabel tanpa fungsi

---

## 🚀 NEXT PHASE

➡️ PHASE_03_AUTH.md