
# IBROHIM SHOP — SECURITY ARCHITECTURE

Version: 1.0
Status: Security requirements

## 1. Security Principles

Security is mandatory across all IBROHIM SHOP applications.

The platform must protect:
- Customer personal information.
- Seller information.
- Financial records.
- Order information.
- Telegram accounts.
- Administrative access.
- Platform ownership.
- API credentials.
- Database credentials.

Security controls must be enforced by the Backend API.

Frontend restrictions alone are never sufficient.

## 2. Authentication

### Telegram WebApp

- Verify Telegram initData on the server.
- Validate HMAC signature.
- Validate authentication timestamp.
- Reject expired authentication data.
- Reject invalid signatures.
- Prevent replay attacks.
- Never trust a Telegram user ID sent separately by the frontend.

### Sessions

- Use short-lived access credentials.
- Use refresh token rotation.
- Support logout and session revocation.
- Store refresh token hashes rather than plaintext tokens.
- Protect cookies when cookies are used.
- Never expose authentication secrets to browser code.

## 3. Role-Based Access Control

Supported roles:
- owner
- admin
- finance
- support
- seller
- courier
- customer

Permissions must be checked on every protected request.

A user may have multiple roles.

Roles and permissions must be stored and managed centrally.

High-risk actions require additional authorization.

## 4. Resource Isolation

Customers:
- Access only their own profile.
- Access only their own addresses.
- Access only their own carts.
- Access only their own orders.
- Access only their own support tickets.

Sellers:
- Access only their own products.
- Access only their own stock.
- Access only their own seller order groups.
- Access only their own financial records.

Couriers:
- Access only assigned deliveries.
- Receive only the customer information needed for delivery.

Finance operators:
- Access financial information according to explicit permissions.

Administrators:
- Access platform resources according to assigned permissions.

Owner:
- Controls protected platform-wide operations.

All resource ownership must be verified server-side.

## 5. Owner Protection

Initial owner Telegram ID:
5054139349

Requirements:
- Owner identity must be verified.
- Owner permissions cannot be assigned by ordinary users.
- Ordinary administrators cannot silently replace the owner.
- Ownership transfer requires confirmation from both parties.
- Ownership transfer must be audited.
- Ownership history must be permanent.
- Critical owner operations must require explicit authorization.

## 6. Secret Management

Never commit:
- Telegram bot tokens.
- Database passwords.
- JWT secrets.
- Refresh token secrets.
- Storage access keys.
- Webhook secrets.
- Private API keys.

Requirements:
- Use environment variables or a secret manager.
- Maintain a safe .env.example.
- Rotate compromised credentials.
- Restrict production secret access.
- Never print secrets in logs.
- Never return secrets through API responses.

## 7. API Protection

Required controls:
- HTTPS in production.
- Strict CORS allowlist.
- Rate limiting.
- Request validation.
- Maximum request body sizes.
- Secure response headers.
- Authentication on protected endpoints.
- Authorization on every sensitive action.
- Safe error messages.
- Request timeouts.
- Protection against brute-force attempts.

Public endpoints must have appropriate rate limits.

Authentication and financial endpoints require stricter limits.

## 8. Database Security

- PostgreSQL must not be publicly exposed.
- Use least-privilege database accounts.
- Separate migration privileges from runtime privileges.
- Use parameterized SQL queries.
- Validate all input.
- Restrict database network access.
- Encrypt backups.
- Protect sensitive personal information.
- Use transactions for financial operations.
- Audit privileged database changes.

Production data must not be copied into development without appropriate protection.

## 9. Financial Security

Financial operations require strict protection.

Rules:
- Clients cannot set authoritative prices.
- Clients cannot change payment status.
- Clients cannot create arbitrary ledger entries.
- Sellers cannot change their own balances.
- Sellers cannot approve their own payouts.
- Payment collection requires authorized confirmation.
- Payouts require explicit permissions.
- Duplicate operations must be prevented.
- Financial corrections require reversal entries.
- All financial changes must be audited.

The financial ledger must be append-only.

## 10. Cash Collection Security

Approved payment method:
cash on delivery.

Requirements:
- Record the responsible employee or courier.
- Record amount collected.
- Record collection timestamp.
- Associate collection with the correct order.
- Prevent duplicate collection confirmation.
- Preserve collection history.
- Record discrepancies.
- Require authorized reconciliation.

Detailed cash handover workflow requires owner approval.

## 11. Inventory Security

- Stock changes must be transactional.
- Prevent negative stock.
- Validate quantities.
- Prevent duplicate inventory deductions.
- Record every stock movement.
- Recheck stock during checkout.
- Lock or safely reserve inventory during concurrent purchases.

## 12. File Upload Security

- Validate actual file type.
- Limit file size.
- Limit image dimensions.
- Reject executable files.
- Generate safe storage names.
- Do not trust original filenames.
- Prevent unauthorized file access.
- Restrict upload frequency.
- Scan files where appropriate.
- Use private storage for sensitive documents.

## 13. Telegram Bot Security

- Store bot tokens on the server.
- Authenticate webhook requests.
- Validate webhook secret tokens.
- Restrict administrative bot commands.
- Verify the sender's Telegram ID.
- Prevent unauthorized owner commands.
- Never expose bot tokens in messages or logs.

## 14. Logging and Auditing

Record:
- Authentication events.
- Failed login attempts.
- Role changes.
- Seller approvals.
- Product moderation.
- Order status changes.
- Cash collection.
- Refund approvals.
- Seller payouts.
- Ownership transfers.
- Security configuration changes.

Logs must not contain passwords, tokens or unnecessary personal data.

Audit records must be protected against unauthorized modification.

## 15. Idempotency and Replay Protection

Critical operations must use idempotency keys.

Required:
- Checkout.
- Inventory reservation.
- Cash collection.
- Refund completion.
- Seller payout.
- Other financial transactions.

Repeated requests must not create duplicate operations.

Keys must be associated with request hashes.

## 16. Privacy

- Collect only necessary personal information.
- Restrict personal data access.
- Avoid exposing customer phone numbers unnecessarily.
- Protect delivery addresses.
- Define data retention policies.
- Support authorized privacy requests.
- Do not expose personal information in public product endpoints.

Applicable privacy and data protection laws must be reviewed before production launch.

## 17. Backup and Recovery

- Schedule automated backups.
- Encrypt backup storage.
- Restrict backup access.
- Monitor backup completion.
- Verify backup integrity.
- Perform restoration tests.
- Maintain documented recovery procedures.

A backup is not considered reliable until restoration has been tested.

## 18. Security Monitoring

Monitor:
- Failed authentication attempts.
- Unusual request volume.
- Unauthorized access attempts.
- Repeated payment requests.
- Suspicious stock changes.
- Privileged account changes.
- Database connectivity failures.
- Failed background jobs.
- Notification delivery failures.

Critical security events must notify the owner.

## 19. Testing

Required security tests:
- Authentication bypass.
- Authorization bypass.
- Cross-seller data access.
- Cross-customer data access.
- Insecure direct object references.
- SQL injection.
- XSS.
- CSRF where applicable.
- Rate limit bypass.
- File upload abuse.
- Replay attacks.
- Duplicate financial operations.
- Privilege escalation.
- Ownership transfer abuse.

## 20. Incident Response

The platform must support:
- Incident detection.
- Credential revocation.
- Account suspension.
- Secret rotation.
- Security event investigation.
- Backup restoration.
- Incident audit history.

Critical incidents must be escalated to the owner.

## 21. Production Security Gate

Production launch must not occur until:
- Authentication tests pass.
- Authorization tests pass.
- Seller isolation tests pass.
- Financial tests pass.
- Backup restoration is verified.
- Secrets are configured securely.
- HTTPS is enabled.
- Database access is restricted.
- Monitoring is operational.
- Critical vulnerabilities are resolved.

Production launch requires explicit owner approval.

## 22. Development Restrictions

- Do not modify the old bot.
- Do not expose production credentials.
- Do not deploy without owner approval.
- Do not create paid infrastructure without approval.
- Do not run destructive migrations without approval.
- Do not access real customer financial data without authorization.

## 23. Security Change Management

Security requirements are mandatory.

Any reduction in security controls requires explicit owner approval.

All security-related changes must be reviewed and tested.
