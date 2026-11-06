# Product Requirement Document (PRD): Ambucare Kenya Platform

- **Document Version:** 1.0.0
- **Status:** Draft / Initial Architecture
- **Target Audience:** Engineering Team, Product Managers, Founders

---

## 1. Product Overview & Objectives

**Ambucare Kenya** is a digital health-logistics and patient concierge platform. It bridges the distance between busy working professionals/diaspora family members and their vulnerable relatives (the elderly or chronically ill) who need reliable accompaniment, local transport, and care navigation for medical appointments in Kenya.

### Core Goals
- Enable seamless remote booking and payment (M-Pesa + International Credit Cards).
- Provide real-time trip status tracking and clinical summaries for sponsors/family members.
- Provide caregivers with a mobile-optimized interface for logging medical visit checkpoints.
- Deliver an operational admin dashboard for caregiver dispatch and trip monitoring.

---

## 2. Target User Personas

| Persona | Primary Goal | Key Pain Point |
| :--- | :--- | :--- |
| **Sponsor (Diaspora / Urban Pro)** | Book and pay for medical escort services for parents remotely. | Lack of visibility during medical visits; payment friction from abroad. |
| **Patient (Elderly / Chronically Ill)** | Safe transport and empathetic guidance through hospital queues. | Physical frailty, confusion with complex clinic registration processes. |
| **Caregiver / Companion** | View assigned trips, log vital signs/doctor notes, navigate logistics. | Unstructured reporting channels (relying on informal phone calls/texts). |
| **Operations Dispatcher** | Assign caregivers to patients, monitor live trips, resolve escalations. | Manual coordination overhead using spreadsheets and unorganized chats. |

---

## 3. Key Feature Specifications & User Stories

### Feature Module 1: Authentication & User Management
- **US-1.1:** As a Sponsor, I can register using my email/phone and manage profiles for multiple family members (patients).
- **US-1.2:** As a Caregiver, I can log in using a secured 6-digit OTP code sent via SMS.
- **US-1.3:** Role-Based Access Control (RBAC): `ADMIN`, `DISPATCHER`, `CAREGIVER`, `SPONSOR`.

### Feature Module 2: Booking Engine & Scheduling
- **US-2.1:** Sponsors can select a patient, destination hospital, pick-up time, and required caregiver specialization (e.g., General Escort, Nursing Assistant).
- **US-2.2:** Support for single visits or recurring subscriptions (e.g., weekly dialysis, monthly oncology visits).

### Feature Module 3: Payment Gateway
- **US-3.1:** Integrated **M-Pesa STK Push** via Safaricom Daraja API for local payments (KES).
- **US-3.2:** Integrated **Stripe API** for international USD/GBP/EUR card payments from the diaspora.
- **US-3.3:** Automatic webhooks to confirm payment status before dispatching caregivers.

### Feature Module 4: Trip Lifecycle & Live Checkpoints
- **US-4.1:** Caregivers advance trip statuses: `ACCEPTED` → `EN_ROUTE_PICKUP` → `PATIENT_PICKED_UP` → `AT_CLINIC` → `DOCTOR_CONSULTATION` → `RETURN_JOURNEY` → `COMPLETED`.
- **US-4.2:** Geolocation tagging at each checkpoint transition.
- **US-4.3:** Real-time push/WhatsApp notifications triggered to the Sponsor at key checkpoints.

### Feature Module 5: Clinical Visit Logging & Summary Report
- **US-5.1:** Caregivers fill out a post-visit form: vital signs (blood pressure, pulse), doctor follow-up date, and uploaded images of pharmacy receipts/prescriptions.
- **US-5.2:** Generated digital visit summary accessible in the Sponsor portal.

### Feature Module 6: Dispatch & Operations Dashboard
- **US-6.1:** Real-time map view of active trips across counties (Nairobi, Mombasa, Nakuru, etc.).
- **US-6.2:** Manual or auto-matching algorithm to assign nearby vetted caregivers based on availability.

---

## 4. Non-Functional Requirements

1. **Security & Data Privacy:** Compliance with Kenya’s **Data Protection Act (2019)**. Medical logs must be encrypted at rest (AES-256) and in transit (TLS 1.3).
2. **Performance:** API response times under 200ms for core endpoints; sub-2-second page loads on Next.js.
3. **Reliability:** 99.9% uptime for core booking and payment webhook receivers.
4. **Offline Resilience:** The Caregiver PWA must cache state locally if network connectivity drops inside clinic basements, syncing automatically when re-connected.

---

## 5. Technical Stack Summary

- **Frontend:** Next.js (App Router), TypeScript, Tailwind CSS, Shadcn UI, Zustand (State Management).
- **Backend:** FastAPI (Python), Pydantic v2, SQLAlchemy 2.0 (Async), Alembic.
- **Database:** PostgreSQL (Primary), Redis (Task Queue & Caching).
- **Background Tasks:** Celery / ARQ (SMS, Email, Webhook processing).
- **Integrations:** Safaricom Daraja API, Stripe API, Twilio / Africa's Talking API.