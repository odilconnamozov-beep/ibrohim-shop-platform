
# IBROHIM SHOP — DATABASE SCHEMA

## 1. Database
PostgreSQL.
All monetary values are stored as integer dirams.
All timestamps use UTC.
All primary keys use UUID.

## 2. Users
- id
- telegram_id (unique, nullable)
- phone
- full_name
- status
- created_at
- updated_at

## 3. Roles
- id
- user_id
- role (owner, admin, seller, customer)
- created_at

## 4. Sellers
- id
- user_id
- store_name
- description
- logo_url
- status
- created_at

## 5. Categories
- id
- parent_id
- name_ru
- name_tj
- slug
- sort_order
- is_active

## 6. Brands
- id
- name
- slug
- is_active

## 7. Products
- id
- seller_id (nullable for platform products)
- category_id
- brand_id
- name
- description
- price_dirams
- is_demo
- status
- created_at
- updated_at

## 8. Product Images
- id
- product_id
- image_url
- sort_order

## 9. Product Variants
- id
- product_id
- sku
- attributes (JSONB)
- price_dirams (nullable)
- stock_quantity
- is_active

## 10. Carts
- id
- user_id
- status
- created_at
- updated_at

## 11. Cart Items
- id
- cart_id
- product_id
- variant_id
- quantity

## 12. Orders
- id
- order_number
- customer_id
- status
- payment_status
- subtotal_dirams
- delivery_fee_dirams
- total_dirams
- is_demo
- delivery_address
- customer_phone
- created_at
- updated_at

## 13. Order Items
- id
- order_id
- seller_id
- product_id
- variant_id
- product_name_snapshot
- seller_name_snapshot
- unit_price_dirams
- quantity
- line_total_dirams

## 14. Seller Order Groups
- id
- order_id
- seller_id
- status
- created_at

## 15. Payments
- id
- order_id
- method
- amount_dirams
- status
- external_reference
- created_at

## 16. Deliveries
- id
- order_id
- delivery_type
- fee_dirams
- status
- tracking_reference
- created_at

## 17. Financial Ledger
- id
- order_id
- seller_id (nullable)
- entry_type
- amount_dirams
- reference_id
- is_demo
- created_at

Ledger entries are immutable.
Corrections require reversal entries.

## 18. Seller Payouts
- id
- seller_id
- amount_dirams
- status
- paid_at
- created_at

## 19. Reviews
- id
- order_item_id
- customer_id
- rating
- comment
- status
- created_at

## 20. Advertising
- id
- title
- image_url
- placement
- target_url
- starts_at
- ends_at
- is_active

## 21. Notifications
- id
- user_id
- event_type
- payload (JSONB)
- status
- attempts
- sent_at
- created_at

## 22. Audit Logs
- id
- actor_user_id
- action
- entity_type
- entity_id
- metadata (JSONB)
- created_at

## 23. Ownership Transfers
- id
- previous_owner_id
- new_owner_id
- previous_owner_confirmed_at
- new_owner_confirmed_at
- status
- created_at

## 24. Important Constraints
- Demo and real products cannot be mixed in one cart.
- Demo orders never enter real financial records.
- Seller access is restricted to their own products and orders.
- Product price is snapshotted at checkout.
- Financial ledger is append-only.
- Order and payment statuses are separate.
- All financial operations must be transactional.
- Unique constraints and indexes must protect critical records.
