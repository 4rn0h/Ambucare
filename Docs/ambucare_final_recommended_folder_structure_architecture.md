# Ambucare: Final Recommended Folder Structure & Architecture Blueprint

**Document Version:** 2.0 (Final Architecture Review)  
**Date:** 5 November 2026  
**Stack:** Next.js (TypeScript) + FastAPI (Python) + PostgreSQL (PostGIS) + Redis / Celery  

---

# PART A: ARCHITECTURAL REVIEW & SUMMARY OF CHANGES

## A1. Executive Summary

The initial folder structure provided a clean layered starter template (`endpoints/`, `crud/`, `models/`, `schemas/`). However, for a complex healthcare logistics and patient escort platform, organizing code strictly by technical layers creates four critical operational risks:

1. **Lack of Domain Boundaries:** Crucial business rules (the trip state machine, consent validation, double-entry financial ledger, caregiver matching) have no distinct home, leading to bloated endpoint functions and leaky abstractions.
2. **Audience Collision:** A single Next.js app serving three distinct actors (Sponsors/Public, Ops Dispatchers, Field Caregivers) introduces security risks, excessive bundle sizes for field workers, and service-worker cache contamination.
3. **Type & Identity Drift:** Maintaining hand-written TypeScript interfaces alongside Pydantic schemas introduces runtime bugs. Dual authentication logic (NextAuth + FastAPI JWT) introduces session desynchronization.
4. **Omitted Domains:** Real-world compliance and operations require dedicated handling for patient consent, caregiver document verification, audit logging, incident/SOS escalations, and webhook processing.

---

## A2. Key Architectural Decisions

* **Modular Monolith for FastAPI:** Organize backend code by **business domain** (`modules/identity`, `modules/trips`, `modules/payments`) rather than technical layers. Each module encapsulates its own HTTP routes, Pydantic schemas, SQLAlchemy models, database repositories, and domain services.
* **OpenAPI Client Generation:** Enforce automated contract generation from FastAPI to `packages/api-client` in TypeScript. Retyping backend schemas on the frontend is strictly prohibited.
* **Decoupled Multi-App Frontend (Monorepo):** 
  * `apps/web`: Public marketing site, sponsor portal, and tokenized public tracking pages.
  * `apps/admin`: High-security dispatch and operations console running on an isolated subdomain with mandatory MFA.
  * `apps/caregiver`: Lightweight, offline-capable PWA optimized for low-bandwidth field environments.
* **FastAPI as Single Authority for Identity:** All authentication, OTP verification, and JWT issuing is handled directly by FastAPI. Next.js route handlers store tokens strictly in `httpOnly`, `Secure`, `SameSite` cookies.

---

# PART B: FINAL FOLDER STRUCTURE

Legend: **[P1]** = Build in Phase 1 (MVP Launch) | **[P2]** = Build in Phase 2 (Scale & Native Native App)

## B1. Monorepo Repository Root

```text
ambucare/
├── apps/
│   ├── web/                    # Sponsor portal + public marketing site + tracking   [P1]
│   ├── admin/                  # Ops & dispatch dashboard (isolated domain + MFA)  [P1]
│   ├── caregiver/              # Offline-capable Caregiver PWA                      [P1]
│   ├── caregiver-mobile/       # Expo native mobile app (background GPS)            [P2]
│   └── api/                    # FastAPI backend modular monolith                   [P1]
├── packages/
│   ├── api-client/             # GENERATED from FastAPI OpenAPI spec (never edit)   [P1]
│   ├── ui/                     # Shared design system components & primitives        [P1]
│   ├── offline/                # Offline sync engine, outbox, IndexedDB helpers     [P1]
│   ├── i18n/                   # English and Swahili message catalogs               [P1]
│   └── config/                 # Shared Tailwind, ESLint, and TypeScript configs    [P1]
├── infra/
│   ├── terraform/              # Infrastructure as Code (Cloud resources)
│   └── docker/                 # Production Dockerfiles and Nginx configs
├── docs/
│   ├── adr/                    # Architecture Decision Records
│   ├── architecture/           # Trip state machine & data flow diagrams
│   └── compliance/             # Data Protection Act (2019) compliance & DPIA docs
├── scripts/                    # Database seeding (synthetic data only) & helper scripts
├── .github/workflows/          # CI/CD: Linting, tests, OpenAPI drift detection
├── docker-compose.yml          # Postgres + PostGIS, Redis, API, Worker, Beat, Local Mocks
├── Makefile                    # Standard developer commands (`make dev`, `make test`, etc.)
└── README.md
```

---

## B2. Frontend App 1: `apps/web` (Sponsor Portal & Public Site)

```text
apps/web/
├── public/
├── src/
│   ├── app/
│   │   ├── (public)/                         # Public SEO-optimized pages
│   │   │   ├── page.tsx                      # Landing Page
│   │   │   ├── how-it-works/page.tsx
│   │   │   ├── pricing/page.tsx
│   │   │   └── legal/{privacy,terms}/page.tsx
│   │   ├── (auth)/                           # Authentication routes
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   └── verify-otp/page.tsx
│   │   ├── (sponsor)/                        # Protected Sponsor Dashboard (role: sponsor)
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── bookings/
│   │   │   │   ├── page.tsx                  # History & active trips
│   │   │   │   ├── new/page.tsx              # Multi-step booking wizard
│   │   │   │   └── [id]/page.tsx             # Booking details & live tracking
│   │   │   ├── patients/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── new/page.tsx
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── consent/page.tsx      # Patient consent management
│   │   │   ├── reports/page.tsx              # Clinical visit reports (consent-gated)
│   │   │   ├── payments/page.tsx             # Invoices, top-ups, and payment methods
│   │   │   └── settings/
│   │   │       ├── page.tsx
│   │   │       └── privacy/page.tsx          # Data subject privacy management
│   │   ├── t/[token]/page.tsx                # Tokenized public tracking link (WhatsApp/SMS)
│   │   ├── api/auth/                         # Next.js BFF handlers (Session cookies)
│   │   │   ├── session/route.ts
│   │   │   └── logout/route.ts
│   │   ├── global-error.tsx
│   │   ├── not-found.tsx
│   │   └── layout.tsx
│   ├── features/                             # Feature-first domain modules
│   │   ├── booking/                          # UI components, Zod schemas, wizard hooks
│   │   ├── patients/
│   │   ├── consent/
│   │   ├── tracking/
│   │   ├── payments/                         # Provider-agnostic payment hooks
│   │   └── reports/
│   ├── components/
│   │   └── shared/                           # Shared layout elements (Header, Footer, Modals)
│   ├── lib/
│   │   ├── api.ts                            # API client wrapper with session credentials
│   │   ├── query-client.ts                   # TanStack Query client configuration
│   │   ├── session.ts                        # Server-side cookie helpers
│   │   └── utils.ts                          # Formatting helpers
│   ├── store/                                # Zustand (UI & Wizard state ONLY)
│   ├── config/
│   └── middleware.ts                         # Role enforcement & security header injection
├── tests/
├── .env.example
├── next.config.mjs
└── package.json
```

---

## B3. Frontend Apps 2 & 3: `apps/admin` and `apps/caregiver`

```text
apps/admin/                                   # Admin Console (admin.ambucare.co.ke)
├── src/
│   ├── app/
│   │   ├── (auth)/login/page.tsx             # Mandatory MFA login flow
│   │   └── (console)/
│   │       ├── layout.tsx
│   │       ├── dispatch/page.tsx             # Dispatch map & caregiver assignment panel
│   │       ├── bookings/page.tsx
│   │       ├── caregivers/
│   │       │   ├── page.tsx                  # Roster & document expiry alerts
│   │       │   └── [id]/verification/page.tsx
│   │       ├── incidents/page.tsx            # Emergency SOS escalation console
│   │       ├── payments/
│   │       │   ├── page.tsx
│   │       │   └── reconciliation/page.tsx   # Payment gateway reconciliation
│   │       ├── pricing/page.tsx              # Dynamic pricing rules engine
│   │       ├── audit/page.tsx                # Immutable access log viewer
│   │       └── analytics/page.tsx
│   ├── features/                             # Admin feature logic
│   └── middleware.ts                         # Strict admin role & optional IP restrictions
```

```text
apps/caregiver/                               # Lightweight Caregiver PWA
├── public/
│   ├── manifest.webmanifest
│   └── sw.ts                                 # Scoped Service Worker (PWA cache)
├── src/
│   ├── app/
│   │   ├── (auth)/login/page.tsx
│   │   ├── onboarding/page.tsx               # Document uploads & verification
│   │   ├── trips/
│   │   │   ├── page.tsx                      # Assigned jobs list
│   │   │   └── [id]/
│   │   │       ├── page.tsx                  # 1-Tap trip checkpoint execution
│   │   │       └── log/page.tsx              # Visit logging (Vitals, notes, receipts)
│   │   ├── earnings/page.tsx                 # M-Pesa payout history
│   │   └── sos/page.tsx                      # One-tap panic trigger
│   ├── features/
│   └── lib/offline/                          # Outbox sync & IndexedDB storage logic
```

---

## B4. Backend Application: `apps/api` (FastAPI Modular Monolith)

```text
apps/api/
├── alembic/
│   ├── versions/
│   └── env.py                                # PostGIS & async-aware DB migrations
├── app/
│   ├── main.py                               # Application factory create_app()
│   ├── api/
│   │   └── v1/router.py                      # Aggregates feature routers
│   │
│   ├── core/                                 # Cross-cutting system infrastructure
│   │   ├── config.py                         # Pydantic BaseSettings
│   │   ├── security.py                       # Password hashing, JWT creation/rotation
│   │   ├── permissions.py                    # Authorization policy engine (RBAC + Consent)
│   │   ├── crypto.py                         # Field-level AES-256 envelope encryption
│   │   ├── rate_limit.py                     # Redis-backed rate limiter
│   │   ├── idempotency.py                    # Idempotency-Key handling dependency
│   │   ├── middleware.py                     # Request ID tracking & security headers
│   │   ├── logging.py                        # Structured JSON logger with PHI redactor
│   │   ├── exceptions.py                     # Problem Details (RFC 7807) handler
│   │   └── pagination.py
│   │
│   ├── db/
│   │   ├── base.py                           # SQLAlchemy declarative base
│   │   ├── session.py                        # Async SQLAlchemy session management
│   │   ├── types.py                          # Custom types (EncryptedString, Money)
│   │   └── mixins.py                         # Timestamps, UUID PKs, Soft-delete mixins
│   │
│   ├── modules/                              # Business Domain Modules
│   │   ├── identity/                         # Auth, Users, OTP, MFA, Sessions
│   │   ├── patients/                         # Patient profiles & medical metadata
│   │   ├── consent/                          # Patient consent grants & revocations
│   │   ├── caregivers/                       # Caregiver profiles, documents, verification
│   │   ├── bookings/                         # Commercial booking requests & quotes
│   │   ├── pricing/                          # Dynamic pricing rules & FX lock engine
│   │   ├── dispatch/                         # Caregiver matching algorithms
│   │   ├── trips/                            # Trip state machine & append-only events
│   │   ├── tracking/                         # GPS ingest, PostGIS logs, WebSockets/SSE
│   │   ├── clinical/                         # Visit reports, vitals, prescriptions
│   │   ├── payments/                         # Double-entry ledger, intents, payouts
│   │   ├── notifications/                    # Multi-channel notification router
│   │   ├── incidents/                        # SOS alerts & incident management
│   │   ├── facilities/                       # Hospitals, clinics, geofence definitions
│   │   ├── audit/                            # Immutable system access logs
│   │   └── reporting/                        # Analytical queries & reporting views
│   │   # Structure per module:
│   │   # ├── router.py      # HTTP routes only
│   │   # ├── schemas.py     # Pydantic models
│   │   # ├── models.py      # SQLAlchemy entities
│   │   # ├── repository.py  # Database queries
│   │   # ├── service.py     # Business logic
│   │   # ├── events.py      # Domain events
│   │   # └── deps.py        # Module dependencies
│   │
│   ├── integrations/                         # External Third-Party Adapters
│   │   ├── payments/
│   │   │   ├── base.py                       # Abstract PaymentProvider interface
│   │   │   ├── mpesa_daraja.py               # Safaricom Daraja STK Push & B2C
│   │   │   ├── paystack.py
│   │   │   ├── flutterwave.py
│   │   │   └── stripe.py
│   │   ├── messaging/
│   │   │   ├── whatsapp.py                   # Meta Business API client
│   │   │   └── sms_africastalking.py         # Africa's Talking SMS client
│   │   ├── maps/                             # Geocoding & route computation
│   │   └── storage/                          # S3-compatible encrypted object store
│   │
│   ├── webhooks/                             # Unauthenticated webhook endpoints
│   │   ├── mpesa.py                          # Daraja STK & B2C callbacks
│   │   ├── payment_gateway.py
│   │   └── whatsapp.py
│   │
│   ├── events/                               # Event Bus & Outbox Pattern
│   │   ├── outbox.py                         # Transactional outbox pattern
│   │   └── bus.py                            # In-process event dispatcher
│   │
│   └── workers/                              # Background Task Queue (Celery / ARQ)
│       ├── app.py
│       ├── schedules.py                      # Scheduled jobs (Reconciliation, retention)
│       └── tasks/
│           ├── notifications.py
│           ├── payments_reconcile.py
│           ├── webhook_processing.py
│           └── retention.py
│
├── tests/
│   ├── unit/                                 # State machine, ledger math, pricing
│   ├── integration/                          # API endpoints & authorization tests
│   ├── contract/                             # Mocked provider integration tests
│   ├── e2e/                                  # Full trip life-cycle integration tests
│   └── factories/                            # FactoryBoy test data generators
├── scripts/
│   ├── export_openapi.py                     # OpenAPI JSON exporter for frontend build
│   └── seed_dev.py                           # Synthetic development seeder
├── pyproject.toml                            # Single dependency config (uv / Poetry)
├── Dockerfile                                # Multi-stage production container setup
└── .env.example
```

---

# PART C: ARCHITECTURAL ENFORCEMENT RULES

To maintain code quality and prevent technical debt, these rules must be enforced automatically in CI:

1. **Thin Controller Layer:** Endpoint routes (`router.py`) must only validate request bodies, pass control to the domain service (`service.py`), and return Pydantic schemas. Database operations or business logic in router files are forbidden.
2. **Strict DB Isolation:** Database queries must reside strictly inside `repository.py`. No raw SQL or ORM queries are allowed inside controllers or external services.
3. **Module Boundaries:** A module must never directly import models or database repositories from another module. Inter-module communication must occur via domain services or domain events.
4. **Zero Hand-Written API Contracts:** Frontend applications must never hand-code API request/response types. All TypeScript API types must be generated automatically via `packages/api-client` using the exported OpenAPI specification.
5. **Transactional Outbox Pattern:** All state changes and their corresponding event notifications (e.g., M-Pesa payment confirmed $\rightarrow$ send WhatsApp update) must be committed in the same database transaction via an outbox table to prevent state drift.
6. **Double-Entry Financial Ledger:** Financial transactions must be recorded as double-entry ledger items in integer minor units (e.g., cents or cents equivalent in KSh). Transaction modification without an auditing adjustment entry is strictly prohibited.
7. **Strict PHI Protection:** Personal Health Information (PHI) must be encrypted at rest using field-level encryption. PHI must never appear in application logs, error traces, or test environments.