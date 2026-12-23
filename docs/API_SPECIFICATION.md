
# IBROHIM SHOP — API SPECIFICATION

Version: 1.0
Status: Architecture specification

## 1. API Overview

IBROHIM SHOP uses one central Backend API.

Technology:
- Node.js
- TypeScript
- Fastify
- PostgreSQL
- Zod validation

Base URL:
 /api/v1

All frontend applications and the Telegram Bot communicate with the central API.

Applications:
- Telegram Mini App
- Telegram Bot
- IBROHIM ADMIN
- IBROHIM SELLER
- IBROHIM FINANCE

No application may directly access PostgreSQL.

## 2. API Design Principles

- REST API.
- JSON request and response bodies.
- HTTPS in production.
- Consistent error responses.
- Server-side validation.
- Role-based authorization.
- Pagination for large collections.
- Filtering and sorting.
- Idempotency for critical operations.
- Structured logging.
- API versioning.
- Rate limiting.

All timestamps use ISO 8601 UTC format.

All monetary amounts use integer dirams.

Currency:
TJS

## 3. Standard Response Format

Successful response:

{
  "success": true,
  "data": {},
  "meta": null
}

Error response:

{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data",
    "details": []
  }
}

Errors must not expose:
- Database credentials.
- Internal stack traces.
- Secret tokens.
- Private infrastructure information.

## 4. Authentication

### Telegram Authentication

POST /auth/telegram

Purpose:
Authenticate a Telegram Mini App user.

Requirements:
- Verify Telegram initData signature on the server.
- Validate authentication timestamp.
- Reject invalid or expired authentication data.
- Find or create the user according to registration rules.
- Issue secure access and refresh credentials.

The frontend must never be trusted to verify its own Telegram identity.

### Session Management

POST /auth/refresh
POST /auth/logout
GET /auth/me

Requirements:
- Secure session handling.
- Refresh token rotation.
- Token revocation.
- Expiration checks.
- Session audit records.

### Authorization

Every protected endpoint must verify:
- User identity.
- User status.
- Required role.
- Resource ownership.
- Action permissions.

Hiding a frontend button is not authorization.

## 5. Customer API

### Profile

GET /customers/me
PATCH /customers/me

### Addresses

GET /customers/me/addresses
POST /customers/me/addresses
GET /customers/me/addresses/:addressId
PATCH /customers/me/addresses/:addressId
DELETE /customers/me/addresses/:addressId

Customers may only manage their own addresses.

## 6. Catalog API

### Categories

GET /categories
GET /categories/:categoryId

### Brands

GET /brands
GET /brands/:brandId

### Products

GET /products
GET /products/:productId

Supported query parameters:
- page
- limit
- categoryId
- brandId
- minPrice
- maxPrice
- search
- sort
- availability

The public catalog must show active products only.

Products must belong to the common marketplace catalog.

Individual seller storefronts are not part of the approved model.

Demo products must be clearly identified.

### Product Variants

GET /products/:productId/variants

Product availability and variant stock must be checked by the server.

## 7. Cart API

GET /cart
POST /cart/items
PATCH /cart/items/:itemId
DELETE /cart/items/:itemId
DELETE /cart

Rules:
- One cart per customer and cart type.
- Demo and real products cannot be mixed.
- Quantity must be positive.
- Stock must be checked.
- Product status must be active.
- Prices must be revalidated at checkout.

The client cannot determine the final order total.

## 8. Checkout and Orders

### Checkout

POST /checkout/preview
POST /checkout

Checkout must:
1. Authenticate the customer.
2. Validate the cart.
3. Recheck prices.
4. Recheck stock.
5. Validate delivery address.
6. Calculate delivery fees.
7. Separate seller order groups internally.
8. Create the order transactionally.
9. Reserve or deduct inventory safely.
10. Create cash-on-delivery payment information.
11. Create delivery information.
12. Create notification events.

The client cannot submit arbitrary seller IDs, payment statuses or final prices.

### Customer Orders

GET /orders
GET /orders/:orderId
POST /orders/:orderId/cancel

Customers may only access their own orders.

Cancellation must follow approved transition rules.

### Seller Order Groups

GET /seller/orders
GET /seller/orders/:groupId
POST /seller/orders/:groupId/confirm
POST /seller/orders/:groupId/reject
POST /seller/orders/:groupId/ready

Sellers may only access groups assigned to their own seller account.

Partial fulfillment must be supported.

## 9. Seller API

### Seller Registration

POST /seller/applications
GET /seller/profile
PATCH /seller/profile

### Product Management

GET /seller/products
POST /seller/products
GET /seller/products/:productId
PATCH /seller/products/:productId
POST /seller/products/:productId/submit
POST /seller/products/:productId/hide

Sellers can only manage their own products.

### Inventory

GET /seller/products/:productId/inventory
POST /seller/inventory/adjustments

Inventory adjustments must create inventory movement history.

### Seller Finance

GET /seller/finance/summary
GET /seller/finance/transactions
GET /seller/finance/payouts

Sellers can only view their own financial information.

## 10. Admin API

All admin endpoints require explicit permissions.

### Dashboard

GET /admin/dashboard
GET /admin/dashboard/sales
GET /admin/dashboard/orders

### Users

GET /admin/users
GET /admin/users/:userId
PATCH /admin/users/:userId/status
PATCH /admin/users/:userId/roles

### Sellers

GET /admin/sellers
GET /admin/sellers/:sellerId
POST /admin/sellers/:sellerId/approve
POST /admin/sellers/:sellerId/reject
PATCH /admin/sellers/:sellerId/status

### Products

GET /admin/products
POST /admin/products
GET /admin/products/:productId
PATCH /admin/products/:productId
POST /admin/products/:productId/publish
POST /admin/products/:productId/hide
POST /admin/products/:productId/archive

### Categories and Brands

POST /admin/categories
PATCH /admin/categories/:categoryId
DELETE /admin/categories/:categoryId

POST /admin/brands
PATCH /admin/brands/:brandId
DELETE /admin/brands/:brandId

Deletion must respect references and historical records.

## 11. Finance API

Finance access requires a dedicated permission.

### Dashboard

GET /finance/dashboard
GET /finance/reports/daily
GET /finance/reports/monthly

### Cash Collection

GET /finance/cash-collections
POST /finance/cash-collections/:paymentId/confirm
POST /finance/cash-collections/:paymentId/reconcile

Cash collection must be recorded by an authorized operator.

Courier cash handover and reconciliation workflows require approval before implementation.

### Seller Balances

GET /finance/sellers
GET /finance/sellers/:sellerId/balance
GET /finance/sellers/:sellerId/transactions

### Seller Payouts

GET /finance/payouts
POST /finance/payouts
POST /finance/payouts/:payoutId/approve
POST /finance/payouts/:payoutId/complete

Actual payout methods and schedules require owner approval.

### Ledger

GET /finance/ledger
GET /finance/ledger/:entryId

Ledger entries must never be silently edited or deleted.

Corrections must create reversal entries.

## 12. Delivery API

### Customer

GET /deliveries/:deliveryId

Customers can only view deliveries belonging to their own orders.

### Admin

GET /admin/deliveries
POST /admin/deliveries/:deliveryId/assign
PATCH /admin/deliveries/:deliveryId/status

### Courier

GET /courier/deliveries
GET /courier/deliveries/:deliveryId
POST /courier/deliveries/:deliveryId/accept
POST /courier/deliveries/:deliveryId/status

Couriers can only access deliveries assigned to them.

Delivery management belongs to IBROHIM SHOP.

Approved delivery fees:
- Standard Dushanbe: 0 dirams.
- Urgent Dushanbe: 1500 dirams.

## 13. Returns and Refunds

### Customer

POST /returns
GET /returns
GET /returns/:returnId

### Admin and Support

GET /admin/returns
POST /admin/returns/:returnId/approve
POST /admin/returns/:returnId/reject

### Refunds

GET /admin/refunds
POST /admin/refunds/:refundId/approve
POST /admin/refunds/:refundId/complete

Refund eligibility, deadlines and delivery fee refund rules require separate approval.

## 14. Customer Support API

POST /support/tickets
GET /support/tickets
GET /support/tickets/:ticketId
POST /support/tickets/:ticketId/messages

### Support Administration

GET /admin/support/tickets
POST /admin/support/tickets/:ticketId/assign
PATCH /admin/support/tickets/:ticketId/status

Customers can access only their own tickets.

## 15. Advertising API

### Public

GET /advertisements

### Administration

GET /admin/advertisements
POST /admin/advertisements
PATCH /admin/advertisements/:advertisementId
POST /admin/advertisements/:advertisementId/publish
POST /admin/advertisements/:advertisementId/disable

Advertising billing rules require separate approval.

## 16. Notification API

GET /notifications
PATCH /notifications/:notificationId/read
POST /notifications/read-all

Notification creation should be event-driven.

Notification delivery must support:
- Telegram
- Retry handling
- Duplicate prevention
- Delivery status
- Failure logging

Owner daily summary:
21:00.

Sellers receive only notifications concerning their own products and orders.

## 17. Telegram Bot API

The bot must use the central Backend API.

Responsibilities:
- Customer entry into Mini App.
- Order notifications.
- Seller notifications.
- Owner notifications.
- Daily summaries.
- Administrative commands with authorization.

Bot tokens must remain on the server.

Telegram webhook requests must be authenticated.

## 18. Ownership Management

GET /admin/ownership
POST /admin/ownership/transfers
POST /admin/ownership/transfers/:transferId/confirm-current
POST /admin/ownership/transfers/:transferId/confirm-new

Initial owner Telegram ID:
5054139349

Ownership transfer requires confirmation from both parties.

Every transfer must create permanent audit history.

## 19. File Storage API

POST /uploads
GET /uploads/:fileId
DELETE /uploads/:fileId

Requirements:
- File type validation.
- File size limits.
- Secure storage.
- Access control.
- Image processing.
- No executable uploads.
- Product image ownership validation.

Files must not be stored as large binary objects inside ordinary product JSON records.

## 20. System Health

GET /health
GET /health/ready

Health endpoints must distinguish:
- API process availability.
- Database readiness.
- Critical dependency failures.

Sensitive infrastructure information must not be exposed publicly.

## 21. Pagination and Filtering

Collection endpoints should support:

?page=1&limit=20

Maximum page size:
100

Large datasets must use indexed database queries.

Sensitive endpoints must have stricter limits.

## 22. Idempotency

Critical operations must support idempotency keys.

Required operations:
- Checkout.
- Payment collection.
- Refund completion.
- Seller payout.
- Inventory reservation.
- Other financial transactions.

Repeated requests with the same key must not create duplicate financial operations.

Request hashes must be checked to prevent reuse of a key with different request data.

## 23. Security Requirements

- HTTPS in production.
- Server-side Telegram authentication.
- Role-based authorization.
- Resource ownership checks.
- Rate limiting.
- Request validation.
- Secure cookies or equivalent token handling.
- CSRF protection where applicable.
- Secure CORS allowlist.
- SQL injection protection.
- Audit logging.
- Secret management.
- Idempotency.
- Transactional financial operations.

## 24. API Testing

Required tests:
- Authentication tests.
- Authorization tests.
- Seller data isolation tests.
- Customer data isolation tests.
- Product validation tests.
- Cart validation tests.
- Multi-seller checkout tests.
- Demo and real data separation tests.
- Cash collection tests.
- Delivery tests.
- Financial ledger tests.
- Refund tests.
- Idempotency tests.
- Rate limiting tests.

## 25. Implementation Rules

- API is the only business logic authority.
- Frontends must not calculate authoritative financial totals.
- Clients cannot assign themselves roles.
- Clients cannot choose arbitrary seller ownership.
- Clients cannot mark payments as collected.
- Clients cannot directly modify ledger entries.
- All critical state changes must be audited.
- All database changes must use migrations.

## 26. Decisions Requiring Owner Approval

The following remain pending:
- Seller payout schedule.
- Courier compensation.
- Cash reconciliation workflow.
- Return eligibility and deadlines.
- Refund procedures.
- Delivery outside Dushanbe.
- Advertising billing.
- Seller verification policy.
- Customer loyalty programs.

No developer may invent these business rules.
