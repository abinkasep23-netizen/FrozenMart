# FrozenMart - Development Workflow

## 1. Purpose

Dokumen ini mengatur bagaimana AI dan developer bekerja dalam membangun FrozenMart secara bertahap, aman, dan konsisten.

---

## 2. Core Workflow Principle

Semua pekerjaan harus dilakukan berdasarkan PHASE.

Tidak boleh loncat fase.

Tidak boleh mengerjakan lebih dari 1 phase sekaligus.

---

## 3. Phase Execution Rules

Setiap Phase harus:

- Dimulai hanya jika phase sebelumnya selesai 100%
- Menghasilkan output yang bisa dijalankan
- Tidak merusak struktur phase sebelumnya
- Mengikuti semua rules di Foundation

---

## 4. Standard Workflow Steps

Setiap memulai phase:

1. Baca semua file di `Foundation/`
2. Pahami `PROJECT_CONTEXT`
3. Pahami `BUSINESS_RULES`
4. Pahami `MASTER_RULES`
5. Pahami `TECH_STACK`
6. Pahami `UI_UX_GUIDE`
7. Pahami `DATABASE_RULES`
8. Pahami `API_RULES`
9. Pahami `FOLDER_STRUCTURE`
10. Jalankan hanya phase yang diminta

---

## 5. Output Rules

Setiap phase wajib menghasilkan:

- Kode yang bisa dijalankan
- Struktur folder sesuai aturan
- Dokumentasi singkat
- Checklist completion
- Tidak ada file kosong tanpa alasan

---

## 6. Safety Rules

- Jangan menghapus code phase sebelumnya
- Jangan mengubah struktur tanpa alasan teknis
- Jangan mengganti teknologi tanpa izin
- Jika ragu → tanyakan dulu

---

## 7. Testing Rules

Setiap phase harus diuji:

- Tidak ada error build
- Tidak ada error runtime
- UI harus bisa dibuka
- API harus bisa dipanggil

---

## 8. Commit Rules

Setiap perubahan besar harus:

- Dicatat dengan commit jelas
- Contoh:
  - feat: add product service
  - fix: cart calculation bug
  - refactor: auth middleware

---

## 9. Phase Completion Rule

Phase dianggap selesai jika:

- Semua fitur phase berjalan
- Tidak ada error critical
- Checklist phase terpenuhi
- Dokumentasi dibuat

---

## 10. Handoff Rule

Jika pindah AI / chat:

- Selalu baca `PROJECT_MEMORY.md`
- Lanjut dari phase terakhir
- Jangan ulang dari awal

---

## 11. Golden Rule

> Stabilitas lebih penting daripada kecepatan