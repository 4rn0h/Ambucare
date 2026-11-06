# Ambucare Kenya: Development Walkthrough & Technical Status

**Document Version:** 1.0  
**Date:** November 2026  
**Repository State:** Monorepo Initialized (`setup_monorepo.sh`)  

---

## 1. How to Run and Test the Current Setup

To verify the monorepo architecture and test the public marketing pages (`Home`, `About`, `Services`, `Contact`, `How It Works`, `Pricing`, `Legal`), follow these steps from your terminal inside the `Ambucare` root folder.

### Step 1: Install Dependencies
Ensure you have **Node.js** (v18+) and **Docker / Docker Compose** installed on your system. Run:

```bash
# Install Node workspace dependencies across all monorepo apps and packages
npm install
```

### Step 2: Spin Up Infrastructure Services (PostgreSQL + Redis)
Start the PostgreSQL (PostGIS) database and Redis queue instances in background mode:

```bash
docker-compose up -d postgres redis
```

* **PostgreSQL:** Running on `localhost:5432` (`ambucare_db`)
* **Redis:** Running on `localhost:6379`

### Step 3: Run the Monorepo Development Servers

You can launch individual applications or use the root `Makefile` triggers:

#### Option A: Run Everything via Makefile
```bash
make dev
```

#### Option B: Run Apps Individually in Separate Terminal Tabs

1. **FastAPI Backend API (Port 8000):**
   ```bash
   npm run dev:api
   # Or directly: cd apps/api && uvicorn app.main:app --reload --port 8000
   ```
   * **Interactive API Docs (Swagger UI):** Open [http://localhost:8000/docs](http://localhost:8000/docs)
   * **Health Check Endpoint:** Open [http://localhost:8000/health](http://localhost:8000/health)

2. **Web Portal & Public Marketing Pages (Port 3000):**
   ```bash
   npm run dev:web
   ```
   * **Home Landing Page:** Open [http://localhost:3000](http://localhost:3000)
   * **About Us Page:** Open [http://localhost:3000/about](http://localhost:3000/about)
   * **Services & Estimator:** Open [http://localhost:3000/services](http://localhost:3000/services)
   * **How It Works:** Open [http://localhost:3000/how-it-works](http://localhost:3000/how-it-works)
   * **Pricing Plans:** Open [http://localhost:3000/pricing](http://localhost:3000/pricing)
   * **Contact Page:** Open [http://localhost:3000/contact](http://localhost:3000/contact)
   * **Privacy & Compliance:** Open [http://localhost:3000/legal/privacy](http://localhost:3000/legal/privacy)

3. **Admin Operations Console (Port 3001):**
   ```bash
   npm run dev:admin
   ```
   * Open [http://localhost:3001](http://localhost:3001)

4. **Caregiver Field PWA (Port 3002):**
   ```bash
   npm run dev:caregiver
   ```
   * Open [http://localhost:3002](http://localhost:3002)

---

## 2. Executive Summary of What Has Been Accomplished

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           COMPLETED FOUNDATIONS                         │
├─────────────────────────────────────────────────────────────────────────┤
│  ✅ Product Requirements Document (PRD) & Non-Functional Specs          │
│  ✅ Senior UI/UX Design System (Teal #0D5C75, Forest #0F766E, Amber)    │
│  ✅ Final Domain-Driven Modular Monolith Blueprint (FastAPI + Next.js)  │
│  ✅ Shell Automation Script (`setup_monorepo.sh`) Executed              │
│  ✅ Frontend Public Marketing Suite (`apps/web/src/app/(public)/`)      │
│  ✅ Isolated Application Scaffolds (`web`, `admin`, `caregiver`, `api`) │
└─────────────────────────────────────────────────────────────────────────┘
```

1. **System Architecture & Strategy:** Established a 10-step Pareto-optimized implementation roadmap balancing local Kenyan logistics with diaspora funding requirements.
2. **Domain-Driven Backend Setup (`apps/api`):** Scaffolded a modular monolith containing 16 core business domains (`identity`, `patients`, `consent`, `caregivers`, `bookings`, `pricing`, `dispatch`, `trips`, `tracking`, `clinical`, `payments`, `notifications`, `incidents`, `facilities`, `audit`, `reporting`).
3. **Decoupled Frontend Monorepo:** Separated public marketing and sponsor management (`apps/web`), high-security admin dispatch (`apps/admin`), and caregiver field PWA (`apps/caregiver`).
4. **Complete Public Marketing & Conversion Funnel:** Built production-grade React/Next.js pages for `Home`, `About`, `Services`, `How It Works`, `Pricing`, `Contact`, and `Legal` using our healthcare design tokens.

---

## 3. Immediate Next Steps & Development Roadmap

Now that the public marketing frontend and repository infrastructure are in place, the immediate focus shifts to core transactional logic and backend integrations:

```
┌─────────────────────────────────────────────────────────────────────────┐
│                       IMMEDIATE TECHNICAL NEXT STEPS                     │
└─────────────────────────────────────────────────────────────────────────┘
                                     │
         ┌───────────────────────────┼───────────────────────────┐
         ▼                           ▼                           ▼
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│ 1. DB & MODELS  │         │ 2. API CLIENT   │         │ 3. PAYMENTS &   │
│  SQLAlchemy ORM │  ───►   │  OpenAPI Spec   │  ───►   │   BOOKING ENGINE│
│  & Migrations   │         │  Auto-Generation│         │ M-Pesa & Stripe │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

### Phase 1: Database ORM Models & Alembic Migrations (Week 1)
* **Tasks:**
  1. Define SQLAlchemy async ORM models in `apps/api/app/modules/` for `identity` (`User`), `patients` (`Patient`), `bookings` (`Booking`), `trips` (`Trip`, `TripEvent`), and `payments` (`LedgerAccount`, `PaymentIntent`).
  2. Run initial Alembic migration to create tables in PostgreSQL:
     ```bash
     cd apps/api && alembic revision --autogenerate -m "Initial schema" && alembic upgrade head
     ```

### Phase 2: OpenAPI Client Generation & Auth Plumbing (Week 2)
* **Tasks:**
  1. Complete FastAPI JWT authentication endpoints (`apps/api/app/modules/identity/router.py`) supporting Phone + OTP and Email + Password.
  2. Run the OpenAPI exporter script to generate type-safe frontend hooks in `packages/api-client`:
     ```bash
     make gen-client
     ```
  3. Wire Next.js server-side `httpOnly` session cookies in `apps/web/src/app/api/auth/session/route.ts`.

### Phase 3: Multi-Step Booking Wizard & Payment Gateways (Week 3)
* **Tasks:**
  1. Build the interactive multi-step booking wizard UI in `apps/web/src/features/booking/`.
  2. Implement Safaricom M-Pesa Daraja STK Push integration (`apps/api/app/integrations/payments/mpesa_daraja.py`).
  3. Implement Stripe payment intents for diaspora card checkout.
  4. Wire signature-verified webhook endpoints in `apps/api/app/webhooks/mpesa.py`.

---

## 4. Quick Commands Cheat Sheet

| Command | Action |
| :--- | :--- |
| `npm run dev:web` | Starts Next.js Sponsor & Public Portal (`http://localhost:3000`) |
| `npm run dev:admin` | Starts Next.js Admin Operations Console (`http://localhost:3001`) |
| `npm run dev:caregiver` | Starts Next.js Caregiver Field PWA (`http://localhost:3002`) |
| `npm run dev:api` | Starts FastAPI Backend Service (`http://localhost:8000/docs`) |
| `docker-compose up -d` | Starts PostgreSQL (PostGIS) and Redis services |
| `make gen-client` | Exports OpenAPI schema from FastAPI and regenerates TypeScript client |
