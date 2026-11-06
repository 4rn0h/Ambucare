# Ambucare Kenya: Expert Architecture Review

**Document reviewed:** *Ambucare Kenya: Software Architecture & Technology Blueprint*
**Review date:** 5 November 2026
**Scope:** Product architecture, system design, security and compliance, payments, delivery plan
**Note:** Regulatory and vendor points below are engineering guidance, not legal advice. Items marked **[VERIFY]** changed recently or have conflicting sources and should be confirmed with a Kenyan data-protection lawyer or the vendor before you commit.

---

## 1. Executive Summary

The blueprint is a solid first draft. The three-role model (sponsor, caregiver, ops), the asset-light mindset, the offline-first requirement and the WhatsApp fallback are all the right instincts for this market. TypeScript end to end, PostgreSQL and React Native are defensible, low-risk choices for a small team.

However, as written it would be risky to build from. The product handles **sensitive health data, the physical safety of elderly or unwell people, and cross-border money**. Those three things are where the document is thinnest. The most important findings:

| # | Finding | Severity |
|---|---------|----------|
| 1 | Compliance section cites **HIPAA** (US law, not applicable) and misses the Kenyan obligations that actually bind you, plus GDPR/UK GDPR exposure from diaspora clients | **Critical** |
| 2 | **Stripe** is not a clean fit for a Kenyan-registered business; M-Pesa isn't a Stripe payment method. The payment design needs rework | **Critical** |
| 3 | **Patient consent** is missing. The sponsor (payer) is not the patient (data subject), yet the design sends clinical data to sponsors | **Critical** |
| 4 | **Caregiver vetting and trust and safety** are absent despite "certified caregivers" being the core promise | **High** |
| 5 | The **roadmap is internally inconsistent** and too aggressive. Caregivers have no app during the MVP, and WhatsApp appears in both Week 1–6 and Month 3 | **High** |
| 6 | **Supabase and NestJS overlap** with no clear authorization authority. REST vs GraphQL left open | **High** |
| 7 | **PWA vs native** is left open, but background GPS on a PWA is unreliable, especially on iOS | **High** |
| 8 | No trip **state machine**, ledger, audit log, observability, DR or non-functional targets | **Medium** |
| 9 | PHI over **WhatsApp/SMS** is a privacy leak unless designed carefully | **Medium** |

**Core recommendation:** keep your stack, but (a) fix the compliance and payments foundations, (b) add a consent and trust-and-safety layer, and (c) re-sequence delivery so you validate demand with a "concierge" operation before building the full platform.

---

## 2. What the Document Gets Right

Keep these as they are:

- **Three-role ecosystem** with a shared patient record. Clean separation of concerns.
- **Offline-first for caregivers.** Correct, and many teams miss it. (Details need strengthening, see §6.3.)
- **WhatsApp as the default sponsor channel.** Diaspora and elderly-adjacent family members will not install yet another app.
- **Asset-light approach.** No owned vehicles or clinical staff on payroll at the start.
- **M-Pesa as a first-class payment rail.** Non-negotiable in Kenya.
- **Relational DB for financial and patient-trip relationships.** PostgreSQL is the right call.
- **Panic/SOS concept.** Good instinct, but it needs an operational definition (see §6.6).

---

## 3. Compliance and Legal Foundations (Critical)

### 3.1 Replace "HIPAA" with the regimes that actually apply

**Original:** "HIPAA & Data Protection Compliance... In Kenya, compliance with the Data Protection Act (2019) is required."

**Problem:** HIPAA is a US framework and does not govern a Kenyan company serving Kenyan patients. Citing it signals the wrong compliance posture, and the real obligations are underspecified.

**Change:** Re-scope as follows.

| Regime | Why it applies | Engineering implications |
|--------|----------------|--------------------------|
| **Kenya Data Protection Act, 2019** (now cited as Cap. 411C) and its regulations | Health data is *sensitive personal data* | Register with the **ODPC** as data controller/processor; lawful basis plus explicit consent for sensitive data; Data Protection Impact Assessment (DPIA) before launch; data subject rights (access, correction, deletion); breach notification process; rules on cross-border transfer |
| **Kenya Digital Health Act, 2023** and 2025 regulations **[VERIFY]** | Sector-specific health information rules | Reporting is conflicting. The Act was enacted in 2023 and regulations were gazetted in 2025, but press coverage indicates a court challenge (Petition E473 of 2023) found it unconstitutional. Confirm current status, whether an appeal or suspension applies, and whether your service counts as an e-health application or health data controller |
| **GDPR / UK GDPR** | Diaspora sponsors in the UK/EU are data subjects when you process *their* data (identity, payment, contact) | Privacy notice, lawful basis, data subject rights, and transfer mechanisms for sponsor data |
| **PCI DSS** | Card payments | Stay at SAQ-A level by using hosted checkout and never touching card numbers |
| **KRA tax compliance** **[VERIFY]** | Kenyan businesses issuing invoices | Check current eTIMS/VAT invoicing requirements and design invoice generation accordingly |

**Why this matters:** Health data breaches in Kenya have regulatory, reputational and criminal consequences. Compliance is much cheaper to design in during the schema phase than to retrofit.

### 3.2 Data residency and hosting

The original lists "AWS / GCP" and Supabase without regions. Decide this deliberately:

- Nearest hyperscaler region to Kenya is **AWS Cape Town (af-south-1)**. Confirm Supabase's currently offered regions **[VERIFY]**; if no suitable African region exists, consider self-hosting Postgres on AWS af-south-1 or using a managed Postgres there.
- Get legal advice on whether health data must be stored in Kenya or can be transferred. Do not assume either way, because it depends on the Act status above and DPA transfer rules.
- Pick **one** cloud, not "AWS / GCP". Multi-cloud at MVP stage is pure overhead.

### 3.3 Add consent as a first-class domain object

**Problem:** The document gives sponsors a "Clinical Summary Feed" containing prescriptions and vitals. The **patient** (often an elderly parent) is the data subject. A paying child abroad has no automatic right to their parent's health information.

**Change:** Model consent explicitly.

```text
Patient ──< Consent >── Sponsor
           (scope: trip status | location | clinical summary | prescriptions)
           (granted_by: patient | legal guardian / next of kin)
           (basis, timestamp, evidence, revoked_at)
```

- Capture consent at onboarding, with a simple, plain-language flow (and Swahili).
- Support **capacity and proxy consent** (dementia, minors, incapacitated patients) with a documented authority.
- Gate every sponsor-facing read through a consent check, not just a role check.
- Let patients revoke or narrow what each sponsor sees.

This one change turns a legal liability into a trust feature you can market.

---

## 4. Payments Architecture (Critical)

### 4.1 Rethink Stripe

**Original:** "Stripe API / Flutterwave" for diaspora payments and "Credit Cards / Stripe / PayPal."

**Problem:** Sources I checked indicate Stripe is not straightforward for Kenyan-registered merchants. It is card-oriented, has no native M-Pesa channel, and some guidance describes needing a foreign entity and bank account **[VERIFY current Kenyan eligibility with Stripe]**. Meanwhile Paystack (owned by Stripe) is licensed in Kenya and supports cards, M-Pesa and Apple Pay with KES or USD settlement, and Flutterwave supports M-Pesa too.

**Recommended payments stack:**

| Use case | Recommendation | Reason |
|----------|----------------|--------|
| Diaspora card payments (USD/GBP/EUR) | **Paystack or Flutterwave** as primary; Stripe only if you confirm eligibility or incorporate abroad | Works with a Kenyan entity and settles locally |
| Local family (KES) | **M-Pesa via Daraja STK Push**, or via Paystack/Flutterwave if you want one integration | M-Pesa dominates Kenyan payments |
| Caregiver payouts | **M-Pesa B2C** (Daraja) or gateway transfer API | Caregivers expect M-Pesa |
| Fallback | Bank transfer / Pesalink for large corporate or insurer sponsors | B2B reality |

**Design principle:** put all providers behind a **`PaymentProvider` interface** (adapter pattern). Switching or adding a gateway should be a configuration change, not a rewrite.

### 4.2 Build a ledger, not just payment records

The original treats payments as an integration. For a marketplace that holds customer money and pays caregivers, you need accounting-grade structure:

- **Double-entry ledger** (accounts, entries, never-mutated rows). Sponsor payments, platform fees, caregiver payables, refunds and FX differences are all entries.
- **Store money as integer minor units + ISO currency code.** Never floats.
- **Lock the FX rate at quote time** and record it. Diaspora clients paying in GBP for a KES service need a stable quote.
- **Idempotency keys** on every payment-creating request so retries never double-charge.
- **Webhook/callback hardening:** Daraja and gateway callbacks can be duplicated, delayed or lost. Verify signatures or secret paths, dedupe by provider reference, and run a **reconciliation job** that polls transaction status for anything still pending.
- **Daily reconciliation** of ledger vs provider settlement reports.

### 4.3 Handle uncertain service duration

Hospital visits do not end on schedule. A fixed price breaks quickly.

- Quote a base package plus an **hourly overage rate**.
- Cards: use **authorize then capture**, so you can adjust the final amount.
- M-Pesa has no holds: take a deposit up front and request a **top-up** or invoice the balance.
- Define **cancellation, no-show and refund policies** in the product spec, not just legal terms.

---

## 5. Core Architecture Changes

### 5.1 Resolve the Supabase and NestJS overlap

**Problem:** The stack lists Supabase (Postgres, RLS, and implicitly auth, realtime, storage) *and* a NestJS API. That creates two places to enforce authorization and two competing realtime mechanisms. Ambiguity here is how data leaks happen.

**Change:** Choose one of these and state it explicitly.

| Option | When to choose | Trade-off |
|--------|----------------|-----------|
| **A. NestJS as the only backend; Postgres is plain managed Postgres** (RDS/Cloud SQL, or Supabase used *only* as hosted Postgres) | You need complex consent, ledger and workflow logic. **Recommended for this product** | Slightly more code; one clear authorization boundary |
| **B. Supabase-first (Auth, RLS, Realtime) with Edge Functions** | You want the fastest possible prototype | Business rules scatter between RLS policies and functions; harder to audit consent and money logic |

If you keep RLS, treat it as **defense in depth** under NestJS's authorization layer, not as the primary policy engine.

### 5.2 Modular monolith, not microservices

Make this explicit in the document. Build **one NestJS deployable** with strict internal modules:

```text
┌───────────────────────────── NestJS Modular Monolith ─────────────────────────────┐
│ Identity & Access │ Patients & Consent │ Booking & Pricing │ Dispatch & Matching  │
│ Trip Lifecycle    │ Payments & Ledger  │ Notifications     │ Documents & Media    │
│ Audit & Compliance│ Admin & Reporting  │                                           │
└───────────────────────────────────────────────────────────────────────────────────┘
          │                  │                    │                   │
     PostgreSQL         Redis + BullMQ       Object Storage       Provider adapters
   (+PostGIS, RLS)     (queues, cache)      (encrypted, signed)  (M-Pesa, gateway, WA/SMS)
```

Split into services only when a measured bottleneck demands it (likely location ingestion first).

### 5.3 Pick REST + OpenAPI

**Original:** "REST / GraphQL API."

Choose **REST with an OpenAPI spec** and generate typed clients for Next.js and Expo. GraphQL adds query-cost control, authorization-per-field and caching complexity you don't need yet. Revisit if client data needs become highly varied.

### 5.4 Model the trip as an explicit state machine

The document lists statuses informally (*Picked Up, Arrived...*). Make the lifecycle a formal, enforced state machine:

```text
REQUESTED → QUOTED → PAID_OR_DEPOSITED → MATCHED → CAREGIVER_EN_ROUTE
   → PICKED_UP → ARRIVED_AT_FACILITY → IN_CONSULTATION
   → (LAB / PHARMACY) → RETURNING → COMPLETED → SETTLED

Exits: CANCELLED (pre-start, with fee rules) · INCIDENT (any active state) · NO_SHOW
```

Rules to enforce in code:

- Only **allowed transitions** (e.g. cannot jump from `MATCHED` to `COMPLETED`).
- Each transition records **actor, device time, server-received time, GPS fix, and idempotency key**.
- Transitions emit **domain events** (via the **transactional outbox pattern**) that drive notifications, ledger entries and dashboards. This guarantees "status changed" and "WhatsApp sent" never drift apart.

### 5.5 Real-time and location tracking

**Problems in the original:** "WebSocket events (live location updates)" without a design for battery, cost, retention or privacy.

**Changes:**

- **Adaptive location pings:** frequent while moving (e.g. 10–15 s), sparse when stationary, plus mandatory pings on state change.
- **Batch and compress** uploads on weak networks; accept out-of-order data and sort by device timestamp.
- Store with **PostGIS**, **partition by time**, and apply a **retention policy** (for example, detailed breadcrumbs deleted after N days, trip summary kept). Location of a patient is sensitive personal data. Minimize it.
- Sponsors see location **only if consented** and only during an active trip.
- Use Redis pub/sub for fan-out; use Supabase Realtime *or* NestJS Socket.IO, not both.

### 5.6 Offline-first, done properly

The original names the goal without a mechanism. Specify:

- **Local database** on device (SQLite, e.g. WatermelonDB or Expo SQLite) as the working source for caregiver screens.
- **Outbox queue** of mutations, each with a client-generated UUID, replayed in order with retries and exponential backoff.
- **Conflict rules:** server is the authority for state-machine validity; device time is recorded but server order wins on conflicts; reject impossible transitions with a clear recovery prompt.
- **Photo/receipt uploads** compressed on-device, resumable, uploaded in the background.
- **Encrypted local storage** and **remote wipe/session revoke** if a caregiver phone is lost. Patient data lives on that device.
- **Data-light design:** many caregivers use budget Android phones and prepaid bundles. Set a target (for example, core flows usable on 2G/3G and <5 MB per trip).

### 5.7 Mobile: PWA vs native

**Original:** "Mobile PWA or Native."

**Decision:** Use **React Native (Expo) native apps** for caregivers. Reliable background location, push, local encrypted storage and battery-aware tracking are weak or unreliable on PWAs, particularly on iOS. Android OEM battery managers also kill background tasks aggressively, so plan an onboarding step that guides caregivers through battery-optimization exemptions.

For sponsors, **web + WhatsApp first** (see §7), with the native client app later.

Also challenge the "saves ~50% development time" claim. It's an unsupported estimate. Say "reduces duplicate effort" or measure it.

### 5.8 Separate marketing from the app

Next.js "SEO for diaspora marketing" is valid, but an authenticated admin dashboard and a public marketing/booking site have different performance, caching and security needs. Deploy them as **separate apps** (marketing site vs portal/admin) in a shared monorepo (Turborepo/Nx) with shared types.

---

## 6. Security, Privacy and Safety

### 6.1 Encryption and key management

- TLS in transit (require 1.2+, prefer 1.3) and AES-256 at rest are **baseline** and provided by managed services, so they aren't a differentiator.
- Add **application-level (field) encryption** for the most sensitive columns (diagnoses, medications, notes, ID numbers) using **envelope encryption with a KMS** (AWS KMS). A DB dump alone should not expose clinical content.
- Separate **identity data** from **clinical data** in different schemas/tables to limit blast radius.

### 6.2 Access control and audit

- **RBAC plus relationship-based rules:** a caregiver sees patient data only for **currently assigned trips** and only the minimum needed ("break-glass" access with a logged justification for emergencies).
- **Immutable audit log** of every read and write on patient data (who, what, when, from where). This supports DPA accountability and breach investigations.
- **MFA mandatory** for ops/admin, with short sessions and device binding for caregivers.
- Keep PHI **out of application logs, analytics and error trackers.** This is a common leak path.

### 6.3 Media and document handling

Receipts, prescriptions and audio notes are sensitive.

- Private object storage, **short-lived signed URLs**, no public buckets.
- **Virus/malware scan** on upload, and strip image **EXIF** metadata (it can hold precise location).
- Define retention and deletion schedules per document type.

### 6.4 Notifications without leaking health data

**Problem:** The document sends WhatsApp/SMS updates for every checkpoint. Messages like "Mama is in consultation for diabetes review" sit on phones and servers outside your control.

**Changes:**

- Keep messages **minimal**: "Trip update: Grace has arrived at the hospital. View details securely" plus a **tokenized, expiring link** to an authenticated page.
- WhatsApp business-initiated messages require **opt-in and pre-approved templates** outside the 24-hour customer-service window. Collect opt-in at booking and design template wording early, since approval takes time **[VERIFY current Meta policy]**.
- Add **SMS fallback**. Consider a Kenya-focused aggregator such as **Africa's Talking** alongside or instead of Twilio for local delivery rates and sender-ID handling, and compare pricing.

### 6.5 Caregiver vetting and trust and safety (missing entirely)

The product's promise is trust. The document says "certified caregivers" but has no vetting workflow. Add a **Caregiver Onboarding and Verification module**:

- ID verification and selfie match; **Certificate of Good Conduct**; professional licence checks where relevant (e.g. nursing council registration); references; training and competency records with **expiry dates and automated reminders**.
- **Status gating:** only `VERIFIED` caregivers can be matched. Auto-suspend on expiry.
- **Ratings and feedback** from sponsors and patients, plus **incident reporting** and a disciplinary workflow.
- **Insurance and liability** coverage requirements, and clear terms defining what caregivers may and may not do (no clinical procedures beyond scope, no handling of controlled medication, and so on).

### 6.6 Define the SOS feature operationally

A button is not a safety system. Specify:

- What happens in the first 60 seconds: dispatcher alert (push + audible), **auto-attach live location and patient profile**, one-tap call to caregiver, and **escalation if unacknowledged** (secondary dispatcher, then supervisor).
- A documented **protocol for contacting 999/112 or the nearest facility**, and who owns that decision.
- Clear **customer-facing language** that Ambucare is an escort and logistics service, **not** an ambulance or emergency medical provider. The name risks that assumption. Make sure marketing, terms and the in-app text do not imply emergency medical response.
- **24/7 coverage plan.** An SOS that nobody monitors at 2am is worse than none.
- Alert latency monitoring and regular drills.

---

## 7. Product and Domain Gaps

Items worth adding to the feature list:

- **Pricing and quoting engine** (base, distance, duration, overage, urgency, service tiers).
- **Caregiver payouts and earnings** screen, and dispute handling.
- **Language support:** English and **Swahili** at minimum; matching engine already references language, so extend this to UI and templates.
- **Accessibility for older users and families:** large text, simple flows, voice, phone-call booking by ops on behalf of the sponsor (very likely your real booking channel early on).
- **Patient profile depth:** allergies, medications, mobility aids, preferred hospital and doctor, emergency contacts, advance directives if any.
- **Facility directory** (hospitals, labs, pharmacies) with addresses, geofences for arrival detection, and typical wait data.
- **Customer support tooling** (ticketing, call logging, refunds).
- **Admin analytics:** on-time rate, trip duration, NPS, cost per trip, repeat usage.
- **Scheduling realism:** recurring appointments (dialysis, physiotherapy) are likely your best retention driver. Plan for recurring bookings and a preferred-caregiver relationship.

---

## 8. Non-Functional Requirements, Operations and Delivery Hygiene

The original has none. Add explicit targets so the architecture can be tested against them:

| Area | Suggested starting target |
|------|---------------------------|
| Availability | 99.9% for booking and SOS paths |
| API latency | p95 < 500 ms for core reads (from East Africa) |
| Notification delivery | status event to sponsor message < 30 s p95 |
| Backups / DR | Point-in-time recovery enabled; **RPO ≤ 15 min, RTO ≤ 4 h**; tested restores quarterly |
| Capacity | Design for 10× the launch trip volume without re-architecture |

Operational practices:

- **Environments:** dev, staging, production, with seeded synthetic (never real) patient data in non-prod.
- **CI/CD** with automated tests, migrations, and infrastructure as code (Terraform/Pulumi).
- **Observability:** structured logs (PHI-free), metrics, traces (OpenTelemetry), error tracking, uptime checks, and alerting tied to an on-call rota.
- **Testing:** unit and integration tests, **contract tests for payment providers**, end-to-end tests for the booking-to-settlement path, and offline/poor-network tests on real low-end Android devices.
- **Security assurance:** dependency scanning, secrets management, a penetration test before public launch, and an **incident response and breach notification runbook** aligned to DPA timelines.
- **Cost model:** estimate cloud, messaging (WhatsApp/SMS per message), maps and gateway fees per trip. Messaging and payments often dominate unit economics.

---

## 9. Recommended Stack: Original vs Revised

| Layer | Original | Revised recommendation | Why |
|-------|----------|-----------------------|-----|
| Caregiver app | RN/Expo *or* PWA | **React Native (Expo), native only** | Reliable background GPS, encrypted local DB, push |
| Sponsor app | RN/Expo | **Web portal + WhatsApp first; native app later** | Lowest friction for diaspora and elderly-adjacent families |
| Web admin | Next.js | Next.js (**separate** from marketing site) | Different security and caching profiles |
| API | NestJS, REST/GraphQL | **NestJS modular monolith, REST + OpenAPI** | One authorization boundary; typed clients |
| Database | Postgres via Supabase | **Managed Postgres + PostGIS** (Supabase optional as host only) | Geo queries, clear authorization, regional hosting control |
| Authorization | RLS | **App-layer RBAC/relationship rules + RLS as backstop** | Consent logic is too rich for RLS alone |
| Queue/cache | Redis | **Redis + BullMQ**, outbox pattern | Reliable async events |
| Local payments | Daraja | **Daraja (STK Push, B2C)** or Paystack/Flutterwave M-Pesa | Collections and payouts |
| Diaspora payments | Stripe / Flutterwave | **Paystack or Flutterwave** (Stripe if eligibility confirmed) | Works with a Kenyan entity |
| Messaging | Twilio / WhatsApp | **WhatsApp Business (templates) + Africa's Talking or Twilio SMS fallback** | Local delivery, cost, reach |
| Cloud | AWS / GCP | **AWS (af-south-1)**, single cloud | Simplicity and proximity |
| Compliance | HIPAA + DPA | **Kenya DPA + Digital Health Act [VERIFY] + GDPR/UK GDPR for sponsors** | Correct legal basis |
| Money model | Not specified | **Double-entry ledger, integer minor units, idempotency** | Auditable and safe |

---

## 10. Revised Delivery Roadmap

### Problems with the original

1. **Contradiction:** the diagram puts WhatsApp integration in Month 3, but the MVP scope (Weeks 1–6) includes WhatsApp notifications.
2. **Operational gap:** the caregiver app arrives in Weeks 7–12, so during the MVP caregivers have no way to log trip status. Who triggers the notifications?
3. **Six weeks is unrealistic** for booking, payments (M-Pesa plus cards, with reconciliation), admin dispatch and WhatsApp (with template approval), plus compliance work.
4. **Validation is missing.** You are building before proving demand and unit economics.

### Proposed phases

```text
 PHASE 0 (Wk 0–3)        PHASE 1 (Wk 3–10)        PHASE 2 (Wk 10–18)        PHASE 3 (Wk 18+)
┌──────────────────┐    ┌───────────────────┐    ┌────────────────────┐    ┌───────────────────┐
│ Foundations +    │    │ Core platform MVP │    │ Field app + scale  │    │ Growth & hardening│
│ concierge pilot  │ => │ (ops-led)         │ => │ pilot              │ => │                   │
└──────────────────┘    └───────────────────┘    └────────────────────┘    └───────────────────┘
```

**Phase 0: Foundations and concierge pilot (Weeks 0–3)**
- Legal: ODPC registration, DPIA, consent forms, terms, caregiver agreements, insurance.
- Run **20–50 real trips manually** (WhatsApp group, spreadsheet, M-Pesa Paybill) to validate pricing, caregiver supply, no-show rates and what sponsors actually want to see.
- Finalize architecture decisions in this review, schema, and state machine.
- Submit WhatsApp templates early (approval lead time).

**Phase 1: Ops-led platform MVP (Weeks 3–10)**
- Auth, patient + consent model, booking and quoting, **payments with ledger** (M-Pesa + one card gateway), admin dispatch panel, caregiver verification workflow, audit log.
- **Caregiver trip updates via a lightweight channel** (a simple authenticated web app, or WhatsApp-driven updates handled by ops) so the MVP loop is closed.
- WhatsApp status notifications with secure links.

**Phase 2: Native caregiver app and field pilot (Weeks 10–18)**
- Expo caregiver app: offline DB, outbox sync, background GPS, receipts and visit logs, SOS with escalation.
- Live map for ops; reconciliation and reporting; recurring bookings.
- Pen test and load test; real-device testing in basements and low-signal zones.

**Phase 3: Growth and hardening (Week 18+)**
- Sponsor native app, insurer/corporate accounts, ratings, advanced matching, analytics, additional payment rails, further regional expansion.

*Timelines assume a small team (roughly 3–5 engineers plus a designer). Adjust to your actual capacity.*

---

## 11. Risk Register (Top Items)

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Health data breach or regulatory action | Medium | Severe | Field encryption, least-privilege access, audit log, DPIA, breach runbook |
| Sharing patient data without valid consent | High if unaddressed | Severe | Consent model gating all sponsor reads (§3.3) |
| Caregiver misconduct or harm | Low–Medium | Severe | Vetting, insurance, incident workflow, ratings |
| Payment disputes, reconciliation errors | Medium | High | Ledger, idempotency, daily reconciliation |
| SOS not answered | Low | Severe | 24/7 coverage, escalation, drills |
| Caregiver app unreliable offline or in the background | High | High | Native app, local DB, real-device testing |
| WhatsApp template rejection or policy changes | Medium | Medium | Early submission, SMS fallback |
| Regulatory uncertainty (Digital Health Act status) | Medium | Medium | Legal counsel, design to the stricter standard |
| Unit economics fail (messaging, payments, caregiver cost) | Medium | High | Concierge pilot and per-trip cost model |

---

## 12. Immediate Next Steps

1. **Engage a Kenyan data-protection/health-law adviser** to confirm ODPC registration, Digital Health Act status, and data-residency expectations.
2. **Confirm your payments setup:** legal entity, Paystack/Flutterwave onboarding, Daraja credentials, Stripe eligibility. These have long lead times.
3. **Decide and document** the open choices: single backend authority (NestJS), REST + OpenAPI, native caregiver app, single cloud and region.
4. **Draft the data model** (patients, consents, sponsors, caregivers, verifications, bookings, trips, trip_events, ledger_accounts, ledger_entries, documents, audit_log) and the trip state machine.
5. **Start the concierge pilot** while engineering begins, and let real trips shape the backlog.
6. **Rewrite the original document** with explicit non-functional requirements, a threat model, and the revised roadmap above.

---

## Appendix A: Sources and Verification Notes

- *Digital Health Act, 2023 and 2025 regulations:* Kenyan government and parliamentary documents confirm the Act and the 2025 health information management regulations. A press report (The Star, August 2025) states a court declared the Act unconstitutional via Petition E473 of 2023, while the Health CS later referred to the regulations as the basis of Kenya's framework. Treat the legal position as unsettled until confirmed.
- *Payments:* Third-party comparisons indicate Paystack supports M-Pesa, cards and Apple Pay for Kenyan merchants with KES or USD settlement; Stripe is described as card-first without native M-Pesa. Fee figures vary by source and change often, so use current vendor pricing pages.
- *WhatsApp, Supabase regions, KRA eTIMS:* policies and availability change frequently. Confirm directly with the providers before finalizing.
