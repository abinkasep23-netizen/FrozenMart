# FrozenMart - Entity Relationship Diagram

```mermaid
erDiagram
    USERS {
        uuid id PK
        string name
        string email UK
        string password_hash
        enum role
        string phone
        datetime created_at
        datetime updated_at
    }

    SELLERS {
        uuid id PK
        uuid user_id FK
        string store_name
        string store_description
        float rating
        enum status
        datetime created_at
        datetime updated_at
    }

    CATEGORIES {
        uuid id PK
        string name
        string slug UK
        datetime created_at
        datetime updated_at
    }

    PRODUCTS {
        uuid id PK
        uuid seller_id FK
        uuid category_id FK
        string name
        string description
        int price
        int stock
        int weight_gram
        string image_url
        enum status
        datetime created_at
        datetime updated_at
    }

    CARTS {
        uuid id PK
        uuid user_id FK
        uuid product_id FK
        int quantity
        datetime created_at
        datetime updated_at
    }

    ADDRESSES {
        uuid id PK
        uuid user_id FK
        string label
        string recipient_name
        string phone
        string address_line
        string city
        string postal_code
        boolean is_default
        datetime created_at
        datetime updated_at
    }

    ORDERS {
        uuid id PK
        uuid user_id FK
        uuid address_id FK
        int total_price
        int shipping_cost
        enum status
        datetime created_at
        datetime updated_at
    }

    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        uuid seller_id FK
        int quantity
        int price_snapshot
        datetime created_at
        datetime updated_at
    }

    REVIEWS {
        uuid id PK
        uuid user_id FK
        uuid product_id FK
        uuid order_id FK
        int rating
        string comment
        datetime created_at
        datetime updated_at
    }

    WISHLISTS {
        uuid id PK
        uuid user_id FK
        uuid product_id FK
        datetime created_at
        datetime updated_at
    }

    USERS ||--|| SELLERS : "is a"
    USERS ||--o{ CARTS : has
    USERS ||--o{ ADDRESSES : has
    USERS ||--o{ ORDERS : places
    USERS ||--o{ REVIEWS : writes
    USERS ||--o{ WISHLISTS : saves

    SELLERS ||--o{ PRODUCTS : sells
    SELLERS ||--o{ ORDER_ITEMS : fulfills

    CATEGORIES ||--o{ PRODUCTS : contains

    PRODUCTS ||--o{ CARTS : "in"
    PRODUCTS ||--o{ ORDER_ITEMS : "in"
    PRODUCTS ||--o{ REVIEWS : has
    PRODUCTS ||--o{ WISHLISTS : "in"

    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--|| ADDRESSES : "shipped to"
```
