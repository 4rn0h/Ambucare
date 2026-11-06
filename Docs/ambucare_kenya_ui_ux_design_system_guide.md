# Ambucare Kenya: Senior UI/UX Design System & Guide

**Role:** Lead UI/UX Product Designer & Frontend Architect  
**Target Audience:** Kenyan Diaspora, Urban Professionals, Elderly/Infirm Patients, Field Caregivers, Hospital Dispatchers  
**Design Goal:** Build immediate trust, calm anxiety, ensure clarity across low-literacy or aging users, and streamline complex multi-step logistics.

---

## 1. UX Strategy & Design Rationale

Healthcare accompaniment involves **vulnerability, distance, and health anxieties**. When a child in London or Nairobi pays for their elderly mother's chemotherapy trip in Nakuru, the design must evoke:
1. **Clinical Reliability:** "My parent is in safe, professional medical hands."
2. **Warmth & Empathy:** "This isn't a cold taxi service; it's a companion who cares."
3. **High Transparency:** "I know exactly where my mom is at every minute of her hospital visit."

---

## 2. Color Palette & Typography

### A. Color Palette Strategy

Healthcare applications often fall into the trap of feeling sterile (pure clinical white and hospital blue). For Ambucare, we blend **Medical Blue** with **Teal Green** (signifying healing and growth) and a **Warm Amber Warmth** accent.

```
┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐   ┌─────────────────┐
│  TEAL BLUE      │   │  FOREST TEAL    │   │ WARM SUNBURST   │   │ CLOUD WHITE     │
│  Primary        │   │  Secondary      │   │ Accent/CTA      │   │ Background      │
│  #0866FF        │   │  #0F766E        │   │ #F59E0B         │   │ #F8FAFC         │
└─────────────────┘   └─────────────────┘   └─────────────────┘   └─────────────────┘
```

| Color Tokens | Hex Code | Semantic Role & UX Rationale |
| :--- | :--- | :--- |
| **Primary (Teal Blue)** | `#0D5C75` / `#0866FF` | **Trust & Professionalism.** Blue calms medical anxiety and communicates high security and clinical reliability. |
| **Secondary (Forest Teal)** | `#0F766E` | **Health & Peace of Mind.** Evokes vitality, healing, and nature. Used for success states, confirmed bookings, and health logs. |
| **Accent (Warm Amber)** | `#F59E0B` | **Human Warmth & Attention.** Used for primary Call-to-Action (CTA) buttons ("Book Caregiver Now"), urgent alerts, and active trip updates. |
| **Background (Slate Tint)** | `#F8FAFC` | **Soft Contrast.** Avoids harsh `#FFFFFF` glare; reduces eye strain for elderly users viewing mobile screens in outdoor conditions. |
| **Text Primary (Charcoal)** | `#0F172A` | High-contrast contrast ratios (WCAG AAA compliant) for legibility by aging users. |

### B. Typography Scale
* **Font Family:** `Inter` or `Plus Jakarta Sans` (Sans-serif).
* **Rationale:** Clean, highly legible at small sizes, excellent numeric tabular display for time/vitals, and widespread language support for English and Swahili UI elements.

---

## 3. Updated Next.js Frontend Folder Structure

The frontend structure has been updated to include **Public Marketing & Trust Pages** (`Home`, `About`, `Services`, `Contact`) alongside our existing application routes:

```
ambucare-frontend/
├── src/
│   ├── app/
│   │   ├── (public)/                     # Route Group: Marketing & Public Pages
│   │   │   ├── page.tsx                  # HOME: Value proposition, CTA, Diaspora social proof
│   │   │   ├── about/
│   │   │   │   └── page.tsx              # ABOUT: Team, mission, safety protocols, story
│   │   │   ├── services/
│   │   │   │   └── page.tsx              # SERVICES: Medical escort, chronic care, home checkups
│   │   │   └── contact/
│   │   │       └── page.tsx              # CONTACT: Direct line, WhatsApp support, emergency info
│   │   ├── (auth)/                       # Auth Routes (Login, Register, OTP)
│   │   ├── (dashboard)/                  # Client / Sponsor Dashboard
│   │   ├── admin/                        # Operations & Dispatch Desk
│   │   └── caregiver/                    # Caregiver PWA Views
│   ├── components/
│   │   ├── public/                       # Public Page UI Components
│   │   │   ├── HeroSection.tsx
│   │   │   ├── ServiceCard.tsx
│   │   │   ├── DiasporaTestimonials.tsx
│   │   │   ├── PricingCalculator.tsx
│   │   │   └── ContactForm.tsx
│   │   ├── ui/                           # Base Design System Components (Shadcn/Tailwind)
│   │   │   ├── button.tsx
│   │   │   ├── badge.tsx
│   │   │   ├── stepper.tsx
│   │   │   └── timeline.tsx
│   │   ├── booking/                      # Multi-step Booking Widgets
│   │   └── tracking/                     # Live Map & WhatsApp Notification Previews
```

---

## 4. Page-by-Page Design Specifications

### A. Home Page (`/`)
* **Hero Section:** High-emotion imagery showing a warm, professional caregiver accompanying an elder in a Kenyan hospital context. 
* **Headline:** *"Never Let Your Loved Ones Walk Into a Hospital Alone."*
* **Primary CTA:** "Book a Companion in 2 Minutes" (Warm Amber button).
* **Key Widgets:**
  1. **Dual Target Selector:** "I need care for a parent in Kenya" vs "I am booking for myself".
  2. **Diaspora Trust Badge:** *"Trusted by 500+ Kenyan families in the US, UK, EU, and Gulf."*
  3. **3-Step How It Works:** Booking $\rightarrow$ Escort & Live Updates $\rightarrow$ Safe Home Return.

### B. About Us Page (`/about`)
* **Core Message:** Bridging distance and honoring family responsibility in modern Africa.
* **Safety & Rigor Section:** Clear badges for Caregiver Background Checks, First Aid/Basic Life Support (BLS) Certifications, and Data Privacy compliance.
* **Leadership & Team:** Founders, registered nurses on staff, and medical advisors.

### C. Services Page (`/services`)
* **Interactive Service Grid:**
  1. **One-Off Medical Escort:** Pick-up, appointment accompaniment, prescription pickup, home return.
  2. **Chronic Care Subscription:** Weekly/Monthly packages for Renal Dialysis, Chemotherapy, and Physiotherapy.
  3. **Post-Discharge Home Transition:** Assisting patients leaving the hospital back to home setup.
* **Transparent Pricing Calculator:** Allows clients to estimate trip costs based on pickup location, hospital, and duration.

### D. Contact Page (`/contact`)
* **Multi-Channel Contact Cards:**
  * **WhatsApp Support:** Instant chat trigger for Diaspora users.
  * **24/7 Dispatch Desk Phone:** Direct call link for urgent requests.
  * **Interactive Office Map:** Physical location in Nairobi for walk-in inquiries.

---

## 5. Mobile & Micro-Interaction Guidelines

1. **Thumb-Zone Optimization:** In the Caregiver Field View (`/caregiver`), all status update buttons ("Arrived at Hospital", "Doctor Complete") are placed within the bottom 30% of the screen for single-handed use while walking with a patient.
2. **High-Visibility Status Badges:** Use clear color tags for trip statuses:
   * `Pending` $\rightarrow$ Soft Yellow
   * `En Route` $\rightarrow$ Vibrant Blue
   * `In Consultation` $\rightarrow$ Purple Accent
   * `Completed` $\rightarrow$ Emerald Green
3. **WhatsApp Preview Cards:** Give sponsors visually appealing preview renders of updates so they know what notifications will look like before booking.

---

## 6. Summary of UI/UX Decisions

| UX Choice | Rationale | Business Impact |
| :--- | :--- | :--- |
| **Teal & Amber Color Scheme** | Combines clinical security with human warmth. | Higher trust and conversion rates among emotional buyers. |
| **Dedicated Marketing Sub-routes** | Separates static public marketing from complex app dashboards. | Boosts SEO rankings for terms like "elderly care Nairobi". |
| **Large Tap Targets (Min 48px)** | Ensures ease of use for elderly family members or rushed caregivers. | Reduced input errors during booking or status updates. |