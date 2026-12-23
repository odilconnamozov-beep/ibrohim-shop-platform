
# IBROHIM SHOP
## Platform Architecture — Version 1.0

### 1. Project Vision
IBROHIM SHOP is a scalable multi-vendor marketplace.
The platform includes a customer Mini App, Telegram Bot,
Backend API, Admin Panel, Seller Panel and Finance Module.

### 2. Core Architecture
- Frontend: React + TypeScript
- Backend: Node.js + TypeScript + Fastify
- Database: PostgreSQL
- Database access: SQL migrations and typed queries
- Telegram integration: grammY
- API: REST with versioning (/api/v1)
- Product images: external object storage
- Background jobs: reliable job queue
- Deployment: separate development, staging and production

### 3. Applications
- Customer Mini App
- Telegram Bot
- IBROHIM ADMIN
- IBROHIM SELLER
- IBROHIM FINANCE

All applications use the same secured Backend API.

### 4. Marketplace
- Multiple independent sellers
- Seller profiles and storefronts
- Product catalog and categories
- Product variants: size, color and other options
- Stock and inventory management
- Search, filters, sorting and pagination
- Shopping cart and checkout
- Orders containing products from multiple sellers
- Seller-specific order views
- Delivery and order tracking
- Reviews, support, returns and exchanges

### 5. Demo Catalog
- Initial target: 300–500 demo products
- Demo products must be marked with is_demo
- Demo and real products must be separated
- Demo orders must never affect real finances
- Demo and real products cannot be mixed in one cart
- Demo data must be removable independently

### 6. Financial Rules
- Marketplace commission: 0%
- IBROHIM markup: 0%
- Automatic discounts: disabled
- Seller receives 100% of product sale value
- Standard Dushanbe delivery: free for buyer
- Urgent Dushanbe delivery: 15 TJS
- Delivery accounting is separate from seller payments
- Store all money as integer dirams
- Financial ledger is append-only
- Correct errors with reversal entries
- Demo orders never enter the real financial ledger

### 7. Orders and Payments
- Separate order and payment statuses
- Support partial fulfillment by different sellers
- Record order status history
- Payment methods must be configurable
- Never mark an order paid without verified payment
- Handle payment callbacks idempotently
- Support cancellations, refunds and returns

### 8. Security and Ownership
- Telegram WebApp authentication must be verified server-side
- Role-based access control
- Roles: owner, admin, seller, customer
- Initial owner Telegram ID: 5054139349
- Ownership transfer requires confirmation from both parties
- Keep a permanent ownership transfer history
- Protect sensitive actions with audit logs
- Never expose secrets in source code

### 9. Notifications
- Owner receives marketplace-wide notifications
- Sellers receive notifications only for their own orders
- Failed notifications must be retried
- Daily owner summary at 21:00
- Notification delivery status must be recorded

### 10. Administration
- Manage products, categories and sellers
- Manage orders and delivery
- Manage advertising banners
- Manage discounts manually when authorized
- Suspend sellers and products
- Manage support and returns
- View financial reports
- Audit logs and backups
- Secure ownership management

### 11. Languages and User Experience
- Russian and Tajik languages
- Mobile-first responsive design
- Simple product entry from a phone
- Accessible and clear interfaces
- Premium black and gold admin identity

### 12. Reliability and Quality
- Automated unit and integration tests
- Database migrations
- Database constraints and indexes
- Input validation
- Rate limiting
- Structured logging
- Backup and restore procedures
- Monitoring and health checks
- No destructive production migrations

### 13. Development Rules
- Keep old Telegram bot and old repository untouched
- Never connect to production database without approval
- Never deploy or create paid resources without approval
- Never request or expose bot tokens in source code
- All changes must be tested before production
- Document important architecture decisions

### 14. Unconfirmed Business Decisions
The following require owner approval:
- Online and cash payment methods
- Refund policy for delivery charges
- Final seller storefront model
- Exact delivery and fulfillment workflow

### 15. Scalability
Design modules independently.
Use pagination for large catalogs.
Use background jobs for notifications and heavy tasks.
Use database indexes for frequent queries.
Keep APIs backward-compatible where practical.
