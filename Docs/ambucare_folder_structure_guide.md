# Technical Folder Structure & Architecture Blueprint

This document details the file and directory organization for the **Next.js** frontend and **FastAPI** backend repositories, highlighting where each feature of the Ambucare platform resides.

---

## 1. Frontend Repository: Next.js (App Router)

```text
ambucare-frontend/
├── public/
│   ├── assets/
│   └── favicon.ico
├── src/
│   ├── app/                                 # Next.js App Router (Pages & Routes)
│   │   ├── (auth)/                          # Route Group: Auth Pages
│   │   │   ├── login/page.tsx               # Login Page (Sponsor & Admin)
│   │   │   ├── register/page.tsx            # Registration Page
│   │   │   └── verify-otp/page.tsx          # Caregiver OTP Verification
│   │   ├── (dashboard)/                     # Route Group: Protected Client Pages
│   │   │   ├── layout.tsx                   # Client Dashboard Shell
│   │   │   ├── dashboard/page.tsx           # Sponsor Overview Dashboard
│   │   │   ├── bookings/
│   │   │   │   ├── page.tsx                 # Booking History & Active Trips
│   │   │   │   ├── new/page.tsx             # Multi-step Booking Form Page
│   │   │   │   └── [id]/page.tsx            # Booking Detail & Live Map Tracking
│   │   │   ├── patients/
│   │   │   │   ├── page.tsx                 # Patient List
│   │   │   │   └── new/page.tsx             # Add Family Member Profile
│   │   │   └── reports/page.tsx             # Clinical Summaries & Medical Logs
│   │   ├── admin/                           # Route Group: Dispatcher & Admin
│   │   │   ├── layout.tsx                   # Admin Navigation Layout
│   │   │   ├── dispatch/page.tsx            # Live Map & Caregiver Dispatch Panel
│   │   │   ├── caregivers/page.tsx          # Caregiver Verification & Management
│   │   │   └── analytics/page.tsx           # Revenue & Ops Metrics
│   │   ├── caregiver/                       # Mobile-Optimized PWA Views
│   │   │   ├── trips/page.tsx               # Caregiver Assigned Jobs
│   │   │   └── trips/[id]/log/page.tsx      # Checkpoint Update & Clinical Form
│   │   ├── api/                             # Next.js Internal API Routes (BFF)
│   │   │   └── auth/[...nextauth]/route.ts  # NextAuth session handling
│   │   ├── global-error.tsx
│   │   ├── layout.tsx                       # Root App Layout
│   │   └── page.tsx                         # Public Landing Page (SEO optimized)
│   ├── components/                          # Reusable UI Components
│   │   ├── ui/                              # Primitive UI Components (Buttons, Dialogs)
│   │   ├── booking/                         # Multi-step Booking Form Components
│   │   ├── tracking/                        # Live Map & Checkpoint Stepper Widgets
│   │   ├── dashboard/                       # Analytics Cards & Patient Lists
│   │   └── shared/                          # Header, Footer, Sidebar, Modals
│   ├── config/                              # App Constants & Site Config
│   ├── hooks/                               # Custom React Hooks
│   │   ├── useBooking.ts
│   │   ├── useLiveTracking.ts
│   │   └── useMpesaPayment.ts
│   ├── lib/                                 # Shared Utility Libraries
│   │   ├── api-client.ts                    # Axios / Fetch client targeting FastAPI
│   │   └── utils.ts                         # Formatting helpers (Currency, Dates)
│   ├── services/                            # Frontend API Service Layer
│   │   ├── auth.service.ts
│   │   ├── booking.service.ts
│   │   ├── payment.service.ts
│   │   └── tracking.service.ts
│   ├── store/                               # Zustand State Management
│   │   ├── useAuthStore.ts
│   │   └── useBookingStore.ts
│   └── types/                               # TypeScript Type Definitions
│       ├── booking.d.ts
│       ├── patient.d.ts
│       ├── payment.d.ts
│       └── user.d.ts
├── .env.example
├── next.config.mjs
├── package.json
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
│   ├── api/                                 # API Controllers & Endpoint Routers
│   │   ├── v1/
│   │   │   ├── endpoints/
│   │   │   │   ├── auth.py                  # JWT Auth & OTP Verification
│   │   │   │   ├── users.py                 # User & Patient Profiles
│   │   │   │   ├── bookings.py              # Appointment Creation & Scheduling
│   │   │   │   ├── tracking.py              # Checkpoint Updates & GPS Coordinates
│   │   │   │   ├── clinical_logs.py         # Medical Visit Summaries & Vitals
│   │   │   │   ├── payments_mpesa.py        # Daraja STK Push & Webhook Callback
│   │   │   │   ├── payments_stripe.py       # Stripe Webhooks & Payment Intents
│   │   │   │   └── dispatch.py              # Admin Matching & Caregiver Assignment
│   │   │   └── api.py                       # Master API Router Aggregator
│   ├── core/                                # Core Application Configuration
│   │   ├── config.py                        # Environment Variables (Pydantic Settings)
│   │   ├── database.py                      # SQLAlchemy Async Engine & Session
│   │   ├── redis.py                         # Redis Connection Instance
│   │   └── security.py                      # Password Hashing, JWT Tokens, RBAC
│   ├── crud/                                # Database Operations (Data Access Layer)
│   │   ├── crud_user.py
│   │   ├── crud_booking.py
│   │   ├── crud_payment.py
│   │   └── crud_clinical_log.py
│   ├── db/                                  # Models Export & Base Declarative Class
│   │   └── base.py
│   ├── models/                              # SQLAlchemy Database Models (Tables)
│   │   ├── user.py                          # Sponsors, Caregivers, Admins
│   │   ├── patient.py                       # Family Member Profiles
│   │   ├── booking.py                       # Trip Records & Checkpoints
│   │   ├── clinical_log.py                  # Prescriptions & Vital Records
│   │   └── payment.py                       # Transaction Audits (M-Pesa / Stripe)
│   ├── schemas/                             # Pydantic Schemas (Request/Response Validation)
│   │   ├── user.py
│   │   ├── booking.py
│   │   ├── tracking.py
│   │   ├── clinical_log.py
│   │   └── payment.py
│   ├── services/                            # External Third-Party Services
│   │   ├── mpesa_daraja.py                  # Safaricom API Client
│   │   ├── stripe_client.py                 # Diaspora Card Payment Client
│   │   ├── sms_africastalking.py            # Local SMS Notifications
│   │   └── whatsapp_client.py               # Automated WhatsApp Checkpoint Alerts
│   ├── tasks/                               # Celery / Async Workers
│   │   ├── celery_app.py
│   │   ├── notification_tasks.py
│   │   └── payment_verification_tasks.py
│   └── main.py                              # FastAPI Application Instantiation & CORS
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

## 3. Key Integration Map

| Feature Module | Frontend Location (Next.js) | Backend Controller (FastAPI) | Database Model |
| :--- | :--- | :--- | :--- |
| **User & Patient Setup** | `/app/(dashboard)/patients/new/page.tsx` | `/app/api/v1/endpoints/users.py` | `models/user.py`, `models/patient.py` |
| **Booking Creation** | `/app/(dashboard)/bookings/new/page.tsx` | `/app/api/v1/endpoints/bookings.py` | `models/booking.py` |
| **M-Pesa / Stripe Payment** | `/hooks/useMpesaPayment.ts` | `/endpoints/payments_mpesa.py` | `models/payment.py` |
| **Caregiver Trip Logging** | `/app/caregiver/trips/[id]/log/page.tsx` | `/app/api/v1/endpoints/tracking.py` | `models/booking.py` (checkpoints) |
| **Clinical Summary Upload**| `/components/dashboard/ClinicalLogForm.tsx`| `/endpoints/clinical_logs.py` | `models/clinical_log.py` |
| **Live Dispatch Map** | `/app/admin/dispatch/page.tsx` | `/app/api/v1/endpoints/dispatch.py` | Redis + `models/booking.py` |