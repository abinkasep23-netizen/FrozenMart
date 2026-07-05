# PHASE 04 - FRONTEND SYSTEM

## 🧭 PURPOSE
Phase ini bertujuan untuk mendefinisikan implementasi frontend berdasarkan UI/UX (Phase 01), Database (Phase 02), dan Auth (Phase 03).

Ini masih level desain & struktur, belum coding nyata.

---

## 🎯 OUTPUT TARGET PHASE

Di akhir phase ini harus ada:

- Struktur frontend project
- Mapping halaman dari UI/UX
- Struktur komponen UI
- State management flow
- Data flow dari backend ke UI

---

## 🧠 FOUNDATION DEPENDENCY

Wajib mengikuti:

- 04_UI_UX_GUIDE.md
- 06_API_RULES.md
- 08_CODING_STANDARD.md
- 10_AI_BEHAVIOR.md
- 02_MASTER_RULES.md

Jika konflik:
👉 MASTER_RULES menang

---

## 🧱 FRONTEND STRUCTURE (LOGICAL)

Frontend harus dibagi menjadi:

- Pages (halaman utama)
- Components (UI kecil)
- Layouts (struktur halaman)
- Services (penghubung API)
- State (data management)

---

## 📄 PAGE MAPPING

Dari Phase 01 UI/UX:

- Landing Page → /home
- Login/Register → /auth
- Dashboard → /dashboard
- Main Feature → /app
- Settings → /settings

---

## 🧩 COMPONENT STRUCTURE

Minimal komponen:

- Button
- Input
- Card
- Navbar
- Sidebar
- Modal
- Form handler

Semua komponen harus reusable.

---

## 🔄 DATA FLOW FRONTEND

Flow data:

1. User interaction (UI)
2. Frontend state update
3. API request (backend)
4. Response diterima
5. UI update

---

## ⚙️ STATE MANAGEMENT

Pilih model:

- Local state (component level)
- Global state (app level)
- Server state (API data)

Rules:
- Jangan semua data dibuat global
- Gunakan state sesuai kebutuhan

---

## 🌐 API INTEGRATION LAYER

Frontend tidak boleh langsung akses database.

Harus lewat:

- API service layer
- Auth token validation
- Error handling layer

---

## 🎨 UI IMPLEMENTATION RULE

- Ikuti UI/UX Phase 01
- Tidak boleh improvisasi desain tanpa alasan
- Semua UI harus punya data source
- Tidak boleh ada halaman kosong tanpa fungsi

---

## ⚠️ FRONTEND LIMITATION

- Tidak boleh langsung akses database
- Tidak boleh bypass auth system
- Tidak boleh hardcode data production
- Tidak boleh bikin UI tanpa backend mapping

---

## 🧠 FRONTEND THINKING MODEL

Frontend harus berpikir:

UI → Action → State → API → Response → UI update

---

## 📦 OUTPUT FORMAT

- Folder structure
- Page mapping table
- Component list
- Data flow diagram (text)

---

## ❌ LARANGAN PHASE 04

- Tidak boleh coding full project
- Tidak boleh deploy
- Tidak boleh bikin backend logic
- Tidak boleh skip API rules

---

## ✅ COMPLETION CRITERIA

Phase 04 selesai jika:

- Semua halaman UI sudah mapped ke route
- Component system jelas
- Data flow frontend jelas
- API layer sudah didefinisikan

---

## 🚀 NEXT PHASE

➡️ PHASE_05_MARKETPLACE.md