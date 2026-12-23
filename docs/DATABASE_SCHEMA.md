
# IBROHIM SHOP — DATABASE ARCHITECTURE

Version: 1.0
Status: Architecture specification

## 1. Database Technology

Primary database: PostgreSQL.

Requirements:
- UUID primary keys.
- Foreign key constraints.
- Integer monetary values in dirams.
- Timestamps stored in UTC.
- Database transactions for financial operations.
- Indexes for frequently queried fields.
- Append-only financial ledger.
- Safe database migrations.
- No destructive production migrations without approval.

All applications use the same central database through Backend API.

## 2. Users and Access Control

### users
- id UUID PRIMARY KEY
- telegram_id BIGINT UNIQUE NULL
- phone VARCHAR(30)
- full_name VARCHAR(200)
- email VARCHAR(255) NULL
- status VARCHAR(30)
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

### roles
- id UUID PRIMARY KEY
- name VARCHAR(50) UNIQUE
- description TEXT

Supported roles:
- owner
- admin
- finance
- support
- seller
- courier
- customer

### user_roles
- id UUID PRIMARY KEY
- user_id UUID REFERENCES users
- role_id UUID REFERENCES roles
- assigned_by UUID REFERENCES users
- created_at TIMESTAMPTZ

Unique constraint:
(user_id, role_id)

## 3. Seller Management

### sellers
- id UUID PRIMARY KEY
- user_id UUID UNIQUE REFERENCES users
- business_name VARCHAR(200)
- contact_phone VARCHAR(30)
- verification_status VARCHAR(30)
- account_status VARCHAR(30)
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

Seller verification and activation must be controlled by authorized administrators.

## 4. Catalog

### categories
- id UUID PRIMARY KEY
- parent_id UUID REFERENCES categories
- name VARCHAR(200)
- slug VARCHAR(220) UNIQUE
- description TEXT
- image_url TEXT
- sort_order INTEGER
- is_active BOOLEAN
- created_at TIMESTAMPTZ

### brands
- id UUID PRIMARY KEY
- name VARCHAR(200)
- slug VARCHAR(220) UNIQUE
- description TEXT
- logo_url TEXT
- is_active BOOLEAN
- created_at TIMESTAMPTZ

### products
- id UUID PRIMARY KEY
- seller_id UUID NULL REFERENCES sellers
- category_id UUID REFERENCES categories
- brand_id UUID NULL REFERENCES brands
- name VARCHAR(200)
- slug VARCHAR(240)
- description TEXT
- price_dirams BIGINT
- status VARCHAR(30)
- is_demo BOOLEAN DEFAULT FALSE
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ
- published_at TIMESTAMPTZ NULL

Rules:
- Real seller products must have a valid seller.
- Platform-owned demo products may have seller_id NULL.
- Prices cannot be negative.
- Only authorized users can publish products.
- Product snapshots must be saved in order items.
- Demo and real products must remain separated.

### product_images
- id UUID PRIMARY KEY
- product_id UUID REFERENCES products
- storage_key TEXT
- image_url TEXT
- sort_order INTEGER
- created_at TIMESTAMPTZ

### product_variants
- id UUID PRIMARY KEY
- product_id UUID REFERENCES products
- sku VARCHAR(120) UNIQUE
- attributes JSONB
- price_dirams BIGINT NULL
- stock_quantity INTEGER
- is_active BOOLEAN
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

Variants support size, color and other product attributes.

### inventory_movements
- id UUID PRIMARY KEY
- product_id UUID REFERENCES products
- variant_id UUID NULL REFERENCES product_variants
- quantity_change INTEGER
- movement_type VARCHAR(40)
- reference_type VARCHAR(40)
- reference_id UUID NULL
- created_by UUID REFERENCES users
- created_at TIMESTAMPTZ

Inventory history must not be silently deleted.

## 5. Customer Addresses

### customer_addresses
- id UUID PRIMARY KEY
- customer_id UUID REFERENCES users
- title VARCHAR(100)
- recipient_name VARCHAR(200)
- phone VARCHAR(30)
- city VARCHAR(120)
- address_line TEXT
- location_latitude NUMERIC(10,7) NULL
- location_longitude NUMERIC(10,7) NULL
- delivery_instructions TEXT
- is_default BOOLEAN
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

Coordinates are optional and must only be collected when necessary.

Orders must preserve an address snapshot so later address edits do not change historical orders.

## 6. Shopping Cart

### carts
- id UUID PRIMARY KEY
- customer_id UUID REFERENCES users
- is_demo BOOLEAN
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

### cart_items
- id UUID PRIMARY KEY
- cart_id UUID REFERENCES carts
- product_id UUID REFERENCES products
- variant_id UUID NULL REFERENCES product_variants
- quantity INTEGER
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

Rules:
- A cart cannot mix demo and real products.
- Product availability must be checked at checkout.
- Prices must be revalidated before order creation.

## 7. Orders

### orders
- id UUID PRIMARY KEY
- order_number VARCHAR(50) UNIQUE
- customer_id UUID REFERENCES users
- status VARCHAR(40)
- payment_status VARCHAR(40)
- subtotal_dirams BIGINT
- delivery_dirams BIGINT
- total_dirams BIGINT
- currency VARCHAR(3) DEFAULT 'TJS'
- is_demo BOOLEAN
- delivery_address_snapshot JSONB
- customer_phone_snapshot VARCHAR(30)
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ
- completed_at TIMESTAMPTZ NULL

Payment status and delivery status must remain separate.

### order_items
- id UUID PRIMARY KEY
- order_id UUID REFERENCES orders
- product_id UUID REFERENCES products
- variant_id UUID NULL REFERENCES product_variants
- seller_id UUID NULL REFERENCES sellers
- product_name_snapshot VARCHAR(200)
- sku_snapshot VARCHAR(120)
- unit_price_dirams BIGINT
- quantity INTEGER
- line_total_dirams BIGINT
- is_demo BOOLEAN
- created_at TIMESTAMPTZ

Order items preserve the original product and price information.

### seller_order_groups
- id UUID PRIMARY KEY
- order_id UUID REFERENCES orders
- seller_id UUID REFERENCES sellers
- status VARCHAR(40)
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

Unique constraint:
(order_id, seller_id)

A customer order may contain multiple seller order groups.

## 8. Cash Payments

### payments
- id UUID PRIMARY KEY
- order_id UUID REFERENCES orders
- payment_method VARCHAR(30)
- status VARCHAR(30)
- amount_dirams BIGINT
- collected_by UUID REFERENCES users NULL
- collected_at TIMESTAMPTZ NULL
- external_reference VARCHAR(150) NULL
- idempotency_key VARCHAR(150) UNIQUE
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

Approved payment method:
cash_on_delivery

Online payments are disabled.

Payment collection must only be confirmed by an authorized operator.

## 9. Delivery and Couriers

### couriers
- id UUID PRIMARY KEY
- user_id UUID UNIQUE REFERENCES users
- status VARCHAR(30)
- created_at TIMESTAMPTZ

### deliveries
- id UUID PRIMARY KEY
- order_id UUID REFERENCES orders
- courier_id UUID NULL REFERENCES couriers
- delivery_type VARCHAR(30)
- status VARCHAR(40)
- delivery_fee_dirams BIGINT
- recipient_phone VARCHAR(30)
- address_snapshot JSONB
- assigned_at TIMESTAMPTZ NULL
- delivered_at TIMESTAMPTZ NULL
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

Delivery types:
- standard
- urgent

Approved fees:
- Standard Dushanbe: 0 dirams.
- Urgent Dushanbe: 1500 dirams.

### delivery_status_history
- id UUID PRIMARY KEY
- delivery_id UUID REFERENCES deliveries
- old_status VARCHAR(40)
- new_status VARCHAR(40)
- changed_by UUID REFERENCES users
- note TEXT
- created_at TIMESTAMPTZ

## 10. Financial Accounting

### financial_ledger
- id UUID PRIMARY KEY
- transaction_type VARCHAR(50)
- account_type VARCHAR(50)
- account_reference UUID NULL
- order_id UUID NULL REFERENCES orders
- payment_id UUID NULL REFERENCES payments
- amount_dirams BIGINT
- direction VARCHAR(10)
- description TEXT
- reference_type VARCHAR(50) NULL
- reference_id UUID NULL
- reversal_of UUID NULL REFERENCES financial_ledger
- created_by UUID NULL REFERENCES users
- created_at TIMESTAMPTZ

Rules:
- Append-only.
- No silent updates or deletes.
- Corrections use reversal entries.
- Financial operations use database transactions.
- Demo transactions must never enter real financial accounts.

### seller_balances
- id UUID PRIMARY KEY
- seller_id UUID UNIQUE REFERENCES sellers
- balance_dirams BIGINT
- updated_at TIMESTAMPTZ

Balances are derived from verified ledger operations and must be reconciled.

### seller_payouts
- id UUID PRIMARY KEY
- seller_id UUID REFERENCES sellers
- amount_dirams BIGINT
- status VARCHAR(30)
- idempotency_key VARCHAR(150) UNIQUE
- requested_at TIMESTAMPTZ
- approved_by UUID NULL REFERENCES users
- paid_at TIMESTAMPTZ NULL
- created_at TIMESTAMPTZ

Actual payout methods and schedules require owner approval.

## 11. Returns and Refunds

### return_requests
- id UUID PRIMARY KEY
- order_id UUID REFERENCES orders
- order_item_id UUID REFERENCES order_items
- customer_id UUID REFERENCES users
- reason TEXT
- status VARCHAR(40)
- decision_by UUID NULL REFERENCES users
- decision_note TEXT
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

### refunds
- id UUID PRIMARY KEY
- order_id UUID REFERENCES orders
- return_request_id UUID NULL REFERENCES return_requests
- amount_dirams BIGINT
- status VARCHAR(30)
- idempotency_key VARCHAR(150) UNIQUE
- approved_by UUID NULL REFERENCES users
- created_at TIMESTAMPTZ
- completed_at TIMESTAMPTZ NULL

Refund eligibility and delivery fee refund rules require separate approval.

## 12. Customer Support

### support_tickets
- id UUID PRIMARY KEY
- customer_id UUID REFERENCES users
- order_id UUID NULL REFERENCES orders
- assigned_to UUID NULL REFERENCES users
- subject VARCHAR(200)
- status VARCHAR(30)
- priority VARCHAR(20)
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

### support_messages
- id UUID PRIMARY KEY
- ticket_id UUID REFERENCES support_tickets
- sender_id UUID REFERENCES users
- message TEXT
- created_at TIMESTAMPTZ

## 13. Advertising

### advertisements
- id UUID PRIMARY KEY
- title VARCHAR(200)
- description TEXT
- image_url TEXT
- target_url TEXT NULL
- placement VARCHAR(50)
- status VARCHAR(30)
- starts_at TIMESTAMPTZ NULL
- ends_at TIMESTAMPTZ NULL
- created_by UUID REFERENCES users
- created_at TIMESTAMPTZ
- updated_at TIMESTAMPTZ

Advertising billing rules require separate approval.

## 14. Notifications

### notifications
- id UUID PRIMARY KEY
- recipient_user_id UUID REFERENCES users
- event_type VARCHAR(80)
- title VARCHAR(200)
- message TEXT
- payload JSONB
- status VARCHAR(30)
- idempotency_key VARCHAR(150) UNIQUE
- created_at TIMESTAMPTZ
- sent_at TIMESTAMPTZ NULL

### notification_attempts
- id UUID PRIMARY KEY
- notification_id UUID REFERENCES notifications
- attempt_number INTEGER
- status VARCHAR(30)
- error_message TEXT
- attempted_at TIMESTAMPTZ

## 15. Audit and Ownership

### audit_logs
- id UUID PRIMARY KEY
- actor_user_id UUID NULL REFERENCES users
- action VARCHAR(100)
- entity_type VARCHAR(100)
- entity_id UUID NULL
- before_data JSONB NULL
- after_data JSONB NULL
- ip_address INET NULL
- created_at TIMESTAMPTZ

### ownership_transfers
- id UUID PRIMARY KEY
- current_owner_user_id UUID REFERENCES users
- new_owner_user_id UUID REFERENCES users
- current_owner_confirmed_at TIMESTAMPTZ NULL
- new_owner_confirmed_at TIMESTAMPTZ NULL
- status VARCHAR(30)
- created_at TIMESTAMPTZ
- completed_at TIMESTAMPTZ NULL

Ownership changes require confirmation from both parties.

### idempotency_records
- id UUID PRIMARY KEY
- idempotency_key VARCHAR(150) UNIQUE
- operation_type VARCHAR(80)
- request_hash VARCHAR(128)
- response_data JSONB NULL
- status VARCHAR(30)
- created_at TIMESTAMPTZ
- expires_at TIMESTAMPTZ NULL

## 16. Backups and System Operations

### backup_records
- id UUID PRIMARY KEY
- storage_key TEXT
- backup_type VARCHAR(30)
- status VARCHAR(30)
- size_bytes BIGINT NULL
- created_at TIMESTAMPTZ
- verified_at TIMESTAMPTZ NULL

Backup records must not replace actual backup storage or recovery testing.

## 17. Important Indexes and Constraints

Required indexes:
- users(telegram_id)
- users(phone)
- user_roles(user_id, role_id)
- sellers(user_id)
- products(seller_id, status)
- products(category_id, status)
- products(brand_id)
- products(is_demo, status)
- product_variants(product_id)
- product_variants(sku)
- inventory_movements(product_id, created_at)
- orders(customer_id, created_at)
- orders(status, created_at)
- orders(payment_status, created_at)
- order_items(order_id)
- order_items(seller_id)
- seller_order_groups(seller_id, status)
- payments(order_id)
- deliveries(courier_id, status)
- financial_ledger(order_id, created_at)
- financial_ledger(account_reference, created_at)
- seller_payouts(seller_id, status)
- notifications(recipient_user_id, status)
- audit_logs(actor_user_id, created_at)

Additional requirements:
- Non-negative monetary values.
- Positive order quantities.
- Unique order numbers.
- Unique idempotency keys.
- Foreign key constraints.
- Valid status values.
- No mixed demo and real cart items.
- Consistent order and order item demo flags.
- Consistent seller ownership.

## 18. Data Isolation and Permissions

Customers:
- Own profile.
- Own addresses.
- Own carts.
- Own orders.
- Own support tickets.

Sellers:
- Own products.
- Own inventory.
- Own order groups.
- Own seller balances.
- Own payout records.

Couriers:
- Assigned deliveries only.
- Necessary recipient and address details only.

Finance:
- Authorized financial records and operations.

Administrators:
- Platform-wide access according to role permissions.

Owner:
- Full platform ownership and protected ownership transfer rights.

All permissions must be enforced by Backend API, not only by frontend interfaces.

## 19. Migration Strategy

- Use versioned SQL migrations.
- Never manually change production schema.
- Never drop important tables without explicit approval.
- Back up before risky migrations.
- Test migrations on a separate environment.
- Verify rollback or recovery procedures.
- Keep migration history.

## 20. Decisions Still Requiring Approval

This document does not invent:
- Seller payout schedule.
- Courier compensation.
- Cash collection reconciliation workflow.
- Return deadlines.
- Refund eligibility.
- Exchange procedures.
- Delivery fee refund policy.
- Delivery outside Dushanbe.
- Advertising billing.
- Seller verification requirements.

These rules must be approved before their implementation.
