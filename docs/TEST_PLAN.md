
# IBROHIM SHOP — COMPLETE TEST PLAN

Version: 1.0
Status: Required testing specification

## 1. Testing Objectives

Verify that IBROHIM SHOP is:
- Functionally correct.
- Secure.
- Reliable.
- Financially accurate.
- Scalable.
- Mobile-friendly.
- Safe for customers and sellers.

No production launch is permitted until critical acceptance tests pass.

## 2. Testing Levels

### Unit Tests
Test individual functions:
- Money calculations.
- Delivery calculations.
- Seller payouts.
- Quantity validation.
- Product validation.
- Order status transitions.
- Permission checks.

### Integration Tests
Test:
- API and database.
- Authentication.
- Product management.
- Inventory.
- Checkout.
- Orders.
- Finance.
- Notifications.
- File storage.

### End-to-End Tests
Test complete customer, seller, administrator and finance workflows.

### Security Tests
Test authentication, authorization, data isolation and financial protection.

### Load Tests
Test catalog browsing, concurrent checkout and background processing.

## 3. Money and Pricing Tests

Verify:
- Currency is TJS.
- Storage uses integer dirams.
- Fractional diram values are rejected.
- Negative prices are rejected.
- Invalid quantities are rejected.
- Subtotal calculations are correct.
- Delivery is calculated separately.
- Urgent delivery costs 1500 dirams.
- Standard Dushanbe delivery costs 0 dirams.
- Platform commission is 0%.
- Platform markup is 0%.
- Automatic discounts are disabled.
- Seller product payout equals 100% of seller product value.

Test large values and safe integer boundaries.

## 4. Authentication Tests

Verify:
- Valid Telegram authentication succeeds.
- Invalid signatures are rejected.
- Expired authentication data is rejected.
- Modified authentication data is rejected.
- Unauthorized sessions cannot access protected endpoints.
- Revoked sessions stop working.
- Refresh token rotation works.
- Logout invalidates the appropriate session.

## 5. Authorization Tests

Verify:
- Customers cannot access other customer records.
- Sellers cannot access other seller records.
- Sellers cannot edit another seller's products.
- Sellers cannot see another seller's financial records.
- Couriers cannot access unassigned deliveries.
- Finance users cannot perform unauthorized administration.
- Support users cannot access restricted finance operations.
- Administrators cannot silently replace the owner.
- Owner-only operations require owner authorization.

## 6. Catalog Tests

Verify:
- Products can be created.
- Products can be edited.
- Products can be hidden.
- Products can be archived.
- Categories work.
- Brands work.
- Product images work.
- Variants work.
- Search works.
- Filters work.
- Pagination works.
- Invalid product data is rejected.
- Hidden products are not publicly purchasable.

## 7. Demo Catalog Tests

Verify:
- 300–500 demo products can be imported.
- Demo products have clear demo status.
- Demo products appear in the catalog.
- Demo orders are clearly identified.
- Demo orders do not affect real financial balances.
- Demo data cannot be mistaken for real sales.
- Demo products cannot create real seller payouts.

## 8. Inventory Tests

Verify:
- Stock cannot become negative.
- Quantity cannot exceed available stock.
- Concurrent purchases do not oversell inventory.
- Duplicate checkout does not deduct stock twice.
- Cancelled reservations release stock correctly.
- Every stock movement is recorded.
- Product variants maintain separate stock.

## 9. Shopping Cart Tests

Verify:
- Products can be added.
- Quantities can be updated.
- Products can be removed.
- Prices are refreshed from the server.
- Unavailable products are rejected.
- Demo and real cart rules are enforced.
- Invalid quantities are rejected.

## 10. Checkout Tests

Verify:
- Customer authentication is required.
- Cart is loaded from the server.
- Product prices are recalculated.
- Stock is checked again.
- Seller status is checked.
- Delivery is calculated correctly.
- Cash on delivery is selected.
- Online payment options are unavailable.
- One order can contain multiple sellers.
- Seller order groups are created correctly.
- Duplicate checkout is prevented.
- Failed transactions do not leave partial orders.

## 11. Order Tests

Verify:
- Orders are created correctly.
- Seller order groups are correct.
- Customers see their complete order.
- Sellers see only their own order groups.
- Order status transitions follow permitted rules.
- Unauthorized status changes are rejected.
- Order history is preserved.

## 12. Delivery Tests

Verify:
- Delivery is managed by IBROHIM SHOP.
- Standard Dushanbe delivery is free.
- Urgent Dushanbe delivery is 15 TJS.
- Delivery status is tracked separately from payment status.
- Couriers see only assigned deliveries.
- Customers receive delivery updates.
- Invalid delivery transitions are rejected.
- Delivery charges are not included in seller product earnings.

## 13. Cash Collection Tests

Verify:
- Cash on delivery is recorded correctly.
- Collection amount matches the order.
- Collection is linked to the responsible employee or courier.
- Duplicate collection confirmation is rejected.
- Collection timestamps are recorded.
- Discrepancies are preserved.
- Unauthorized users cannot confirm collection.
- Historical collection records cannot be silently changed.

Full reconciliation acceptance tests must wait for owner approval of the cash handover workflow.

## 14. Finance Tests

Verify:
- Seller earnings are calculated correctly.
- Platform commission remains zero.
- Seller product payout basis remains 100%.
- Delivery is tracked separately.
- Financial records are auditable.
- Corrections preserve original history.
- Duplicate financial operations are rejected.
- Sellers cannot edit their own balances.
- Finance permissions are enforced.
- Demo transactions never enter real financial reports.

## 15. Seller Panel Tests

Verify:
- Seller login works.
- Seller dashboard loads.
- Product creation works on mobile.
- Photo upload works.
- Product editing works.
- Stock management works.
- Seller order list is isolated.
- Seller financial statements are isolated.
- Seller cannot upload unauthorized file types.
- Seller cannot change protected platform settings.

## 16. Admin Panel Tests

Verify:
- Admin authentication works.
- Admin permissions are enforced.
- Seller approval works.
- Product moderation works.
- Catalog management works.
- Order monitoring works.
- Delivery monitoring works.
- Support management works.
- Demo catalog management works.
- Advertising controls work.
- Audit history is accessible only to authorized users.

## 17. Telegram Bot Tests

Verify:
- Start command works.
- Mini App button opens the correct application.
- Webhook authentication works.
- Invalid webhook requests are rejected.
- Owner commands require owner authorization.
- Customer notifications reach the correct customer.
- Seller notifications contain only their own order information.
- Owner notifications include authorized platform events.
- Daily owner report is scheduled for 21:00.
- Failed notifications are retried safely.
- Duplicate notifications are controlled.

## 18. Ownership Transfer Tests

Verify:
- Only the current owner can initiate a transfer.
- The new owner must confirm.
- The current owner must confirm.
- Invalid confirmations are rejected.
- Unauthorized users cannot change ownership.
- Ownership history is preserved.
- Duplicate transfer operations are rejected.
- Transfer cannot silently remove audit history.

## 19. File Upload Tests

Verify:
- Valid images are accepted.
- Invalid file types are rejected.
- Oversized files are rejected.
- Unsafe filenames are handled safely.
- Unauthorized files cannot be accessed.
- Storage references are validated.
- Upload limits are enforced.

## 20. Notification Tests

Verify:
- Notifications are created after successful transactions.
- Failed transactions do not send false success notifications.
- Outbox events are persistent.
- Temporary delivery failures are retried.
- Duplicate events do not create duplicate business operations.
- Notification failures are logged.
- Notification access respects user roles.

## 21. Security Tests

Test:
- SQL injection.
- Cross-site scripting.
- CSRF where applicable.
- Authentication bypass.
- Authorization bypass.
- Privilege escalation.
- Insecure direct object references.
- Brute-force protection.
- Rate limiting.
- Replay attacks.
- Secret leakage.
- File upload abuse.
- Session revocation.
- Financial operation duplication.

Critical security vulnerabilities must block production launch.

## 22. Performance and Load Tests

Test:
- 500 simultaneous catalog visitors.
- 100 simultaneous checkout attempts.
- Large product catalogs.
- Search performance.
- Image loading.
- API response times.
- Database connection pooling.
- Background notification processing.
- Recovery after temporary service failures.

These are initial test targets, not claims of achieved capacity.

Measure results before approving production capacity.

## 23. Backup and Recovery Tests

Verify:
- Automated backups complete.
- Backup files are encrypted.
- Backup integrity is checked.
- Database restoration works.
- Restored records are consistent.
- Recovery procedures are documented.
- Owner is notified about backup failures.

## 24. Mobile and Compatibility Tests

Test:
- Telegram on iOS.
- Telegram on Android.
- Mobile Safari.
- Chrome.
- Common screen sizes.
- Slow network connections.
- Interrupted connections.
- Image loading.
- Forms and checkout usability.

## 25. Acceptance Criteria

A module passes only when:
- Required tests pass.
- No unresolved critical defects remain.
- Authorization is verified.
- Data consistency is verified.
- Error handling is tested.
- Audit requirements are met.

## 26. Production Release Gate

Production launch requires:
- All critical unit tests passing.
- All integration tests passing.
- All critical end-to-end tests passing.
- Security tests passing.
- Financial calculations independently verified.
- Seller isolation verified.
- Backup restoration verified.
- Monitoring configured.
- Owner approval explicitly received.

## 27. Test Data Rules

- Use synthetic test customers.
- Use synthetic test sellers.
- Use synthetic test orders.
- Use synthetic financial records.
- Never use real customer financial data in ordinary development tests.
- Clearly separate demo, test and production environments.

## 28. Final Rule

Passing tests does not automatically authorize deployment.

Production launch requires explicit approval from the owner of IBROHIM SHOP.
