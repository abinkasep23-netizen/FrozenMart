# FrozenMart - User Flow (Phase 01)

## Customer Flow

```mermaid
flowchart TD
    A[Landing / Home] --> B[Browse / Search Products]
    B --> C[Product Detail]
    C --> D[Add to Cart]
    D --> E[Cart]
    E --> F[Checkout]
    F --> G[Payment]
    G --> H[Order Success]
    H --> I[Order Tracking]
    I --> J[Review Product]
```

## Seller Flow

```mermaid
flowchart TD
    A[Seller Dashboard] --> B[Manage Products]
    A --> C[View Incoming Orders]
    C --> D[Process Order]
    D --> E[Update Shipment]
    B --> F[Add / Edit Product]
    F --> G[Set Stock & Price]
```

## Admin Flow

```mermaid
flowchart TD
    A[Admin Dashboard] --> B[Manage Users]
    A --> C[Manage Products]
    A --> D[Manage Categories]
    A --> E[Transaction Reports]
    B --> F[Activate / Deactivate User]
    C --> G[Remove Invalid Product]
```

## Auth Flow

```mermaid
flowchart TD
    A[Landing] --> B{Logged in?}
    B -->|No| C[Login / Register]
    C --> D[Select Role]
    D --> E[Customer Home]
    D --> F[Seller Dashboard]
    D --> G[Admin Dashboard]
    B -->|Yes| H[Redirect by Role]
```

## UX Rules

- Setiap aksi user memiliki feedback visual (toast, badge update, loading state).
- Tidak ada halaman tanpa navigasi keluar.
- Alur checkout minimal steps: Cart → Alamat → Konfirmasi.
- Tombol "Add to Cart" langsung memperbarui badge keranjang.
- Produk habis tetap ditampilkan dengan status disabled.
