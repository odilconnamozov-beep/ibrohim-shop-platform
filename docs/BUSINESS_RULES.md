
# IBROHIM SHOP — BUSINESS RULES

Version: 1.0
Status: Approved business requirements

## 1. Platform Overview

IBROHIM SHOP is a multi-vendor marketplace.

The platform connects:
- Customers
- Independent sellers
- Platform administrators
- Finance operators
- Platform delivery personnel

All applications use one central Backend API and one PostgreSQL database.

## 2. Marketplace Model

- All products appear in one common marketplace catalog.
- Individual seller storefronts are not used.
- Every real product belongs to its registered seller.
- Customers can purchase products from multiple sellers in one order.
- The system internally separates order items by seller.
- Sellers can only access their own products and order items.
- Platform administrators have global management access.

## 3. Payment Rules

Approved payment method:
- Cash on delivery only.

Rules:
- Online payments are disabled.
- Customers do not pay online during checkout.
- Orders must track payment status separately from delivery status.
- Cash collection must be recorded by an authorized platform operator.
- Every payment record must include amount, currency, responsible user and timestamp.
- Duplicate payment confirmation must be prevented.
- Payment corrections must preserve the original financial history.

Initial payment statuses:
- pending
- collected
- failed
- refunded
- partially_refunded

## 4. Financial Rules

Currency: TJS.

Money storage:
- All amounts are stored as integer dirams.
- Floating-point monetary calculations are prohibited.

Approved rules:
- Seller commission: 0%.
- IBROHIM markup: 0%.
- Automatic discounts: disabled.
- Seller receives 100% of the product sale amount.
- Delivery charges are accounted for separately from seller product payouts.

The financial system must support:
- Seller balances
- Seller payout records
- Outstanding seller liabilities
- Cash collection records
- Delivery revenue and expenses
- Refunds and reversals
- Financial reports
- Immutable financial ledger

Every financial operation must be traceable.

The ledger must be append-only.
Corrections must use reversal entries rather than deleting historical entries.

## 5. Delivery Rules

Delivery is organized by IBROHIM SHOP.

Approved delivery pricing:
- Standard delivery in Dushanbe: 0 TJS.
- Urgent delivery in Dushanbe: 15 TJS.

Rules:
- Sellers do not independently control platform delivery.
- The platform manages courier assignment.
- Customers must provide delivery address and contact phone.
- Orders must support delivery tracking and status history.
- Delivery status and payment status must remain separate.
- Delivery charges must not reduce seller product payouts.

Courier payment and compensation rules require separate approval.

## 6. Order Management

A customer can create one order containing products from multiple sellers.

The system must:
- Validate current prices at checkout.
- Validate product availability and stock.
- Save product and price snapshots.
- Create one customer-facing order.
- Create seller-specific order groups internally.
- Notify relevant sellers.
- Track partial fulfillment.
- Track delivery separately from order processing.
- Prevent duplicate order creation.

Order statuses:
- pending
- confirmed
- processing
- ready_for_delivery
- out_for_delivery
- delivered
- completed
- cancelled
- partially_cancelled

Exact transition permissions must be enforced by the Backend API.

## 7. Seller Rules

Sellers must be able to:
- Register and submit verification information.
- Add products through a mobile-friendly form.
- Upload product photographs.
- Manage product descriptions and prices.
- Manage variants, sizes and colors.
- Manage inventory.
- View their own orders.
- Prepare products for platform delivery.
- View their own financial balances.
- Request or receive payouts according to approved procedures.

Sellers must never access:
- Other sellers' private information.
- Other sellers' orders.
- Other sellers' financial records.
- Platform owner credentials.
- Platform security settings.

## 8. Product Rules

Each product must support:
- Name
- Description
- Category
- Brand
- Seller
- Price
- Images
- SKU
- Variants
- Stock
- Publication status
- Demo identification

Product statuses:
- draft
- active
- hidden
- archived

Product variants may contain:
- Size
- Color
- SKU
- Individual stock quantity
- Optional variant price

Product prices must be validated by the server.

## 9. Demonstration Catalog

Initial demonstration catalog target:
300–500 products.

Categories:
- Men's clothing and footwear
- Women's clothing and footwear
- Children's products
- Electronics
- Perfumes and cosmetics
- Home and kitchen

Demo products must:
- Be explicitly marked with is_demo.
- Be visually distinguishable from real products.
- Never create real seller liabilities.
- Never affect real financial reports.
- Never mix with real products in one cart.
- Be removable without affecting real products.

Demo orders must be isolated from real financial records.

## 10. Telegram Integration

The platform includes:
- Telegram Bot
- Telegram Mini App

Telegram WebApp authentication must be verified server-side.

Initial owner Telegram ID:
5054139349

Owner transfer requirements:
- Current owner approval.
- New owner confirmation.
- Permanent transfer history.
- Timestamped audit records.
- No silent owner replacement.

Bot tokens and credentials must never be stored in source code.

## 11. Notifications

Owner notifications:
- New orders
- New seller registrations
- New products
- Payment collection events
- Refunds
- Important system errors
- Security events

Seller notifications:
- Only events involving their own products and orders.

Daily owner summary:
21:00.

Notifications must support retries and duplicate prevention.

## 12. Administration

IBROHIM ADMIN must support:
- User management
- Seller management
- Product moderation
- Category management
- Brand management
- Order management
- Delivery management
- Courier management
- Financial oversight
- Refund management
- Advertising management
- Support management
- Notification settings
- Audit logs
- Platform configuration

Critical administrative actions must be recorded.

## 13. Finance Application

IBROHIM FINANCE must support:
- Total sales
- Cash collected
- Pending cash collection
- Seller balances
- Seller liabilities
- Seller payouts
- Delivery accounting
- Refund accounting
- Financial ledger
- Daily and monthly reports

Finance operators must have permissions separate from ordinary sellers.

## 14. Returns and Customer Support

The platform must provide:
- Return requests
- Exchange requests
- Customer complaints
- Support tickets
- Support messages
- Administrative decisions
- Status history

Detailed return eligibility, deadlines and refund procedures require separate business approval.

## 15. Security and Audit

Mandatory requirements:
- Role-based access control.
- Server-side authorization.
- Telegram authentication verification.
- Input validation.
- Rate limiting.
- Secure file uploads.
- Secret management.
- Audit logs.
- Database transactions.
- Idempotency protection.
- Backup and recovery procedures.

Financial history must never be silently deleted or rewritten.

## 16. Business Decisions Requiring Future Approval

The following must not be invented by developers:

- Courier compensation.
- Cash collection reconciliation procedures.
- Seller payout schedule.
- Seller verification requirements.
- Return eligibility and deadlines.
- Refund of delivery charges.
- Exact cancellation rules.
- Exchange procedures.
- Delivery outside Dushanbe.
- Advertising prices and billing.
- Customer loyalty programs.

## 17. Development Restrictions

- Do not modify the old Telegram bot.
- Do not modify the old repository.
- Do not deploy to production without owner approval.
- Do not create paid infrastructure without owner approval.
- Do not connect production financial data without owner approval.
- Do not expose credentials or secrets.
- All modules must use the central Backend API.
- All financial operations must preserve an audit trail.

## 18. Change Management

These rules are the approved business baseline for IBROHIM SHOP.

Any change to approved business rules requires explicit owner approval.

Technical implementation must follow these rules.
