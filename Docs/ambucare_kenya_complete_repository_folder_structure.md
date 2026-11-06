# Ambucare Kenya: Complete Technical Folder Structure

This document outlines the unified file and directory structure for both the **Next.js Frontend** (including public marketing pages, client dashboards, admin dispatch, and caregiver PWA views) and the **FastAPI Backend** repository.

---

## 1. Frontend Repository: Next.js (App Router)

```text
ambucare-frontend/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── hero-caregiver.webp
│   │   │   ├── logo.svg
│   │   │   └── hospital-partners/
│   │   └── icons/
│   └── favicon.ico
├── src/
│   ├── app/                                 # Next.js App Router
│   │   │
│   │   ├── (public)/                        # Route Group: Public Marketing & Trust Pages
│   │   │   ├── layout.tsx                   # Public Navigation Header & Footer Layout
│   │   │   ├── page.tsx                     # HOME PAGE (Hero, Value Prop, CTA, Social Proof)
│   │   │   ├── about/
│   │   │   │   └── page.tsx                 # ABOUT US (Story, Safety Rigor, Team)
│   │   │   ├── services/
│   │   │   │   └── page.tsx                 # SERVICES (Escort, Chronic Care, Pricing Calc)
│   │   │   └── contact/
│   │   │       └── page.tsx                 # CONTACT (WhatsApp, Emergency Hotline, Map)
│   │   │
│   │   ├── (auth)/                          # Route Group: Authentication
│   │   │   ├── login/page.tsx               # Login Page (Sponsor & Admin)
│   │   │   ├── register/page.tsx            # Sponsor Registration
│   │   │   └── verify-otp/page.tsx          # Caregiver OTP Verification
│   │   │
│   │   ├── (dashboard)/                     # Route Group: Protected Sponsor/Client Portal
│   │   │   ├── layout.tsx                   # Client Dashboard Shell
│   │   │   ├── dashboard/page.tsx           # Overview & Active Care Alerts
│   │   │   ├── bookings/
│   │   │   │   ├── page.tsx                 # Booking History & Active Trips
│   │   │   │   ├── new/page.tsx             # Multi-step Booking Wizard
│   │   │   │   └── [id]/page.tsx            # Trip Live Map & Checkpoint Stepper
│   │   │   ├── patients/
│   │   │   │   ├── page.tsx                 # Family Member List
│   │   │   │   └── new/page.tsx             # Add Family Patient Profile
│   │   │   └── reports/page.tsx             # Medical Visit Summaries & PDF Vault
│   │   │
│   │   ├── admin/                           # Route Group: Operations & Dispatch
│   │   │   ├── layout.tsx                   # Admin Navigation & Alert Bar
│   │   │   ├── dispatch/page.tsx            # Live Map & Caregiver Dispatch Desk
│   │   │   ├── caregivers/page.tsx          # Verification & Roster Management
│   │   │   └── analytics/page.tsx           # Ops Metrics & Revenue Analytics
│   │   │
│   │   ├── caregiver/                       # Route Group: Caregiver Mobile PWA
│   │   │   ├── layout.tsx                   # Mobile-Optimized Bottom Nav
│   │   │   ├── trips/page.tsx               # Assigned Field Jobs List
│   │   │   └── trips/[id]/log/page.tsx      # Checkpoint Update & Clinical Form
│   │   │
│   │   ├── api/                             # Internal Next.js API Routes (BFF)
│   │   │   └── auth/[...nextauth]/route.ts  # NextAuth Session Controller
│   │   │
│   │   ├── global-error.tsx
│   │   ├── layout.tsx                       # Root App Layout & Font Providers
│   │   └── not-found.tsx
│   │
│   ├── components/                          # Component Library
│   │   ├── public/                          # Marketing Components
│   │   │   ├── HeroSection.tsx
│   │   │   ├── TrustBadges.tsx
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── PricingCalculator.tsx
│   │   │   ├── DiasporaTestimonials.tsx
│   │   │   └── ContactForm.tsx
│   │   ├── ui/                              # Base Design System (Shadcn/Tailwind)
│   │   │   ├── button.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── card.tsx
│   │   │   ├── stepper.tsx
│   │   │   └── timeline.tsx
│   │   ├── booking/                         # Booking Module Components
│   │   │   ├── PatientSelector.tsx
│   │   │   ├── HospitalPicker.tsx
│   │   │   └── ServiceTypeStep.tsx
│   │   ├── tracking/                        # Live Tracking Components
│   │   │   ├── LiveMapWidget.tsx
│   │   │   ├── CheckpointTimeline.tsx
│   │   │   └── WhatsAppPreviewModal.tsx
│   │   └── shared/                          # Universal Layout Components
│   │       ├── Header.tsx
│   │       ├── Footer.tsx
│   │       ├── Sidebar.tsx
│   │       └── MobileBottomNav.tsx
│   │
│   ├── config/                              # Constants & Theme Config
│   │   ├── site.ts
│   │   └── theme.ts                         # Color Tokens (Teal, Amber, Slate)
│   ├── hooks/                               # Custom React Hooks
│   │   ├── useBooking.ts
│   │   ├── useLiveTracking.ts
│   │   └── useMpesaPayment.ts
│   ├── lib/                                 # Shared Utility Libraries
│   │   ├── api-client.ts                    # Fetch/Axios client for FastAPI
│   │   └── utils.ts                         # Formatters (Currency, Dates)
│   ├── services/                            # Service Layer API Connectors
│   │   ├── auth.service.ts
│   │   ├── booking.service.ts
│   │   ├── payment.service.ts
│   │   └── tracking.service.ts
│   ├── store/                               # Global State Management (Zustand)
│   │   ├── useAuthStore.ts
│   │   └── useBookingStore.ts
│   └── types/                               # TypeScript Definitions
│       ├── booking.d.ts
│       ├── patient.d.ts
│       ├── payment.d.ts
│       └── user.d.ts
├── .env.example
├── next.config.mjs
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

---

## 2. Backend Repository: FastAPI (Python)

```text
ambucare-backend/
├── alembic/                                 # Database Migration Scripts
│   ├── versions/
│   └── env.py
├── app/
│   ├── api/                                 # API Endpoints Layer
│   │   ├── v1/
│   │   │   ├── endpoints/
│   │   │   │   ├── auth.py                  # Authentication & OTP Verification
│   │   │   │   ├── users.py                 # User & Patient Profiles
│   │   │   │   ├── bookings.py              # Appointment Creation & Scheduling
│   │   │   │   ├── tracking.py              # Checkpoint Updates & GPS Logs
│   │   │   │   ├── clinical_logs.py         # Medical Visit Reports & Vitals
│   │   │   │   ├── payments_mpesa.py        # M-Pesa STK Push & Callbacks
│   │   │   │   ├── payments_stripe.py       # Stripe Payments & Webhooks
│   │   │   │   └── dispatch.py              # Caregiver Assignment Engine
│   │   │   └── api.py                       # Master API Router Aggregator
│   ├── core/                                # Application Settings & Security
│   │   ├── config.py                        # Pydantic BaseSettings (.env loading)
│   │   ├── database.py                      # Async SQLAlchemy Session Engine
│   │   ├── redis.py                         # Redis Connection Handler
│   │   └── security.py                      # JWT Token Creation & Password Hashing
│   ├── crud/                                # Data Access Layer
│   │   ├── crud_user.py
│   │   ├── crud_booking.py
│   │   ├── crud_payment.py
│   │   └── crud_clinical_log.py
│   ├── db/                                  # SQLAlchemy Declarative Base
│   │   └── base.py
│   ├── models/                              # ORM Data Models (PostgreSQL)
│   │   ├── user.py                          # Users (Sponsor, Caregiver, Admin)
│   │   ├── patient.py                       # Family Member Profiles
│   │   ├── booking.py                       # Trips, Statuses, Checkpoints
│   │   ├── clinical_log.py                  # Doctor Notes & Receipt Scans
│   │   └── payment.py                       # M-Pesa & Stripe Audit Trails
│   ├── schemas/                             # Pydantic Schemas (Data Validation)
│   │   ├── user.py
│   │   ├── booking.py
│   │   ├── tracking.py
│   │   ├── clinical_log.py
│   │   └── payment.py
│   ├── services/                            # Third-Party API Service Clients
│   │   ├── mpesa_daraja.py                  # Safaricom M-Pesa Integration
│   │   ├── stripe_client.py                 # Stripe Card Processing
│   │   ├── sms_africastalking.py            # Local SMS Client
│   │   └── whatsapp_client.py               # Automated WhatsApp Updates
│   ├── tasks/                               # Asynchronous Task Queue (Celery)
│   │   ├── celery_app.py
│   │   ├── notification_tasks.py
│   │   └── payment_verification_tasks.py
│   └── main.py                              # FastAPI Application Instantiation
├── tests/                                   # Pytest Test Suite
│   ├── api/
│   └── unit/
├── .env.example
├── Dockerfile
├── docker-compose.yml
├── pyproject.toml
└── requirements.txt
```

---

## 3. Mapping Frontend Routes to Backend Modules

| Route | View Type | Core Component | FastAPI Endpoint |
| :--- | :--- | :--- | :--- |
| `/` | Public | `HeroSection.tsx`, `TrustBadges.tsx` | N/A (Static SSG) |
| `/services` | Public | `PricingCalculator.tsx` | N/A (Static SSG) |
| `/bookings/new` | Client App | `PatientSelector.tsx`, `HospitalPicker.tsx` | `POST /api/v1/bookings/` |
| `/bookings/[id]` | Client App | `LiveMapWidget.tsx`, `CheckpointTimeline.tsx` | `GET /api/v1/tracking/{id}` |
| `/caregiver/trips/[id]/log` | Field PWA | `CheckpointStepper.tsx` | `POST /api/v1/tracking/{id}/checkpoint` |
| `/admin/dispatch` | Admin Desk | `DispatchMap.tsx` | `POST /api/v1/dispatch/assign` |