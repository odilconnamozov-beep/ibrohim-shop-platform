
# IBROHIM SHOP — IMPLEMENTATION PLAN

Version: 1.0
Status: Development roadmap

## 1. Objective

Build IBROHIM SHOP as a complete, secure, scalable multi-vendor marketplace.

Development must proceed in controlled stages.

Each stage must be reviewed and tested before moving to the next stage.

No production deployment without explicit owner approval.

## 2. Phase 0 — Documentation and Architecture

Tasks:
- Review BUSINESS_RULES.md.
- Review DATABASE_SCHEMA.md.
- Review API_SPECIFICATION.md.
- Review SECURITY.md.
- Review ARCHITECTURE_FINAL.md.
- Review TEST_PLAN.md.
- Review OPEN_DECISIONS.md.
- Review existing repository files.
- Identify contradictions.
- Identify missing requirements.
- Confirm final project structure.

Acceptance:
- Documentation is consistent.
- No duplicate architectural definitions.
- Unapproved decisions are identified.
- No implementation begins from conflicting specifications.

## 3. Phase 1 — Workspace Foundation

Tasks:
- Verify pnpm workspace.
- Verify TypeScript configuration.
- Verify Node.js compatibility.
- Verify package scripts.
- Configure code formatting.
- Configure linting.
- Configure test execution.
- Configure shared package builds.
- Establish development conventions.

Acceptance:
- Workspace installs successfully.
- Shared package builds.
- Type checking passes.
- Basic tests pass.

## 4. Phase 2 — Shared Packages

Implementation order:

1. packages/shared
2. packages/config
3. packages/validation
4. packages/database
5. packages/auth
6. packages/storage
7. packages/notifications
8. packages/ui

Acceptance:
- Packages build independently.
- Public exports are defined.
- Dependencies are controlled.
- No secrets are exposed.
- Tests cover critical utilities.

## 5. Phase 3 — Database Foundation

Tasks:
- Review final database schema.
- Define migration conventions.
- Create initial migrations.
- Add indexes and constraints.
- Define transaction helpers.
- Define audit storage.
- Define idempotency storage.
- Define notification outbox.
- Define demo data isolation.
- Add migration tests.

Acceptance:
- Migrations apply to an empty test database.
- Constraints prevent invalid records.
- Rollback and recovery procedures are documented.
- No production database is connected.

## 6. Phase 4 — Backend API Foundation

Tasks:
- Environment configuration.
- Fastify server.
- Security middleware.
- CORS allowlist.
- Error handling.
- Request validation.
- Authentication.
- Authorization.
- Health endpoints.
- Structured logging.
- API tests.

Acceptance:
- API builds.
- Authentication tests pass.
- Authorization tests pass.
- Health checks work.
- Database readiness behaves correctly when no database is configured.

## 7. Phase 5 — Identity and Access

Tasks:
- Telegram WebApp authentication.
- Customer accounts.
- Seller accounts.
- Staff accounts.
- Role-based permissions.
- Session management.
- Session revocation.
- Owner protection.
- Ownership transfer foundation.
- Audit events.

Acceptance:
- Telegram authentication is verified server-side.
- Resource isolation tests pass.
- Unauthorized operations are rejected.
- Owner permissions cannot be silently assigned.

## 8. Phase 6 — Catalog and Inventory

Tasks:
- Categories.
- Brands.
- Products.
- Product images.
- Product variants.
- Stock management.
- Search.
- Filtering.
- Pagination.
- Product moderation.
- Demo product isolation.

Acceptance:
- Product management works.
- Inventory remains consistent.
- Concurrent stock updates are safe.
- Sellers can access only their own products.

## 9. Phase 7 — Shopping and Checkout

Tasks:
- Shopping cart.
- Cart validation.
- Server-side price calculation.
- Stock validation.
- Delivery calculation.
- Multi-seller checkout.
- Order creation.
- Seller order groups.
- Idempotency protection.
- Cash-on-delivery records.

Acceptance:
- One order can contain products from multiple sellers.
- Seller order groups are correct.
- No unauthorized price manipulation is possible.
- Duplicate checkout is prevented.
- No overselling occurs.

## 10. Phase 8 — Order and Delivery Management

Tasks:
- Order lifecycle.
- Seller order management.
- Delivery assignment.
- Delivery status tracking.
- Courier access.
- Customer order history.
- Delivery notifications.

Acceptance:
- Order and delivery states remain separate.
- Only authorized users can change statuses.
- Delivery information is properly isolated.

Unapproved delivery workflows remain disabled.

## 11. Phase 9 — Finance

Tasks:
- Financial ledger.
- Seller balances.
- Cash collection records.
- Reconciliation foundation.
- Seller payout records.
- Financial reports.
- Audit history.

Acceptance:
- Seller product earnings are calculated correctly.
- Platform commission is zero.
- Delivery is accounted for separately.
- Historical financial records are preserved.
- Duplicate financial operations are prevented.

Automatic payout and cash handover workflows must wait for owner approval.

## 12. Phase 10 — Telegram Bot and Notifications

Tasks:
- Bot initialization.
- Webhook security.
- Mini App integration.
- Customer notifications.
- Seller notifications.
- Owner notifications.
- Outbox processing.
- Retry handling.
- Daily owner report at 21:00.
- Authorized ownership commands.

Acceptance:
- Notifications reach the correct recipients.
- Sellers never receive another seller's private information.
- Failed notifications can be retried.
- Duplicate notifications are controlled.

## 13. Phase 11 — Admin Panel

Tasks:
- Admin authentication.
- Dashboard.
- Customer management.
- Seller management.
- Product moderation.
- Order management.
- Delivery monitoring.
- Support management.
- Advertising controls.
- Demo catalog management.
- Audit history.
- Permission management.

Acceptance:
- All admin actions are authorized.
- Sensitive operations are audited.
- Mobile and desktop interfaces work.

## 14. Phase 12 — Seller Panel

Tasks:
- Seller dashboard.
- Mobile-first product form.
- Photo uploads.
- Product editing.
- Stock management.
- Seller orders.
- Sales statistics.
- Financial statements.
- Seller profile.

Acceptance:
- Product creation is simple on mobile.
- Seller data isolation is verified.
- Unauthorized operations are rejected.

## 15. Phase 13 — Finance Panel

Tasks:
- Finance dashboard.
- Cash records.
- Seller balances.
- Payout records.
- Reconciliation interface.
- Reports.
- Financial audit history.

Acceptance:
- Finance permissions are enforced.
- All financial operations are auditable.
- Unapproved workflows remain disabled.

## 16. Phase 14 — Telegram Mini App

Tasks:
- Home page.
- Catalog.
- Categories.
- Search.
- Filters.
- Product details.
- Variants.
- Cart.
- Checkout.
- Customer profile.
- Addresses.
- Orders.
- Delivery tracking.
- Reviews.
- Support.

Acceptance:
- Mobile usability is verified.
- Telegram integration works.
- Server remains authoritative for business rules.

## 17. Phase 15 — Demo Catalog

Tasks:
- Prepare 300–500 demo products.
- Prepare product images.
- Add descriptions.
- Add brands.
- Add categories.
- Add product variants where appropriate.
- Import through controlled tooling.
- Verify demo isolation.

Acceptance:
- Demo products display correctly.
- Demo data cannot affect real financial records.
- Import can be safely repeated without duplicates.

## 18. Phase 16 — Testing and Hardening

Tasks:
- Unit tests.
- Integration tests.
- End-to-end tests.
- Security tests.
- Performance tests.
- Mobile tests.
- Backup restoration tests.
- Recovery tests.
- Financial verification.
- Access control verification.

Acceptance:
- Critical tests pass.
- No unresolved critical vulnerabilities.
- Recovery procedures are verified.
- Performance results are documented.

## 19. Phase 17 — Production Preparation

Tasks:
- Review hosting options.
- Review database hosting.
- Review storage.
- Configure production secrets.
- Configure HTTPS.
- Configure monitoring.
- Configure backups.
- Configure alerting.
- Verify domain and DNS.
- Review operational procedures.

Acceptance:
- Production environment is secure.
- All critical checks pass.
- Owner reviews the deployment plan.

This phase does not authorize deployment.

## 20. Phase 18 — Production Launch

Launch only after:
- Owner approval.
- Security acceptance.
- Financial acceptance.
- Backup verification.
- Monitoring verification.
- Deployment review.
- Rollback plan approval.

No automatic production launch is permitted.

## 21. Development Workflow

For every module:

1. Review requirements.
2. Review dependencies.
3. Inspect existing files.
4. Implement the smallest complete unit.
5. Run type checking.
6. Run tests.
7. Review security.
8. Review business rules.
9. Commit changes.
10. Proceed to the next unit.

Avoid repeated rewrites of completed modules.

## 22. Change Management

When requirements change:
- Record the change.
- Identify affected documents.
- Identify affected modules.
- Review database impact.
- Review API impact.
- Review security impact.
- Update tests.
- Obtain owner approval where required.

## 23. Final Development Principle

Build IBROHIM SHOP as one coherent platform.

Prioritize correctness, security, maintainability and financial accuracy over speed.

Do not deploy, spend money or modify the old bot without explicit owner approval.
