# Ambucare Kenya: Software Architecture & Technology Blueprint

**Role:** Senior Software Engineer / Lead Systems Architect  
**Objective:** Build a scalable, secure, and low-latency healthcare escort and logistics platform optimized for the East African market and international diaspora clients.

---

## 1. Core User Roles & Ecosystem

The system operates across three distinct user roles to satisfy local logistics, medical accountability, and remote family visibility:

```
                          ┌───────────────────────────┐
                          │   SUPER ADMIN / OPS DASH  │
                          │   (Dispatch, Verification)│
                          └─────────────┬─────────────┘
                                        │
                 ┌──────────────────────┴──────────────────────┐
                 ▼                                             ▼
  ┌─────────────────────────────┐               ┌─────────────────────────────┐
  │      CLIENT / SPONSOR       │               │     CAREGIVER / COMPANION   │
  │ (Diaspora / Family Member)  │               │      (Field Operations)     │
  └─────────────────────────┬───┘               └───┬─────────────────────────┘
                            │                       │
                            └───────────┬───────────┘
                                        ▼
                          ┌───────────────────────────┐
                          │    PATIENT PROFILE DATA   │
                          │   (Encrypted Health Logs) │
                          └───────────────────────────┘
```

---

## 2. Core MVP Features by User Role

### A. Sponsor / Client Portal (Web & Mobile)
* **Remote Booking & Scheduling:** Book appointments specifying patient pick-up, destination hospital, appointment duration, and specific care needs.
* **Live Care Tracking & Timeline:** Real-time status updates (e.g., *Picked Up*, *Arrived at Hospital*, *In Consultation*, *Pharmacy Cleared*, *Safely Home*).
* **Cross-Border & Local Payment Engine:** Multi-currency payment integration supporting **M-Pesa** (for local family members) and **Credit Cards / Stripe / PayPal** (for Diaspora sponsors).
* **Clinical Summary Feed:** Post-appointment summary uploaded by the caregiver (prescriptions purchased, follow-up date, vital signs if taken).

### B. Caregiver Field App (Mobile PWA or Native)
* **Trip Lifecycle Management:** Simple one-tap status updates with GPS location tagging at checkpoints.
* **Secure Patient Profile Access:** View emergency contacts, medical history, mobility notes, and doctor preferences for the assigned patient.
* **Structured Visit Logging:** Form for uploading receipt images (pharmacy), doctor notes, and audio/text summaries.
* **Panic / SOS Button:** Direct link to Ambucare operations dispatch in case of medical emergencies during transport.

### C. Operations & Dispatch Admin Dashboard (Web)
* **Caregiver Matching Engine:** Assign available certified caregivers based on location, language, and specialized skill requirements.
* **Live Fleet/Caregiver Map:** Real-time map monitoring ongoing accompaniment services.
* **Automated Client Notifications:** Trigger SMS/WhatsApp API updates directly to family members as caregivers move through trip checkpoints.

---

## 3. Recommended Technology Stack & Engineering Rationale

To launch quickly with high reliability and low upfront operational costs, an **Asset-Light, Cross-Platform Architecture** is recommended.

```
       FRONTEND                      BACKEND                      INFRASTRUCTURE
┌─────────────────────┐       ┌───────────────────┐       ┌─────────────────────────┐
│ Next.js (Web Admin) │       │ Node.js (TypeScript)│       │ PostgreSQL (Supabase)   │
├─────────────────────┤  ===> ├───────────────────┤  ===> ├─────────────────────────┤
│ React Native / Expo │       │ REST / GraphQL API│       │ Redis (Caching/Jobs)    │
│ (Client & Companion)│       │ NestJS Framework  │       │ AWS / GCP Container App │
└─────────────────────┘       └───────────────────┘       └─────────────────────────┘
```

| Layer | Recommended Technology | Why This Tech Choice? |
| :--- | :--- | :--- |
| **Mobile App (Client/Caregiver)** | **React Native (via Expo)** | **Single Codebase Efficiency:** Builds both Android and iOS apps simultaneously. High performance for map integrations and smooth UI, saving ~50% in development time. |
| **Web Admin & Portal** | **Next.js (React Framework)** | Excellent SEO for diaspora marketing, fast server-side rendering, and easy integration with administrative dashboards. |
| **Backend API** | **Node.js with NestJS (TypeScript)** | Scalable, structured architecture for real-time web socket events (live location updates) and seamless integration with third-party APIs. |
| **Database** | **PostgreSQL (via Supabase)** | Relational reliability for financial transactions and complex patient-trip relationships, combined with built-in Row-Level Security (RLS) for data protection. |
| **Local Payments** | **Daraja API (M-Pesa C2B/B2C)** | Native payment integration essential for any business operating in Kenya. |
| **Diaspora Payments** | **Stripe API / Flutterwave** | Supports seamless USD/GBP/EUR card payments from diaspora sponsors. |
| **Communication API** | **Twilio / WhatsApp Business API** | Automated SMS and WhatsApp messages sent to sponsors who don't want to install an app just to get trip updates. |

---

## 4. Architectural Best Practices & Data Privacy

1. **HIPAA & Data Protection Compliance:** Health data must be encrypted both in transit (TLS 1.3) and at rest (AES-256). In Kenya, compliance with the **Data Protection Act (2019)** is required when storing sensitive health-related records.
2. **Offline-First Capabilities for Caregivers:** Network connectivity in hospital basement clinics or rural areas can drop. The caregiver app must cache status updates locally and sync with the database once connectivity resumes.
3. **Graceful Fallbacks:** If the sponsor does not download the app, all primary status updates should seamlessly default to automated **WhatsApp notifications**.

---

## 5. Phased Software Delivery Roadmap

```
  MONTH 1: Core Foundation          MONTH 2: Field Testing           MONTH 3: Scale & Launch
 ┌────────────────────────┐        ┌───────────────────────┐        ┌───────────────────────┐
 │ • DB Schema & API      │        │ • Caregiver Field App │        │ • WhatsApp Integration│
 │ • Web Booking Engine   │ =====> │ • Admin Dispatch Panel│ =====> │ • Automated Metrics   │
 │ • M-Pesa Integration   │        │ • Live Pilot Testing  │        │ • Public App Rollout  │
 └────────────────────────┘        └───────────────────────┘        └───────────────────────┘
```

* **MVP Scope (Weeks 1–6):** Focus strictly on Web Booking, M-Pesa / Stripe payments, Admin Dispatch, and WhatsApp trip notifications.
* **Version 1.0 (Weeks 7–12):** Roll out dedicated React Native apps for Caregivers and Clients with live GPS tracking and medical report logs.