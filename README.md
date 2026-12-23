# IBROHIM SHOP

### Multi-Vendor Marketplace Platform

IBROHIM SHOP is a scalable multi-vendor marketplace
designed to connect customers, independent sellers
and administrators in one unified platform.

The platform includes a Telegram Mini App, Telegram Bot,
Backend API, Admin Panel, Seller Panel and Finance Module.

---

## Project Overview

**Project:** IBROHIM SHOP  
**Version:** 1.0.0  
**Status:** Initial Development  
**Architecture:** Modular Monorepo  
**Currency:** TJS (Tajik Somoni)  
**Languages:** Russian and Tajik

## Technology Stack

- Frontend: React + TypeScript
- Backend: Node.js + TypeScript
- API Framework: Fastify
- Database: PostgreSQL
- Database Access: SQL Migrations
- Telegram Integration: grammY
- Package Manager: pnpm
- Runtime: Node.js 22+
- Shared Packages: TypeScript

## Applications

The platform is designed to include:

1. Customer Telegram Mini App
2. Telegram Bot
3. IBROHIM ADMIN
4. IBROHIM SELLER
5. IBROHIM FINANCE
6. Backend API

All applications communicate through a centralized
and secured Backend API.

## Marketplace Features

- Multi-vendor marketplace
- Independent seller accounts
- Product catalog
- Product categories and brands
- Product images and descriptions
- Product variants and sizes
- Inventory management
- Search and filters
- Shopping cart
- Multi-seller orders
- Order tracking
- Customer reviews
- Returns and exchanges
- Customer support

## Demo Catalog

Initial target: 300–500 demonstration products.

Categories include:

- Men's clothing and footwear
- Women's clothing and footwear
- Children's products
- Electronics
- Perfumes and cosmetics
- Home and kitchen products
- Accessories

Demo products must be separated from real products.

Demo orders must never affect real financial records.

## Financial Rules

- Marketplace commission: 0%
- IBROHIM markup: 0%
- Automatic discounts: Disabled
- Seller receives 100% of product sale value
- Standard Dushanbe delivery: Free
- Urgent Dushanbe delivery: 15 TJS

All monetary values are stored as integer dirams.

Financial records are immutable.
Corrections must use reversal transactions.

## Seller Management

- Individual seller accounts
- Seller storefronts
- Product management
- Order management
- Inventory management
- Seller-specific notifications
- Financial statements
- Payout tracking

## Administration

IBROHIM ADMIN will provide:

- User management
- Seller management
- Product management
- Category management
- Order management
- Delivery management
- Advertising management
- Financial reports
- Support management
- Returns and exchanges
- Audit logs
- Backup management
- Ownership management

## Security

- Telegram WebApp authentication verification
- Role-based access control
- Secure API authentication
- Protected financial operations
- Audit logging
- Environment-based secrets
- Ownership transfer confirmation

Initial owner Telegram ID:

5054139349

Ownership transfers require confirmation from
both the previous and new owner.

## Notifications

- Owner marketplace notifications
- Seller-specific order notifications
- Automatic retry for failed notifications
- Daily owner summary at 21:00
- Notification delivery tracking

## Infrastructure

- PostgreSQL database
- SQL database migrations
- External object storage
- Background job processing
- Development environment
- Staging environment
- Production environment
- Monitoring and health checks
- Automated backups

## Project Structure

```text
ibrohim-shop/
├── apps/
│   ├── api/
│   ├── mini-app/
│   ├── bot/
│   ├── admin/
│   ├── seller/
│   └── finance/
│
├── packages/
│   └── shared/
│       └── src/
│           ├── index.ts
│           └── money.ts
│
├── .env.example
├── .gitignore
├── ARCHITECTURE.md
├── DATABASE_SCHEMA.md
├── package.json
├── pnpm-workspace.yaml
├── tsconfig.json
└── README.md
