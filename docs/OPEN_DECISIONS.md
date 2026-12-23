
# IBROHIM SHOP — OPEN DECISIONS

Version: 1.0
Status: Pending owner decisions

## 1. Purpose

This document tracks business and technical decisions that have not yet been approved.

Developers must not invent business rules.

A decision becomes approved only after explicit owner confirmation.

Until approval, the related feature must remain unimplemented, disabled or safely configurable.

## 2. Approved Decisions

The following decisions are already approved.

| Area | Approved rule |
|---|---|
| Platform | Multi-vendor marketplace |
| Catalog | One unified catalog |
| Payment | Cash on delivery only |
| Delivery management | IBROHIM SHOP |
| Standard Dushanbe delivery | Free |
| Urgent Dushanbe delivery | 15 TJS |
| Platform commission | 0% |
| Platform markup | 0% |
| Automatic discounts | Disabled |
| Seller product payout basis | 100% |
| Currency | TJS |
| Money storage | Integer dirams |
| Initial owner Telegram ID | 5054139349 |
| Owner report | Daily at 21:00 |
| Demo catalog | Approximately 300–500 products |

Approved rules must not be changed without owner authorization.

## 3. Seller Payments

Status: PENDING

Decisions required:
- How frequently are sellers paid?
- Daily, weekly, monthly or on request?
- What is the minimum payout amount?
- Which payout methods are supported?
- Who approves payouts?
- How are payout disputes handled?
- How are incomplete or cancelled orders treated?

Do not implement automatic seller payouts until approved.

## 4. Cash Collection and Reconciliation

Status: PENDING

Decisions required:
- Who collects cash from customers?
- Who hands collected cash to IBROHIM SHOP?
- Where is collected cash recorded?
- Who verifies collected amounts?
- How are cash discrepancies investigated?
- How often is reconciliation performed?
- Who can approve reconciliation?
- What happens when a courier reports a different amount?

Do not invent a cash handover workflow.

## 5. Returns and Refunds

Status: PENDING

Decisions required:
- Return eligibility period.
- Acceptable reasons for returns.
- Product condition requirements.
- Who approves returns?
- Who pays return delivery?
- How are refunds processed?
- How are seller earnings adjusted?
- What happens when only part of an order is returned?
- How are damaged products handled?

Do not implement automatic refund rules before approval.

## 6. Exchanges

Status: PENDING

Decisions required:
- Are exchanges supported?
- Which products are eligible?
- How is replacement stock reserved?
- Who pays additional delivery?
- How are price differences handled?
- Who approves exchanges?

## 7. Delivery Outside Dushanbe

Status: PENDING

Decisions required:
- Which cities and regions are supported?
- Which delivery providers may be used?
- Delivery prices by destination.
- Delivery time estimates.
- Who pays for failed deliveries?
- Who handles remote-area returns?

Current approved delivery prices apply only to Dushanbe.

## 8. Seller Verification

Status: PENDING

Decisions required:
- Required seller documents.
- Individual versus company registration.
- Phone verification requirements.
- Bank or payment details verification.
- Seller approval authority.
- Seller suspension procedure.
- Seller reactivation procedure.

Until approval, seller onboarding must not claim to provide formal identity verification.

## 9. Advertising

Status: PENDING

Decisions required:
- Advertising prices.
- Free advertising options.
- Placement pricing.
- Advertising duration.
- Payment collection.
- Advertising approval.
- Prohibited content.
- Advertiser reporting.

The advertising interface may be designed, but paid advertising transactions must remain disabled.

## 10. Customer Loyalty

Status: PENDING

Decisions required:
- Loyalty points.
- Referral rewards.
- Promotional campaigns.
- Coupons.
- Membership levels.
- Reward expiration.
- Campaign eligibility.

Automatic discounts remain disabled until separately approved.

## 11. Support and Disputes

Status: PENDING

Decisions required:
- Support working hours.
- Response time targets.
- Escalation procedure.
- Dispute resolution authority.
- Seller-customer communication rules.
- Complaint retention period.

## 12. Delivery Staff Compensation

Status: PENDING

Decisions required:
- Courier compensation model.
- Fixed or distance-based compensation.
- Urgent delivery compensation.
- Failed delivery compensation.
- Payment schedule.
- Approval process.

Delivery charges must not automatically be treated as courier earnings.

## 13. Order Cancellation

Status: PENDING

Decisions required:
- Customer cancellation deadline.
- Seller cancellation permissions.
- Admin cancellation permissions.
- Inventory release rules.
- Cash collection cancellation handling.
- Cancellation after dispatch.

## 14. Demo Catalog Policy

Status: PARTIALLY APPROVED

Approved:
- Approximately 300–500 demonstration products.
- Demonstration products must be clearly identified.
- Demo transactions must not affect real financial records.

Still pending:
- Who can convert a demo product into a real product?
- When will demonstration products be removed?
- Whether demo products can be ordered in a separate test mode.

## 15. Ownership Transfer

Status: PARTIALLY APPROVED

Approved:
- Initial owner Telegram ID: 5054139349.
- Transfer requires confirmation from both parties.
- Ownership history must be preserved.

Still pending:
- Additional identity verification method.
- Recovery process if the current owner loses Telegram access.
- Emergency account recovery procedure.

No automatic ownership recovery is permitted.

## 16. Technical Decisions

The following technical choices require review before production:

- Hosting provider.
- PostgreSQL hosting provider.
- File storage provider.
- Backup storage provider.
- Monitoring provider.
- Domain and DNS configuration.
- Production environment separation.
- Notification retry limits.
- Session lifetime.
- Data retention periods.
- Recovery time objectives.
- Recovery point objectives.

Do not create paid resources before approval.

## 17. Decision Approval Format

Every new decision must record:

- Decision ID.
- Subject.
- Selected rule.
- Approval date.
- Owner confirmation.
- Affected modules.
- Required implementation changes.

Approved decisions must be reflected in the relevant documentation and tests.

## 18. Development Rule

Pending decisions must not be silently converted into business rules.

Developers may prepare interfaces and technical foundations, but must keep unapproved financial and operational workflows disabled.

## 19. Production Rule

No production launch is permitted while critical business, financial, security or operational decisions remain unresolved.

Explicit owner approval is mandatory.
