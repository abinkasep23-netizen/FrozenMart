# PHASE 00 - SETUP

## 🧭 PURPOSE
Phase ini bertujuan untuk menyiapkan seluruh struktur project AI agar siap digunakan untuk development tahap selanjutnya.

Phase ini hanya fokus pada:
- validasi struktur folder
- validasi Foundation
- memastikan aturan sistem aktif
- memastikan semua phase siap dijalankan berurutan

---

## 📁 PROJECT STRUCTURE CHECK

Pastikan struktur berikut sudah ada dan tidak berubah:

AI/
├── Foundation/
└── Phases/

Jika ada file atau folder yang belum ada, maka wajib dibuat sebelum lanjut ke phase berikutnya.

---

## 🧠 FOUNDATION RULE (PRIORITY SYSTEM)

Semua sistem wajib mengikuti aturan di folder Foundation.

Urutan prioritas aturan:

1. 02_MASTER_RULES.md (paling tinggi)
2. 10_AI_BEHAVIOR.md
3. 01_BUSINESS_RULES.md
4. 08_CODING_STANDARD.md
5. file Foundation lainnya

⚠️ Jika ada konflik aturan → MASTER_RULES yang menang

---

## ⚙️ SYSTEM INITIALIZATION

Sebelum lanjut ke Phase 01:

- Semua file Foundation harus sudah terisi
- Tidak boleh ada file kosong di Foundation inti:
  - PROJECT_CONTEXT
  - MASTER_RULES
  - AI_BEHAVIOR
  - FOLDER_STRUCTURE

---

## 🔄 PHASE FLOW RULE

Phase harus dijalankan berurutan:

PHASE_00 → PHASE_01 → PHASE_02 → ... → PHASE_10

❌ Tidak boleh skip phase
❌ Tidak boleh lompat ke phase lain
✔️ Semua output harus sesuai phase aktif

---

## 🧠 AI BEHAVIOR (DASAR)

Di Phase ini, AI harus:

- mengikuti struktur project
- tidak membuat sistem di luar phase
- tidak menambahkan fitur tanpa arahan phase
- fokus ke setup dan readiness

---

## ✅ COMPLETION CRITERIA

Phase 00 dianggap selesai jika:

- Struktur folder sudah benar
- Foundation sudah lengkap
- Rule priority sudah jelas
- Phase flow sudah diset
- Tidak ada file kosong di core Foundation

---

## 🚀 NEXT PHASE

Jika semua checklist terpenuhi:

➡️ Lanjut ke PHASE_01_UI_UX.md