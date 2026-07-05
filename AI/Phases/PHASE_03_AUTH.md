# PHASE 03 - AUTH SYSTEM

## 🧭 PURPOSE
Phase ini bertujuan untuk mendefinisikan sistem autentikasi dan otorisasi (login, register, role, access control) berdasarkan database yang sudah dibuat di Phase 02.

Belum implementasi coding, hanya desain sistem.

---

## 🎯 OUTPUT TARGET PHASE

Di akhir phase ini harus ada:

- Alur login & register
- Struktur autentikasi (session/token)
- Role system (hak akses user)
- Security rules dasar
- Access control flow

---

## 🧠 FOUNDATION DEPENDENCY

Wajib mengikuti:

- 06_API_RULES.md
- 05_DATABASE_RULES.md
- 02_MASTER_RULES.md
- 10_AI_BEHAVIOR.md

Jika konflik:
👉 MASTER_RULES menang

---

## 🔐 AUTH FLOW (GLOBAL)

Alur dasar sistem:

1. User register / login
2. Server validasi data
3. Sistem buat session/token
4. User mendapat akses
5. Setiap request diverifikasi

---

## 👤 AUTH METHODS

Pilih salah satu atau kombinasi:

- Email + Password
- Token-based auth (JWT / session)
- OAuth (opsional di phase lanjut)

---

## 🧾 USER SESSION RULE

- Setiap user hanya boleh punya session valid
- Session harus punya expiry time
- Session harus bisa di-revoke (logout)
- Semua session harus tercatat

---

## 🧠 ROLE SYSTEM

Minimal role:

- USER (default)
- ADMIN
- SYSTEM (internal use)

---

## 🔑 ACCESS CONTROL RULE

- USER hanya akses data sendiri
- ADMIN bisa akses semua data
- SYSTEM hanya untuk internal logic

Setiap endpoint / fitur harus punya rule akses

---

## 🛡️ SECURITY RULES

- Password harus di-hash (tidak boleh plaintext)
- Token harus aman dan tidak mudah ditebak
- Validasi input wajib di semua request
- Hindari direct access ke data tanpa auth check

---

## 🔄 AUTH FLOW DETAIL

### REGISTER
1. User input data
2. Validasi email/password
3. Hash password
4. Simpan ke database
5. Return success

### LOGIN
1. User input credentials
2. Validasi data
3. Cocokkan password hash
4. Generate session/token
5. Return token

### LOGOUT
1. Invalidate session/token
2. Hapus akses aktif

---

## ❌ LARANGAN PHASE 03

- Tidak boleh implementasi backend code
- Tidak boleh bikin UI login detail
- Tidak boleh implement API nyata
- Tidak boleh lompat ke frontend logic

---

## 🧩 OUTPUT FORMAT

- Flow diagram (teks)
- Rule list
- Struktur logic auth

---

## ⚠️ IMPORTANT RULE

Semua sistem auth harus mengikuti:

👉 MASTER_RULES.md adalah hukum tertinggi

---

## ✅ COMPLETION CRITERIA

Phase 03 selesai jika:

- Login/register flow jelas
- Role system sudah ditentukan
- Session/token system sudah jelas
- Security rules sudah lengkap

---

## 🚀 NEXT PHASE

➡️ PHASE_04_FRONTEND.md