# Ambucare: Folder Structure Review and Updated Guide

**Document reviewed:** *Technical Folder Structure & Architecture Blueprint* (Next.js + FastAPI)
**Date:** 5 November 2026
**Companion to:** the earlier architecture review (consent, ledger, state machine, security and roadmap findings carry over and are referenced here)

This file has two parts:

- **Part A:** the review (what is good, what to change, and why)
- **Part B:** the updated folder structure, integration map, and the rules that keep it healthy

---

# PART A: REVIEW

## A1. Summary

The structure is clean, readable and follows a convention many FastAPI and Next.js developers will recognize. It is a good scaffold for a CRUD application. For Ambucare it has four structural weaknesses:

1. **It is organized by technical layer** (`endpoints/`, `crud/`, `models/`, `schemas/`) rather than by business domain. Ambucare's hard parts (trip state machine, consent, ledger, matching) have **no home** in this layout, so they will leak into endpoints and CRUD files.
2. **Three very different audiences share one Next.js app** (public/sponsor, ops admin, caregiver PWA). That mixes security postures, bundle weight and service-worker scope.
3. **Two sources of truth for identity and types** (NextAuth plus FastAPI JWT; hand-written TypeScript types plus Pydantic schemas). Both drift over time.
4. **Domains from the earlier review are missing entirely:** consent, caregiver verification, ledger, audit, incidents/SOS, webhooks, pricing, documents, facilities.

Nothing needs to be thrown away. Most of your files move into domain modules (see the migration table in B6).

### A note on the stack change

The first blueprint used NestJS (TypeScript). This guide uses **FastAPI (Python)**. That is a perfectly good choice: strong typing via Pydantic v2, automatic OpenAPI, async I/O, and a better path to analytics or ML later. The trade-off is that you lose shared TypeScript types between client and server. The fix is **OpenAPI code generation** (see A3.3), which this update builds in.

---

## A2. What the Structure Gets Right

- **Clear separation of frontend and API** with `/api/v1` versioning from day one.
- **Alembic** for migrations and **SQLAlchemy async** for the data layer.
- **Pydantic Settings** for configuration, `.env.example`, Dockerfile and docker-compose.
- **A dedicated `services/` folder for third-party clients**. The instinct is right (it becomes `integrations/` below).
- **Celery plus Redis** for background work. Needed for notifications and payment verification.
- **A tests folder** and a **feature-to-file integration map**. The map is a good habit worth keeping and extending.
- **Route groups in the App Router** for auth and dashboard.

---

## A3. Frontend Findings

### A3.1 Three audiences in one app (High)

**Original:** `(dashboard)`, `admin/` and `caregiver/` sit together in one Next.js app.

**Problems**
- **Security:** the admin panel (dispatch, verification, revenue) shares a deployment, cookies and bundle with the public site. A bug or XSS on the marketing side then sits beside privileged functionality.
- **Service-worker scope:** a caregiver PWA needs a service worker and offline cache. If it is scoped to the whole origin it can cache sponsor or admin pages, which is a privacy problem on shared or lost phones.
- **Bundle and performance:** caregivers on budget Android phones and metered data download code for pages they never use.
- **Release cadence:** you will ship caregiver fixes (field issues) far more often than admin features.

**Change:** a small **monorepo** with three frontends (`web`, `admin`, `caregiver`) sharing packages for UI, the API client and config. Admin goes on its own subdomain with MFA and optional IP allow-listing.

**Fallback for a very small team:** start with one Next.js app but keep the three audiences as isolated route groups `(sponsor)`, `(admin)`, `(caregiver)` with separate layouts and `middleware.ts` enforcement. Keep feature code self-contained so splitting later is a move, not a rewrite.

> **Caregiver app direction:** your PWA is a reasonable **Phase 1** choice. The earlier review recommends moving to a native Expo app in Phase 2 because background GPS on PWAs (especially iOS) is unreliable. The structure below leaves a slot for it (`apps/caregiver-mobile`) and keeps the offline logic in a shared package so it can be reused.

### A3.2 Two auth systems (High)

**Original:** NextAuth in `api/auth/[...nextauth]` plus FastAPI JWT in `core/security.py`, plus `useAuthStore` in Zustand.

**Problems:** two places decide who a user is; tokens in client state (e.g. persisted Zustand) are exposed to XSS; session expiry, refresh and logout can disagree between layers.

**Change:**
- **FastAPI is the identity authority** (issues short-lived access tokens and rotating refresh tokens, handles OTP and MFA).
- Next.js holds the session in an **httpOnly, Secure, SameSite cookie** set by server-side route handlers (or Auth.js with a Credentials provider that simply calls FastAPI and stores the result in the encrypted session cookie).
- **Never persist tokens in `localStorage` or Zustand.** Zustand holds UI state only.
- `middleware.ts` guards routes by role; the API still re-checks everything. Frontend guards are UX, not security.
- MFA is mandatory for admin accounts.

### A3.3 Hand-written types and API services (High)

**Original:** `types/*.d.ts`, `services/*.service.ts`, `lib/api-client.ts` written by hand.

**Problem:** the backend already defines the contract in Pydantic. Retyping it guarantees drift, and drift in booking or payment shapes becomes production bugs.

**Change:** export the OpenAPI spec from FastAPI in CI and **generate** a typed client (e.g. `openapi-typescript` plus `openapi-fetch`, or `orval`) into `packages/api-client`. Delete hand-written request and response types. CI fails if the generated client is out of date.

### A3.4 Organized by file type, not feature (Medium)

`components/`, `hooks/`, `services/`, `store/`, `types/` scatter one feature across five folders. The integration map even points to `components/dashboard/ClinicalLogForm.tsx`, a file that **does not exist** in the tree, and places a *caregiver* action inside *sponsor* dashboard components.

**Change:** a `features/` folder where each feature owns its components, hooks, schemas and API wiring. Only genuinely shared primitives stay in `components/ui`.

### A3.5 Server state vs UI state (Medium)

Zustand stores for auth and booking will end up caching server data by hand. Use **TanStack Query** for server state (bookings, trips, polling payment status) and keep **Zustand only for UI and wizard state** (the multi-step booking form). Use **react-hook-form + Zod** for forms.

### A3.6 Payment hook naming and provider coupling (Medium)

`useMpesaPayment.ts` bakes one provider into the UI. Diaspora card payments, and any later gateway, would need parallel hooks. Use a provider-agnostic `usePayment` and let the API return the next action (STK prompt, hosted-checkout redirect). The earlier review explains why Stripe is not a clean fit for a Kenyan entity; the structure now treats the gateway as pluggable.

### A3.7 Live tracking transport (Medium)

Next.js route handlers do not proxy WebSockets well. Connect the browser **directly** to the API's WebSocket or SSE endpoint using a **short-lived, single-purpose connection token** obtained from the API. Do not route location streams through the Next.js BFF.

### A3.8 Missing screens and capabilities (High)

| Missing | Why it matters |
|---------|----------------|
| `middleware.ts` (role and route guards) | Enforcement point for the three audiences |
| **Consent management** under `patients/[id]/consent` | Sponsors must not see clinical data without patient consent |
| **Tokenized public tracking page** `/t/[token]` | Target of WhatsApp/SMS links, so messages carry no health details |
| Settings and privacy (export or delete my data) | Data subject rights under the Data Protection Act |
| Payments and invoices pages | Sponsors need receipts, top-ups and refunds |
| Admin: **incidents/SOS console**, **payments and reconciliation**, **audit log viewer**, **pricing**, **bookings** | Core operations and compliance |
| Caregiver: **onboarding and document upload**, **earnings**, **SOS button** | Verification and payout flows |
| **i18n** (English and Swahili) | Language is already a matching criterion |
| **Offline layer** (service worker plus IndexedDB outbox) | Required for caregivers in low-signal hospitals |
| `loading.tsx`, `error.tsx`, `not-found.tsx` | Resilience and UX |
| Test setup (Vitest, Playwright) and error monitoring with PHI scrubbing | Quality and safe observability |

### A3.9 Smaller points

- `(auth)/verify-otp` is labeled "Caregiver OTP", but the flow is not caregiver-specific. Make OTP part of the shared login and MFA flow.
- `admin/` and `caregiver/` are not route groups (no parentheses), so they appear in URLs. This is fine and intentional, but the comments call them "Route Group". Be consistent.
- `.d.ts` files for app types are unusual; once types are generated, hand types go away.
- Map provider is unspecified (Google Maps, Mapbox, or Leaflet with OpenStreetMap). Decide early; cost and Kenya coverage differ.

---

## A4. Backend Findings

### A4.1 Layered structure has no home for business logic (Critical)

**Original:** `endpoints/` + `crud/` + `models/` + `schemas/` + `services/` (third-party only).

**Problem:** this is the standard starter layout. As soon as you add the trip state machine, pricing, consent checks and ledger posting, those rules have nowhere to live except endpoint functions or CRUD helpers. Endpoints become fat, CRUD becomes "business logic with SQL," and tests need the whole stack.

**Change:** a **modular monolith organized by domain**. Each domain module has the same internal shape:

```text
modules/<domain>/
├── router.py        # HTTP layer only: parse, authorize, call service, return
├── schemas.py       # Pydantic request/response models
├── models.py        # SQLAlchemy tables for this domain
├── repository.py    # DB access only (replaces crud_*.py)
├── service.py       # Business rules and orchestration
├── events.py        # Domain events this module emits or consumes
└── deps.py          # FastAPI dependencies specific to the domain
```

Rules about who may import whom are in B5. This is not microservices. It is one deployable with enforced internal boundaries, matching the earlier review's "modular monolith" recommendation.

### A4.2 Missing domains (Critical)

The original has only users, patients, bookings, clinical logs and payments. From the earlier review, add:

| New module | Purpose |
|-----------|---------|
| `consent` | Who may see what about which patient; proxy and guardian consent; revocation |
| `caregivers` | Profiles, verification, documents with expiry, availability |
| `pricing` | Quotes, base plus overage, FX lock at quote time |
| `trips` | **State machine** and append-only trip events (separate from the commercial booking) |
| `tracking` | High-volume location ingest, geofencing, WebSocket fan-out |
| `payments` | Ledger, payment intents, refunds, payouts, reconciliation |
| `notifications` | Templates, preferences, opt-in, channel selection and fallback |
| `incidents` | SOS and incident workflow with escalation |
| `facilities` | Hospitals, labs, pharmacies, geofences |
| `audit` | Immutable access and change log |

### A4.3 `booking.py` and `user.py` do too much (High)

- **Booking vs Trip.** "Trip Records & Checkpoints" mixes the *commercial request* (what was ordered, price, payment) with *execution* (what actually happened, when, where). Split into `Booking` and `Trip`, with `TripEvent` as an append-only table. Notifications, ledger entries and dashboards then subscribe to events.
- **User vs profiles.** One `user.py` holding sponsors, caregivers and admins is fine for credentials, but caregiver-specific data (licences, verification status, payout details) and sponsor-specific data belong in separate profile tables.

### A4.4 Payments design (Critical)

**Original:** `payments_mpesa.py` and `payments_stripe.py` as endpoints, `payment.py` as "Transaction Audits", plus one client file per provider.

**Problems**
- Provider-specific endpoints hard-wire the gateway choice (the earlier review recommends Paystack or Flutterwave alongside Daraja, and treats Stripe as conditional on eligibility).
- A "transaction audit" table is not a **ledger**. You need double-entry accounting for sponsor payments, platform fees, caregiver payables, refunds and FX.
- Webhooks and authenticated API routes share a router, but they have opposite trust models.

**Change**
- A `PaymentProvider` interface in `integrations/payments/` with one adapter per provider (Daraja, Paystack, Flutterwave, Stripe if eligible).
- A `payments` module owning the **ledger** (integer minor units plus currency code), idempotency, refunds, payouts and reconciliation.
- A separate **`webhooks/`** package: unauthenticated by design, **signature or secret verified**, raw event persisted to a `webhook_events` table, acknowledged immediately, then processed by a worker. Callbacks can be duplicated, delayed or lost, so a scheduled **reconciliation task** polls provider status for anything still pending.

### A4.5 Background jobs and async (High)

**Original:** SQLAlchemy **async** plus **Celery**.

**Problem:** Celery does not natively run `async def` tasks. Teams commonly hit event-loop and session-sharing bugs when workers reuse async SQLAlchemy sessions.

**Options (pick one deliberately):**
- **Celery with a separate synchronous session factory** for workers. Battle-tested, rich scheduling with Celery Beat. Recommended if the team knows it.
- **An async-native queue** (ARQ or Taskiq) so workers can reuse async code directly.

Whichever you choose: tasks must be **idempotent**, use an **outbox table** (write the event in the same DB transaction as the state change, relay it afterward) and run scheduled jobs for reconciliation, verification-expiry checks and location retention.

### A4.6 Security and privacy plumbing (Critical)

The structure has `security.py` for hashing, JWT and RBAC. Needed in addition:

- `core/permissions.py`: a **policy layer** with relationship rules, not only roles ("this caregiver is assigned to this trip", "this sponsor holds consent for this scope").
- `core/crypto.py` plus a SQLAlchemy `EncryptedString` type for **field-level encryption** (envelope encryption with a KMS) on diagnoses, medications, notes and ID numbers.
- `audit` module and middleware writing an **immutable access log** for patient data.
- `core/rate_limit.py` (OTP throttling and brute-force protection, Redis-backed), request-ID and security-headers middleware, and structured **PHI-free logging**.
- `core/idempotency.py`: an `Idempotency-Key` dependency for payment and state-changing endpoints.
- Short-lived access tokens with **refresh token rotation** and revocation, plus device binding for caregivers.

### A4.7 Location data (Medium)

`tracking.py` handles "Checkpoint Updates & GPS Coordinates". Checkpoints are a trip-lifecycle concern; **GPS pings are a high-volume data stream**. Separate them:

- `trips`: low-volume, validated state transitions.
- `tracking`: batched location ingest, PostGIS storage (GeoAlchemy2), **time-partitioned** table, latest position cached in Redis (GEO), retention job, WebSocket publishing via Redis pub/sub.

### A4.8 Tooling and repo hygiene (Medium)

- **`pyproject.toml` and `requirements.txt` both exist.** Pick one source of truth with a lockfile (uv or Poetry). Delete `requirements.txt` or generate it.
- Add **Ruff** (lint/format), **mypy** or pyright, and **pre-commit**.
- `main.py` should expose a **`create_app()` factory**, which makes testing and worker reuse easier.
- docker-compose should include **Postgres with PostGIS**, Redis, API, worker, beat and a mail/SMS sandbox; Dockerfile should be multi-stage and run as non-root.
- Add CI (lint, type-check, tests, OpenAPI export and client-drift check, dependency and secret scanning).
- Add `docs/adr/` (architecture decision records) so decisions such as "FastAPI over NestJS" and "Celery vs ARQ" are written down.

### A4.9 Testing (Medium)

Add `contract/` tests for payment and messaging providers (recorded fixtures or mocked HTTP), a **state-machine test suite** (valid and invalid transitions), **authorization tests** (consent and assignment rules), and factory-based fixtures. Keep unit tests close to the module they cover.

---

## A5. Repository Strategy

You described two repositories. That works, but with a generated API client it creates friction (publishing and versioning the spec across repos).

**Recommendation:** a **single monorepo** for a small team. A shared pipeline can regenerate the client, run both test suites, and keep a single changelog. Python and JavaScript coexist fine with top-level folders and a Makefile; you do not need heavy build tooling on day one.

If you keep two repos, publish the OpenAPI spec as a versioned artifact and generate the client from that version in the frontend CI.

---

# PART B: UPDATED STRUCTURE

Legend: **[P1]** = build in Phase 1 (ops-led MVP), **[P2]** = Phase 2 (native caregiver app and scale). Do not create P2 folders until you need them, because empty architecture is its own cost.

## B1. Repository Layout

```text
ambucare/
├── apps/
│   ├── web/                    # Sponsor portal + public site + tokenized tracking page   [P1]
│   ├── admin/                  # Ops & dispatch dashboard (own subdomain, MFA)            [P1]
│   ├── caregiver/              # Lightweight offline-capable PWA                          [P1]
│   ├── caregiver-mobile/       # Expo native app (background GPS, encrypted local DB)     [P2]
│   └── api/                    # FastAPI backend (modular monolith)                       [P1]
├── packages/
│   ├── api-client/             # GENERATED from OpenAPI (never hand-edit)                 [P1]
│   ├── ui/                     # Shared primitives (buttons, dialogs, form fields)        [P1]
│   ├── offline/                # Outbox queue, sync, local store (PWA now, RN later)      [P1]
│   ├── i18n/                   # en / sw message catalogs                                 [P1]
│   └── config/                 # Shared eslint, tsconfig, tailwind presets                [P1]
├── infra/
│   ├── terraform/              # Cloud infra as code (single cloud, regional)
│   └── docker/                 # Shared Dockerfiles, nginx, local-dev configs
├── docs/
│   ├── adr/                    # Architecture decision records
│   ├── architecture/           # Diagrams, data model, trip state machine
│   ├── compliance/             # DPIA, consent text, retention schedule, breach runbook
│   └── runbooks/               # SOS handling, payment reconciliation, on-call
├── scripts/                    # Dev seed data (synthetic only), release helpers
├── .github/workflows/          # CI: lint, typecheck, test, OpenAPI drift check, scans
├── docker-compose.yml          # Postgres+PostGIS, Redis, api, worker, beat, mocks
├── Makefile                    # make dev | test | lint | gen-client | migrate
└── README.md
```

---

## B2. Frontend: `apps/web` (Sponsor Portal and Public Site)

```text
apps/web/
├── public/
├── src/
│   ├── app/
│   │   ├── (public)/                         # Marketing, SEO-optimized
│   │   │   ├── page.tsx                      # Landing page
│   │   │   ├── how-it-works/page.tsx
│   │   │   ├── pricing/page.tsx
│   │   │   └── legal/{privacy,terms}/page.tsx
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx                # Password + OTP step-up (shared flow)
│   │   │   ├── register/page.tsx
│   │   │   └── verify-otp/page.tsx
│   │   ├── (sponsor)/                        # Protected by middleware.ts (role: sponsor)
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── bookings/
│   │   │   │   ├── page.tsx                  # History & active trips
│   │   │   │   ├── new/page.tsx              # Multi-step booking wizard
│   │   │   │   └── [id]/page.tsx             # Detail, timeline, live map
│   │   │   ├── patients/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── new/page.tsx
│   │   │   │   └── [id]/
│   │   │   │       ├── page.tsx
│   │   │   │       └── consent/page.tsx      # Grant / narrow / revoke sponsor access
│   │   │   ├── reports/page.tsx              # Clinical summaries (consent-gated)
│   │   │   ├── payments/page.tsx             # Receipts, top-ups, refunds
│   │   │   └── settings/
│   │   │       ├── page.tsx
│   │   │       └── privacy/page.tsx          # Export / delete my data
│   │   ├── t/[token]/page.tsx                # Tokenized public tracking link (WhatsApp/SMS)
│   │   ├── api/auth/                         # BFF route handlers: session cookie only
│   │   │   ├── session/route.ts
│   │   │   └── logout/route.ts
│   │   ├── global-error.tsx
│   │   ├── not-found.tsx
│   │   └── layout.tsx
│   ├── features/                             # Feature-first: each owns its UI + logic
│   │   ├── booking/        { components/, hooks/, schemas.ts }   # Zod schemas, wizard state
│   │   ├── patients/       { components/, hooks/, schemas.ts }
│   │   ├── consent/        { components/, hooks/ }
│   │   ├── tracking/       { components/, hooks/useLiveTracking.ts }
│   │   ├── payments/       { components/, hooks/usePayment.ts }  # provider-agnostic
│   │   └── reports/        { components/, hooks/ }
│   ├── components/
│   │   └── shared/                           # Header, Footer, Sidebar, Modals (cross-feature)
│   ├── lib/
│   │   ├── api.ts                            # Wraps packages/api-client with cookie/session
│   │   ├── query-client.ts                   # TanStack Query setup
│   │   ├── session.ts                        # Server-side session helpers
│   │   └── utils.ts                          # Currency, date, phone formatting
│   ├── store/                                # Zustand: UI state ONLY (wizard, modals)
│   ├── config/
│   └── middleware.ts                         # Role & route guards, locale, security headers
├── tests/                                    # Vitest (unit) + Playwright (e2e)
├── .env.example
├── next.config.mjs
└── package.json
```

## B3. Frontend: `apps/admin` and `apps/caregiver`

```text
apps/admin/                                   # Separate deploy: admin.ambucare.example
├── src/
│   ├── app/
│   │   ├── (auth)/login/page.tsx             # MFA mandatory
│   │   └── (console)/
│   │       ├── layout.tsx
│   │       ├── dispatch/page.tsx             # Live map + matching panel
│   │       ├── bookings/page.tsx
│   │       ├── caregivers/
│   │       │   ├── page.tsx                  # Roster, status, expiry flags
│   │       │   └── [id]/verification/page.tsx
│   │       ├── incidents/page.tsx            # SOS console + escalation status
│   │       ├── payments/
│   │       │   ├── page.tsx                  # Payments, refunds, payouts
│   │       │   └── reconciliation/page.tsx
│   │       ├── pricing/page.tsx
│   │       ├── audit/page.tsx                # Access log viewer
│   │       └── analytics/page.tsx
│   ├── features/                             # dispatch/, verification/, incidents/, ...
│   └── middleware.ts                         # Admin-only, session timeout, optional IP allow-list
```

```text
apps/caregiver/                               # Lean PWA: small bundle, own service-worker scope
├── public/
│   ├── manifest.webmanifest
│   └── sw.ts                                 # Scope limited to this app only
├── src/
│   ├── app/
│   │   ├── (auth)/login/page.tsx
│   │   ├── onboarding/page.tsx               # Documents, ID, training records
│   │   ├── trips/
│   │   │   ├── page.tsx                      # Assigned jobs
│   │   │   └── [id]/
│   │   │       ├── page.tsx                  # One-tap checkpoint buttons
│   │   │       └── log/page.tsx              # Visit log: receipts, notes, audio
│   │   ├── earnings/page.tsx
│   │   └── sos/page.tsx
│   ├── features/                             # checkpoint/, visit-log/, sos/
│   └── lib/offline/                          # Wires packages/offline (IndexedDB outbox, sync)
```

---

## B4. Backend: `apps/api` (FastAPI Modular Monolith)

```text
apps/api/
├── alembic/
│   ├── versions/
│   └── env.py                                # Naming conventions; PostGIS-aware autogenerate
├── app/
│   ├── main.py                               # create_app() factory, middleware, router mount
│   ├── api/
│   │   └── v1/router.py                      # Aggregates module routers only
│   │
│   ├── core/                                 # Cross-cutting, no business rules
│   │   ├── config.py                         # Pydantic Settings
│   │   ├── security.py                       # Hashing, JWT, refresh rotation
│   │   ├── permissions.py                    # Policy layer: role + relationship + consent
│   │   ├── crypto.py                         # Envelope encryption / KMS client
│   │   ├── rate_limit.py                     # Redis-backed throttling (OTP, login)
│   │   ├── idempotency.py                    # Idempotency-Key dependency
│   │   ├── middleware.py                     # Request ID, security headers, audit hook
│   │   ├── logging.py                        # Structured, PHI-scrubbed
│   │   ├── exceptions.py                     # Problem-details style error format
│   │   └── pagination.py
│   │
│   ├── db/
│   │   ├── base.py                           # Declarative base + model registry import
│   │   ├── session.py                        # Async engine/session (API) + sync factory (workers)
│   │   ├── types.py                          # EncryptedString, Money (minor units + currency)
│   │   └── mixins.py                         # Timestamps, soft delete, UUID pk
│   │
│   ├── modules/                              # One folder per business domain
│   │   ├── identity/        # users, auth, OTP, MFA, sessions
│   │   ├── patients/        # patient profile, medical profile
│   │   ├── consent/         # consent grants, proxy/guardian authority, revocation
│   │   ├── caregivers/      # profile, verification, documents + expiry, availability
│   │   ├── bookings/        # commercial request, quote acceptance
│   │   ├── pricing/         # quotes, overage rules, FX lock
│   │   ├── dispatch/        # matching engine, assignment
│   │   ├── trips/           # state_machine.py, trip + trip_events (append-only)
│   │   ├── tracking/        # location ingest, geofence, ws.py (WebSocket/SSE)
│   │   ├── clinical/        # visit logs, vitals, prescriptions, documents (encrypted)
│   │   ├── payments/        # ledger, intents, refunds, payouts, reconciliation
│   │   ├── notifications/   # templates, opt-in, channel routing + fallback
│   │   ├── incidents/       # SOS, incident reports, escalation policy
│   │   ├── facilities/      # hospitals, labs, pharmacies, geofences
│   │   ├── audit/           # immutable access/change log
│   │   └── reporting/       # admin analytics queries (read-only)
│   │       # each module: router.py schemas.py models.py repository.py service.py events.py deps.py
│   │
│   ├── integrations/                         # External systems behind interfaces
│   │   ├── payments/
│   │   │   ├── base.py                       # PaymentProvider protocol
│   │   │   ├── mpesa_daraja.py               # STK Push, B2C, status query
│   │   │   ├── paystack.py
│   │   │   ├── flutterwave.py
│   │   │   └── stripe.py                     # Only if eligibility is confirmed
│   │   ├── messaging/
│   │   │   ├── whatsapp.py                   # Template sends, opt-in handling
│   │   │   └── sms_africastalking.py         # Fallback channel
│   │   ├── maps/                             # Geocoding, routing, ETA
│   │   └── storage/                          # Object storage, signed URLs, malware scan
│   │
│   ├── webhooks/                             # Unauthenticated by design; verify -> persist -> enqueue
│   │   ├── mpesa.py
│   │   ├── payment_gateway.py
│   │   └── whatsapp.py
│   │
│   ├── events/                               # Transactional outbox + in-process event bus
│   │   ├── outbox.py
│   │   └── bus.py
│   │
│   └── workers/                              # Celery (sync sessions) or ARQ/Taskiq (async)
│       ├── app.py
│       ├── schedules.py                      # Reconciliation, expiry checks, retention purge
│       └── tasks/
│           ├── notifications.py
│           ├── payments_reconcile.py
│           ├── webhook_processing.py
│           └── retention.py
│
├── tests/
│   ├── unit/                                 # State machine, pricing, ledger math
│   ├── integration/                          # DB + authorization (consent, assignment)
│   ├── contract/                             # Provider adapters with recorded fixtures
│   ├── e2e/                                  # Booking -> payment -> trip -> settlement
│   ├── factories/
│   └── conftest.py
├── scripts/
│   ├── export_openapi.py                     # Feeds packages/api-client generation
│   └── seed_dev.py                           # Synthetic data only
├── pyproject.toml                            # Single dependency source + lockfile (uv/Poetry)
├── Dockerfile                                # Multi-stage, non-root
└── .env.example
```

### Key tables per module

| Module | Core tables |
|--------|-------------|
| identity | `users`, `credentials`, `sessions`, `otp_challenges`, `mfa_factors` |
| patients | `patients`, `medical_profiles` (encrypted fields) |
| consent | `consents` (patient, sponsor, scope, granted_by, basis, revoked_at) |
| caregivers | `caregiver_profiles`, `verifications`, `caregiver_documents` (with `expires_at`) |
| bookings / pricing | `bookings`, `quotes`, `pricing_rules` |
| trips | `trips`, `trip_events` (append-only; actor, device time, server time, GPS fix) |
| tracking | `location_pings` (PostGIS, time-partitioned), geofence definitions |
| clinical | `visit_logs`, `prescriptions`, `documents` |
| payments | `ledger_accounts`, `ledger_entries`, `payment_intents`, `refunds`, `payouts`, `webhook_events` |
| notifications | `notification_templates`, `notification_log`, `channel_opt_ins` |
| incidents | `incidents`, `escalations` |
| audit | `audit_log` (append-only) |
| shared | `outbox_events`, `idempotency_keys` |

---

## B5. Rules That Keep the Structure Healthy

These are the guardrails that stop a modular monolith from turning into a tangle. Enforce them with **import-linter** (or similar) in CI.

1. **Routers are thin.** Parse input, authorize, call a service, return a schema. No business rules, no SQL.
2. **Services hold business rules.** They orchestrate repositories, integrations and events.
3. **Repositories touch the database only.** No HTTP calls, no business decisions.
4. **Modules talk through services and events.** A module never imports another module's `models.py` or `repository.py`. If `bookings` needs trip data, it calls the `trips` service or listens to a trip event.
5. **Integrations are called only from services or workers**, never from routers.
6. **Webhook handlers do three things:** verify authenticity, persist the raw event, enqueue processing. Nothing else.
7. **State changes and their events are committed together** (outbox), so "trip updated" and "WhatsApp sent" never drift.
8. **Every consent-gated read goes through `core/permissions.py`.** Never an inline role check.
9. **No PHI in logs, errors, analytics or test data.** Use synthetic seed data outside production.
10. **Frontend never hand-writes API types.** Regenerate the client; CI fails on drift.
11. **Frontend guards are convenience.** The API re-authorizes every request.
12. **Idempotency for anything that moves money or changes trip state.**

---

## B6. Migration Map: Old Structure to New

| Original | Becomes |
|----------|---------|
| `app/api/v1/endpoints/auth.py` | `modules/identity/router.py` + `service.py` |
| `endpoints/users.py` | `modules/identity/` (users) and `modules/patients/` (patients) |
| `endpoints/bookings.py` | `modules/bookings/router.py` (+ `pricing/`) |
| `endpoints/tracking.py` | Split: `modules/trips/` (checkpoints, state machine) and `modules/tracking/` (GPS ingest, WebSocket) |
| `endpoints/clinical_logs.py` | `modules/clinical/router.py` |
| `endpoints/payments_mpesa.py`, `payments_stripe.py` | `modules/payments/router.py` (provider-agnostic) + `webhooks/` for callbacks |
| `endpoints/dispatch.py` | `modules/dispatch/router.py` |
| `crud/crud_*.py` | Each module's `repository.py` |
| `models/*.py` | Each module's `models.py` (booking split into booking + trip + trip_events) |
| `schemas/*.py` | Each module's `schemas.py` |
| `services/mpesa_daraja.py`, `stripe_client.py` | `integrations/payments/*` behind `PaymentProvider` |
| `services/sms_africastalking.py`, `whatsapp_client.py` | `integrations/messaging/*` |
| `tasks/*` | `workers/tasks/*` (+ `schedules.py`) |
| `core/security.py` | `core/security.py` + `core/permissions.py` |
| Frontend `services/*`, `types/*` | Deleted; replaced by `packages/api-client` (generated) |
| Frontend `components/booking`, `tracking`, `dashboard` | `features/<name>/components` |
| Frontend `hooks/*` | `features/<name>/hooks` |
| Frontend `app/caregiver/*` | `apps/caregiver` (separate PWA) |
| Frontend `app/admin/*` | `apps/admin` (separate deploy) |
| `store/useAuthStore.ts` | Removed; auth lives in the httpOnly session cookie |

---

## B7. Updated Integration Map

| Feature | Frontend location | API module / endpoint | Key tables |
|---------|-------------------|------------------------|------------|
| **Register / login / OTP / MFA** | `apps/web/src/app/(auth)/*`, `apps/admin/.../(auth)` | `modules/identity` | `users`, `sessions`, `otp_challenges`, `mfa_factors` |
| **Patient setup** | `apps/web/.../(sponsor)/patients/new` | `modules/patients` | `patients`, `medical_profiles` |
| **Consent management** | `apps/web/.../patients/[id]/consent` | `modules/consent` | `consents` |
| **Booking creation and quote** | `apps/web/.../bookings/new` | `modules/bookings`, `modules/pricing` | `bookings`, `quotes` |
| **Payment (M-Pesa / card)** | `features/payments/hooks/usePayment.ts` | `modules/payments` + `integrations/payments/*` | `payment_intents`, `ledger_entries` |
| **Payment callbacks** | n/a | `webhooks/mpesa.py`, `webhooks/payment_gateway.py` | `webhook_events` |
| **Caregiver verification** | `apps/caregiver/.../onboarding`, `apps/admin/.../caregivers/[id]/verification` | `modules/caregivers` | `verifications`, `caregiver_documents` |
| **Dispatch and matching** | `apps/admin/.../dispatch` | `modules/dispatch` | `trips`, Redis (availability) |
| **Trip checkpoints** | `apps/caregiver/.../trips/[id]` | `modules/trips` | `trips`, `trip_events` |
| **Live location** | `features/tracking/hooks/useLiveTracking.ts`, admin dispatch map | `modules/tracking` (WS/SSE) | `location_pings`, Redis GEO |
| **Visit log and clinical summary** | `apps/caregiver/.../trips/[id]/log` (write), `apps/web/.../reports` (read, consent-gated) | `modules/clinical` | `visit_logs`, `prescriptions`, `documents` |
| **Sponsor notifications** | `apps/web/src/app/t/[token]` (secure link target) | `modules/notifications` + `integrations/messaging/*` | `notification_log`, `channel_opt_ins` |
| **SOS / incidents** | `apps/caregiver/.../sos`, `apps/admin/.../incidents` | `modules/incidents` | `incidents`, `escalations` |
| **Reconciliation / refunds** | `apps/admin/.../payments/reconciliation` | `modules/payments`, `workers/tasks/payments_reconcile.py` | `ledger_entries`, `refunds` |
| **Audit review** | `apps/admin/.../audit` | `modules/audit` | `audit_log` |
| **Privacy (export / delete)** | `apps/web/.../settings/privacy` | `modules/identity` + `modules/audit` | multiple |

---

## B8. Suggested Build Order Inside This Structure

1. **Foundations:** monorepo skeleton, CI, docker-compose (Postgres+PostGIS, Redis), `core/` (config, security, permissions, crypto, idempotency), Alembic baseline, OpenAPI export and client generation.
2. **Identity, patients, consent, audit** (the compliance spine goes in first, not last).
3. **Caregivers and verification**, then **bookings and pricing**.
4. **Payments:** `PaymentProvider` interface, Daraja adapter, one card gateway, ledger, webhooks, reconciliation.
5. **Trips state machine, dispatch, notifications** (WhatsApp templates plus SMS fallback, tokenized tracking page).
6. **Caregiver PWA** with the offline outbox, then **tracking and live map**, then **incidents/SOS**.
7. **Phase 2:** `caregiver-mobile` (Expo) reusing `packages/offline`, pen test, load test.

---

## B9. Open Decisions to Record as ADRs

| Decision | Options | Suggested default |
|----------|---------|-------------------|
| Repo strategy | Monorepo vs two repos | Monorepo |
| Worker framework | Celery (sync sessions) vs ARQ/Taskiq (async) | Celery if the team knows it; otherwise ARQ |
| Auth session | Auth.js Credentials wrapper vs custom BFF cookie | Custom BFF cookie (thin, fewer moving parts) |
| Card gateway | Paystack, Flutterwave, Stripe (if eligible) | Paystack or Flutterwave; confirm Stripe eligibility first |
| Map provider | Google Maps, Mapbox, Leaflet + OSM | Decide on cost and Kenyan address coverage |
| Cloud and region | AWS af-south-1 and alternatives | Single cloud, nearest region; confirm residency with legal counsel |
| Caregiver client | PWA only vs PWA then Expo | PWA in Phase 1, Expo in Phase 2 |
| Frontend split | Three apps vs one app with route groups | Three apps; one app acceptable for a 1–2 person team |

---

*This guide is engineering guidance. Regulatory points (data residency, health-data rules, payment provider eligibility) should be confirmed with qualified Kenyan counsel and the providers directly, as noted in the earlier review.*
