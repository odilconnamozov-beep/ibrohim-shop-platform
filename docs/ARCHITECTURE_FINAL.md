
# IBROHIM SHOP — FINAL TECHNICAL ARCHITECTURE

Version: 1.0
Status: Proposed final architecture

## 1. Platform Overview

IBROHIM SHOP is a multi-vendor marketplace with one unified product catalog.

The platform consists of:

- Telegram Mini App.
- Telegram Bot.
- Backend API.
- Admin Panel.
- Seller Panel.
- Finance Module.
- PostgreSQL Database.
- Background Job System.
- File Storage.
- Notification System.

All applications use one centralized Backend API.

The Backend API is the only authoritative entry point for business operations.

## 2. Technology Stack

### Frontend
- React.
- TypeScript.
- Vite.
- Responsive mobile-first interface.

### Backend
- Node.js 22 or newer.
- TypeScript.
- Fastify.
- Zod validation.
- REST API.

### Database
- PostgreSQL.
- SQL migrations.
- Transactions.
- Indexed relational data.

### Telegram
- grammY.
- Telegram Bot API.
- Telegram Mini App SDK.
- Server-side Telegram authentication verification.

### Workspace
- pnpm.
- Monorepo.
- Shared TypeScript packages.

### Testing
- Node.js test runner.
- Unit tests.
- Integration tests.
- End-to-end tests.
- Security tests.

## 3. Repository Structure

Target repository structure:

```text
brohim-shop-platform/
│
├── apps/
│   ├── api/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   ├── db/
│   │   │   ├── middleware/
│   │   │   ├── plugins/
│   │   │   ├── routes/
│   │   │   ├── schemas/
│   │   │   ├── services/
│   │   │   ├── repositories/
│   │   │   ├── policies/
│   │   │   ├── jobs/
│   │   │   ├── events/
│   │   │   └── server.ts
│   │   └── tests/
│   │
│   ├── mini-app/
│   │   └── src/
│   │       ├── app/
│   │       ├── components/
│   │       ├── features/
│   │       ├── pages/
│   │       ├── hooks/
│   │       ├── services/
│   │       ├── stores/
│   │       ├── styles/
│   │       └── types/
│   │
│   ├── bot/
│   │   └── src/
│   │       ├── commands/
│   │       ├── handlers/
│   │       ├── keyboards/
│   │       ├── middleware/
│   │       ├── notifications/
│   │       └── bot.ts
│   │
│   ├── admin/
│   │   └── src/
│   │       ├── app/
│   │       ├── components/
│   │       ├── features/
│   │       ├── pages/
│   │       └── services/
│   │
│   ├── seller/
│   │   └── src/
│   │       ├── app/
│   │       ├── components/
│   │       ├── features/
│   │       ├── pages/
│   │       └── services/
│   │
│   └── finance/
│       └── src/
│           ├── app/
│           ├── components/
│           ├── features/
│           ├── pages/
│           └── services/
│
├── packages/
│   ├── shared/
│   ├── database/
│   ├── validation/
│   ├── auth/
│   ├── notifications/
│   ├── storage/
│   ├── config/
│   └── ui/
│
├── infrastructure/
│   ├── docker/
│   ├── deployment/
│   └── monitoring/
│
├── docs/
│   ├── BUSINESS_RULES.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_SPECIFICATION.md
│   ├── SECURITY.md
│   ├── ARCHITECTURE_FINAL.md
│   ├── TEST_PLAN.md
│   ├── OPEN_DECISIONS.md
│   └── IMPLEMENTATION_PLAN.md
│
├── tests/
│   ├── integration/
│   ├── e2e/
│   └── security/
│
├── .env.example
├── .gitignore
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.json
└── README.md
```

This is the target structure. Existing files must be inspected before adding or moving anything. Do not create duplicate files.

## 4. Application Responsibilities

### 4.1 Telegram Mini App

Customer-facing marketplace.

Responsibilities:
- Home page.
- Unified product catalog.
- Categories.
- Brands.
- Product search.
- Product filters.
- Product details.
- Product variants.
- Shopping cart.
- Checkout.
- Customer addresses.
- Order history.
- Delivery status.
- Reviews.
- Support.
- Profile.

The Mini App must not contain authoritative business or financial logic.

### 4.2 Telegram Bot

Responsibilities:
- Start and welcome commands.
- Open Mini App.
- Customer notifications.
- Seller notifications.
- Owner notifications.
- Delivery notifications.
- Support notifications.
- Daily owner report at 21:00.
- Authorized administrative commands.

Bot notifications must respect role and resource permissions.

### 4.3 Backend API

Central business system.

Responsibilities:
- Authentication.
- Authorization.
- Customer management.
- Seller management.
- Product management.
- Category management.
- Brand management.
- Inventory.
- Shopping carts.
- Checkout.
- Orders.
- Seller order groups.
- Delivery.
- Cash collection records.
- Finance.
- Ledger.
- Returns and support.
- Reviews.
- Advertising.
- Notifications.
- Ownership management.
- Audit logs.

All sensitive operations must be validated and authorized by the API.

### 4.4 Admin Panel

Responsibilities:
- Platform dashboard.
- Customer management.
- Seller management.
- Seller approval.
- Product moderation.
- Catalog management.
- Order management.
- Delivery monitoring.
- Support management.
- Advertising management.
- Demo catalog management.
- User permissions.
- Audit history.
- Platform settings.

### 4.5 Seller Panel

Responsibilities:
- Seller dashboard.
- Add product.
- Upload product photos.
- Edit own products.
- Manage own stock.
- View own order groups.
- View own sales.
- View own financial statements.
- Manage own profile.
- Contact support.

Seller product creation must use a simple mobile-friendly form.

Sellers must never access another seller's records.

### 4.6 Finance Module

Responsibilities:
- Financial dashboard.
- Cash collection records.
- Cash reconciliation.
- Seller balances.
- Seller payout records.
- Financial ledger.
- Financial reports.
- Discrepancy reports.
- Audit history.

Finance operations require explicit permissions.

Unapproved cash handover and payout workflows must remain configurable and must not be invented.

## 5. Shared Packages

### packages/shared

Contains:
- Shared types.
- Money utilities.
- Constants.
- Common interfaces.
- Shared business-independent helpers.

### packages/database

Contains:
- PostgreSQL connection management.
- Database types.
- SQL repositories.
- Migration runner.
- Transaction helpers.

Database access must remain server-side.

### packages/validation

Contains:
- Shared Zod schemas.
- Request validation.
- Input validation.
- Common validation rules.

### packages/auth

Contains:
- Telegram authentication verification.
- Session handling.
- Token utilities.
- Role and permission definitions.
- Authorization policies.

### packages/notifications

Contains:
- Notification templates.
- Notification types.
- Delivery preferences.
- Telegram notification formatting.

### packages/storage

Contains:
- File storage interfaces.
- Image validation.
- Upload policies.
- Signed upload handling.
- File metadata.

### packages/config

Contains:
- Shared environment configuration.
- Application settings.
- Runtime configuration validation.

Secrets must never be placed in frontend configuration.

### packages/ui

Contains:
- Reusable interface components.
- Design tokens.
- Shared UI primitives.

## 6. Backend Architecture

Use a modular monolith initially.

Do not split into microservices prematurely.

Each business domain must have clear boundaries.

Recommended domain modules:

- identity
- customers
- sellers
- catalog
- inventory
- cart
- checkout
- orders
- delivery
- finance
- support
- reviews
- advertising
- notifications
- ownership
- audit

Each module should separate:

1. Routes.
2. Validation.
3. Services.
4. Repositories.
5. Domain types.
6. Authorization policies.
7. Tests.

Routes must remain thin.

Business rules belong in services.

SQL access belongs in repositories.

## 7. Data Flow

Standard request flow:

Customer or staff application
→ Backend API
→ Authentication
→ Authorization
→ Request validation
→ Business service
→ Database transaction
→ Response.

For critical operations, the API must validate all prices, quantities, permissions and current resource states on the server.

Frontend calculations are informational only.

## 8. Order Processing

Checkout must:

1. Authenticate the customer.
2. Load the cart from the server.
3. Validate every product.
4. Validate product variants.
5. Validate stock.
6. Validate seller status.
7. Recalculate all prices.
8. Calculate delivery.
9. Create the main order.
10. Create seller order groups.
11. Reserve or deduct inventory safely.
12. Record cash-on-delivery payment method.
13. Commit the transaction.
14. Create notification events.

All operations must be atomic where required.

Concurrent purchases must not oversell inventory.

## 9. Multi-Seller Order Model

One customer checkout may contain products from multiple sellers.

The system creates:
- One customer order.
- Multiple seller order groups.
- Individual order lines.

Each seller sees only their own group and products.

The customer sees one unified order.

Delivery is managed by IBROHIM SHOP.

## 10. Financial Architecture

All money is stored in integer dirams.

Currency: TJS.

Approved rules:
- Platform commission: 0%.
- Platform markup: 0%.
- Automatic discounts: disabled.
- Seller product payout basis: 100% of the seller's product value.
- Standard delivery in Dushanbe: 0 TJS.
- Urgent delivery in Dushanbe: 15 TJS.
- Payment: cash on delivery only.

Delivery charges are separate from seller product earnings.

The financial ledger must preserve history.

Corrections must use reversal or adjustment records rather than silently editing historical transactions.

Seller balances should be derived from financial records, with reconciliation controls.

Detailed cash reconciliation and payout procedures require owner approval.

## 11. Event and Notification Architecture

Use a database-backed transactional outbox.

Business transaction:
1. Save business data.
2. Save an outbox event in the same transaction.
3. Commit.
4. Background worker processes the event.
5. Send the notification.
6. Record delivery result.
7. Retry temporary failures safely.

Examples:
- order.created
- order.status_changed
- seller_order.created
- delivery.assigned
- delivery.completed
- cash.collected
- product.created
- product.moderated
- seller.approved
- support.created
- ownership.transfer_requested

Notifications must be idempotent.

A failed notification must not undo a successful order.

## 12. Background Jobs

Background jobs handle:
- Telegram notifications.
- Daily owner report at 21:00.
- Outbox processing.
- Retry queues.
- Expired session cleanup.
- Expired reservation cleanup.
- Scheduled maintenance.
- Backup monitoring.

Jobs must be retry-safe.

Failed jobs must be logged and monitored.

## 13. Demo Catalog Isolation

The platform starts with approximately 300–500 demonstration products.

Demo catalog categories:
- Men's clothing and shoes.
- Women's clothing and shoes.
- Children's products.
- Electronics.
- Perfume and cosmetics.
- Home and kitchen.

Demo data must be explicitly marked.

Demo products and demo orders must not affect:
- Real seller balances.
- Real financial reports.
- Real stock.
- Real payouts.
- Real customer transactions.

Demo and production data must be distinguishable at the database and service levels.

## 14. Search and Catalog Performance

The catalog must support:
- Pagination.
- Category filtering.
- Brand filtering.
- Price filtering.
- Size and variant filtering.
- Search.
- Sorting.
- Image optimization.

Use appropriate PostgreSQL indexes.

Do not load the entire catalog into the Mini App at once.

Search optimization can be expanded after measuring real usage.

## 15. File Storage

Product images and other uploaded files must use controlled object storage.

Requirements:
- Private credentials.
- Validated uploads.
- Safe file references.
- Image optimization.
- Access control.
- Backup policy.

Do not store large image binaries directly in ordinary product database rows.

## 16. Deployment Architecture

Production deployment is not authorized yet.

Target deployment components:
- Frontend hosting for Mini App.
- Frontend hosting for Admin Panel.
- Frontend hosting for Seller Panel.
- Frontend hosting for Finance Module.
- Backend API hosting.
- PostgreSQL hosting.
- Background worker.
- File storage.
- Monitoring.

All production components must use HTTPS and protected credentials.

Deployment provider selection requires a separate review and owner approval.

## 17. Scalability

Initial architecture must support growth through:
- Stateless API instances.
- Database connection pooling.
- Pagination.
- Indexed queries.
- Background jobs.
- Outbox processing.
- Image optimization.
- Caching where appropriate.
- Monitoring and performance tests.

Do not introduce Redis, Kafka or microservices until actual requirements justify them.

## 18. Reliability

Requirements:
- Health endpoints.
- Readiness checks.
- Structured logs.
- Error monitoring.
- Database backup monitoring.
- Background job monitoring.
- Graceful shutdown.
- Transaction safety.
- Retry policies.
- Recovery procedures.

## 19. Development Rules

- Keep one authoritative Backend API.
- Keep business rules out of frontend applications.
- Never trust client-supplied prices or roles.
- Never expose database credentials.
- Never duplicate business logic across applications.
- Use shared packages where appropriate.
- Write tests for critical operations.
- Use database migrations for schema changes.
- Review existing files before creating replacements.
- Do not modify the old bot or old repository.

## 20. Production Restrictions

Until explicit owner approval:

- Do not deploy.
- Do not launch the production bot.
- Do not connect real customer data.
- Do not connect a production database.
- Do not create paid infrastructure.
- Do not run destructive migrations.
- Do not publish unfinished services.

## 21. Architecture Acceptance Criteria

The architecture is ready for implementation when:

- Business rules are documented.
- Database schema is reviewed.
- API specification is reviewed.
- Security requirements are documented.
- Application boundaries are defined.
- Shared packages are defined.
- Financial flows are reviewed.
- Demo data isolation is defined.
- Testing requirements are documented.
- Open business decisions are identified.

Implementation must proceed in controlled, testable stages.
