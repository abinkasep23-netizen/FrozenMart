# FrozenMart - Coding Standard

## 1. Principle

Semua code harus:
- Clean
- Readable
- Maintainable
- Scalable
- Reusable

---

## 2. Language Rules

- Wajib menggunakan TypeScript
- Dilarang menggunakan JavaScript plain di production code

---

## 3. Naming Convention

### Variables
- camelCase
- Contoh: userName, productPrice

### Components
- PascalCase
- Contoh: ProductCard, CartItem

### Files
- kebab-case untuk pages
- camelCase untuk utilities

---

## 4. Folder Rules

- Feature-based structure
- Tidak boleh campur logic UI & business logic
- Services wajib dipakai untuk API call

---

## 5. Component Rules

- 1 component = 1 responsibility
- Jangan bikin component terlalu besar
- Reusable component wajib dipisahkan ke /components/ui

---

## 6. Function Rules

- Function harus kecil dan fokus
- Tidak boleh lebih dari 1 tanggung jawab
- Gunakan async/await untuk API call

---

## 7. State Management Rules

- Gunakan store hanya untuk global state
- Local state pakai useState
- Jangan overuse global state

---

## 8. API Call Rules

- Semua API call harus lewat services layer
- Tidak boleh fetch langsung di component

Contoh:
✔ product.service.ts
❌ fetch langsung di UI

---

## 9. Error Handling Rules

- Semua API harus pakai try/catch
- Tidak boleh silent error
- Error harus user-friendly

---

## 10. UI Rules

- Gunakan Tailwind CSS
- Jangan inline style
- Gunakan component reusable

---

## 11. Performance Rules

- Gunakan lazy loading
- Gunakan pagination
- Hindari re-render berlebihan

---

## 12. Security Rules

- Jangan expose API key di frontend
- Validasi semua input
- Gunakan HTTP-only cookie untuk auth

---

## 13. Git Rules

- Commit kecil dan jelas
- Format commit:
  feat:
  fix:
  refactor:
  chore:

---

## 14. Anti Pattern (DILARANG)

- Spaghetti code
- Duplicate logic
- Hardcoded data
- Logic di UI terlalu banyak
- File terlalu besar (>300 baris)

---

## 15. Golden Rule

Kalau ragu:

> “Make it simple, make it scalable”