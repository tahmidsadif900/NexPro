# 🐾 PetMediCare™ Pro — Enterprise Full-Stack Veterinary Pharmacy & Tele-Pet Healthcare Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Self-Contained](https://img.shields.io/badge/100%25_Cloud_Ready-Zero_Lockin-emerald?style=for-the-badge)
![Commercial Grade](https://img.shields.io/badge/Ready_To_Sell-Enterprise_License-amber?style=for-the-badge)

**A 100% turnkey, commercial-grade, full-stack digital veterinary pharmacy platform featuring real-time clinical dosage calculation, drug-drug interaction safety checking, 24/7 AI emergency triage, prescription vault management, auto-refill subscriptions, multi-currency billing, printable PDF veterinary tax invoices, and a comprehensive Pharmacist/Admin control portal.**

</div>

---

## 📋 Executive Summary

**PetMediCare™ Pro** is engineered from the ground up for veterinary pharmaceutical retailers, animal hospital networks, pet care startups, and digital health dispensaries. It bridges pet parent e-commerce with strict veterinary clinical compliance.

### 🌟 Why This Web App Is 100% Ready To Sell (Commercial Assets):
1. **Zero External Services Needed To Run:** Runs out-of-the-box with an **embedded SQLite database** (WebAssembly engine, single file at `data/petmedicare.db`) plus a full REST API layer — no Postgres, no MongoDB, no Redis, no cloud DB account, zero monthly fees, works on any machine in any country.
2. **Interactive Clinical Tool Suite:**
   - ⚡ **Veterinary Dosage Formula Engine (`/dosage-calculator`):** Body weight (kg/lbs) & species-specific milligram calculator.
   - ⚠️ **Drug Interaction & Contraindication Matrix (`/interaction-checker`):** Evaluates multi-drug combinations with severity alerts (🟢 Safe, 🟡 Caution, 🔴 Severe Contraindication).
   - 🚨 **24/7 AI Emergency Vet Assistant (`/emergency-vet`):** Evaluates poison ingestion (chocolate, grapes, lilies) and acute symptoms.
   - 🐾 **PawPassport™ Pet Medical Vault (`/pets`):** Full multi-pet manager with allergy and chronic condition tracking.
   - 📋 **Prescription (Rx) Verification System (`/prescriptions`):** Paper slip upload, refill counters, and pharmacist approvals.
   - 🩺 **Tele-Vet Online Video Consultation Booking (`/vet-consult`):** Multi-doctor scheduling with consultation fee conversion.
   - 💳 **Enterprise Multi-Payment Checkout (`/checkout`):** 3D visual card simulation, bKash Direct, Nagad Direct, Cash on Delivery, and Pet Insurance direct claim billing.
   - 📄 **Official Printable Veterinary Tax Invoice (PDF):** Auto-generated using `jsPDF` and `jspdf-autotable` with QR code, pharmacist signature, and itemized breakdown.
   - 👨‍⚕️ **Supervising Pharmacist & Admin Portal (`/admin`):** Live revenue analytics, inventory management, product CRUD, batch tracker, and order fulfillment status changer.
   - 💱 **Multi-Currency Engine:** Instant live conversion across USD ($), Bangladeshi Taka BDT (৳), Euro (€), and British Pound (£).

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Key Capabilities |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | Server-Side Rendering (SSR), Server API Routes, Client Components |
| **Language** | TypeScript 5.6 | 100% Strict Type Safety, Interfaces for Products, Orders, Prescriptions, Pets |
| **Styling** | Tailwind CSS + Lucide Icons | Responsive Mobile-First Design, Micro-Interactions, 3D CSS Card Transforms |
| **Invoice Engine** | jsPDF & jspdf-autotable | Client-side Vector PDF Generation with Dispensing Seals & QR Codes |
| **Animation & FX** | canvas-confetti | Celebration effects on order completion |
| **State Management** | React Context + LocalStorage Sync | Persistent Cart, Currency, Authentication Role Switcher, Notifications |
| **Database** | Embedded SQLite (sql.js WebAssembly) | Single-file `data/petmedicare.db`, auto-created & auto-seeded on first run, survives restarts, zero native binaries |
| **Authentication** | NextAuth v5 (JWT, Credentials + optional Google/Apple) | Role-based access control (CUSTOMER / VET / ADMIN) enforced in Edge middleware |
| **Runtime Port** | `0.0.0.0:3000` | Full Cloud & Docker Container Compatibility |

---

## 📁 System Architecture & Routes

```text
NexPro/
├── app/
│   ├── page.tsx                      # Super Pro Home (Hero, Species Selector, Flash Deals, Dosage Preview, AI Triage)
│   ├── layout.tsx                    # Root Layout with Context Providers (Currency, Cart, Auth, Notifications)
│   ├── globals.css                   # Tailwind base & 3D card perspective classes
│   ├── products/
│   │   ├── page.tsx                  # Product Catalog (Search, Multi-Filter by Species, Rx, Form, Category, Price)
│   │   └── [id]/page.tsx             # Full Product Details (Dosage Tables, Administration Guide, Refills, Reviews)
│   ├── checkout/
│   │   └── page.tsx                  # Checkout Flow (Address, Pet attachment, Card 3D, bKash, Nagad, COD, Insurance)
│   ├── order-confirmation/[id]/
│   │   └── page.tsx                  # Live Fulfillment Stepper & PDF Invoice Downloader
│   ├── dosage-calculator/
│   │   └── page.tsx                  # Standalone Interactive Veterinary Dosage Formula Engine
│   ├── interaction-checker/
│   │   └── page.tsx                  # Multi-Drug Safety Contraindication Matrix
│   ├── emergency-vet/
│   │   └── page.tsx                  # 24/7 AI Emergency Symptom Triage Assistant
│   ├── pets/
│   │   └── page.tsx                  # PawPassport™ Multi-Pet Health Profile Manager
│   ├── prescriptions/
│   │   └── page.tsx                  # Prescription Vault & Refill Hub
│   ├── vet-consult/
│   │   └── page.tsx                  # Tele-Vet Online Video Consultation Booking
│   ├── admin/
│   │   └── page.tsx                  # Pharmacist Admin Portal (Revenue Analytics, Product CRUD, Rx Approvals)
│   ├── track-order/
│   │   └── page.tsx                  # Cold-Chain GPS Tracking & Temperature Monitor
│   ├── about/
│   │   └── page.tsx                  # Veterinary Pharmacy License & ISO Credentials
│   ├── faq/
│   │   └── page.tsx                  # Patient FAQ & Refill Policies
│   └── api/                          # REST API Endpoints
│       ├── products/route.ts         # GET (Filter, Search, Sort), POST (Add new medicine)
│       ├── products/[id]/route.ts    # GET, PUT, DELETE product
│       ├── orders/route.ts           # GET (All orders), POST (Place new order)
│       ├── orders/[id]/route.ts      # PUT (Update order fulfillment status)
│       ├── prescriptions/route.ts    # GET, POST, PUT (Verify/Reject prescription)
│       ├── ai-vet/route.ts           # POST (Real-time clinical symptom evaluation & triage)
│       └── stats/route.ts            # GET (Admin dashboard live revenue and KPI metrics)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                # Sticky Nav, Live Search Dropdown, Currency Switcher, Role Switcher
│   │   └── Footer.tsx                # Veterinary Certifications, Payment Badges, Newsletter with Promo Code
│   ├── products/
│   │   ├── ProductCard.tsx           # Product card with Rx badge, quick add, wishlist heart, dose button
│   │   ├── DosageCalculatorModal.tsx # Instant popup dose calculator on product cards
│   │   └── RxUploadModal.tsx         # Modal for attaching/uploading prescription slip
│   ├── cart/
│   │   └── CartDrawer.tsx            # Slide-over cart drawer with free shipping bar, coupons, auto-refill
│   └── checkout/
│       ├── PaymentCardForm.tsx       # 3D Visual card with front/back flip on CVV
│       ├── MobilePaymentForm.tsx     # bKash / Nagad / Insurance simulator
│       └── InvoiceModal.tsx          # Printable Veterinary Tax Invoice & Dispensing Slip
├── lib/
│   ├── types.ts                      # Full TypeScript interfaces
│   ├── utils.ts                      # PDF generator, calculateDosage, formatting helpers
│   ├── sqlite.ts                     # Embedded SQLite engine (sql.js/WASM) + schema + file persistence
│   ├── db.ts                         # Prisma-style data client on the embedded SQLite store
│   ├── dataAccess.ts                 # Repository layer (products, orders, Rx, analytics) + static fallbacks
│   ├── seed.ts                       # First-run auto-seed (catalog, demo order/Rx, demo accounts)
│   ├── hooks/
│   │   └── useProducts.ts            # Client hook: live server catalog with instant bundled fallback
│   ├── data/
│   │   ├── initialProducts.ts        # 40+ authentic veterinary pharmaceutical catalog
│   │   ├── interactionsData.ts       # Clinical drug interaction database
│   │   ├── vetsData.ts               # Licensed DVM veterinary doctors
│   │   ├── samplePets.ts             # Demo pet profiles & verified reviews
│   │   └── triageKnowledge.ts        # Critical emergency poison and triage knowledge base
│   └── store/
│       ├── currencyContext.tsx       # Multi-currency provider (USD, BDT, EUR, GBP)
│       ├── cartContext.tsx           # Cart state, coupons, auto-refills, free shipping thresholds
│       ├── authContext.tsx           # User profile, role switcher, saved pets, prescriptions, orders
│       └── notificationsContext.tsx  # Toast alert notification system
├── package.json
├── tailwind.config.js
└── next.config.js
```

---

## 🚀 Quick Start (Local & Production)

### Option A — Hosted Handoff (Buyer installs NOTHING)
Run the production server on any always-on machine/VPS and hand the buyer just a **URL + admin credentials**:

```bash
npm install
npm run build
npm start            # app is live on http://<your-server>:3000
```

Then send the buyer:
- **Store URL** — e.g. `https://petshop.example.com` (buyer opens it in any browser, any device)
- **Admin login** — `admin@petmedicare.pro` / `Admin@123` → full control console at `/admin`
  (change the password in the DB before handing over, or create a new account at `/auth/register`)

The buyer then manages the entire business from the browser: catalog, prices,
stock, order pipeline, prescription approvals, revenue analytics. No software
to install on their side — the database lives on the server you run.

### Option B — Self-Hosted (buyer runs it themselves)

### 1. Installation
```bash
# Clone repository
git clone https://github.com/tahmidsadif900/NexPro.git
cd NexPro

# Install dependencies
npm install
```

### 2. Run in Development Mode
```bash
npm run dev
# App listens on http://localhost:3000 (binds to 0.0.0.0:3000)
```
> No database setup required. On the first API request the app automatically
> creates `data/petmedicare.db`, builds the schema and seeds the catalog, a
> demo order, a demo prescription and the demo accounts below.

**Demo accounts (auto-seeded on first run):**

| Role | Email | Password | Access |
|---|---|---|---|
| Pharmacist / Admin | `admin@petmedicare.pro` | `Admin@123` | Full admin console (`/admin`) |
| Pet Parent / Customer | `customer@petmedicare.pro` | `Customer@123` | Customer dashboard |

Useful scripts:
```bash
npm run seed        # (re)seed the database (idempotent)
npm run db:reset    # wipe catalog/orders/Rx and reseed from scratch
```

### 3. Production Build & Start
```bash
npm run build
npm start
```
> **Production checklist:** set a strong `AUTH_SECRET` (`openssl rand -base64 32`)
> and your public URL in `NEXTAUTH_URL`, and change the seeded passwords.

---

## 🌐 1-Click Deployment Options

### Deploy to Vercel
1. Push this repository to your GitHub account.
2. Go to [Vercel](https://vercel.com) and click **"New Project"**.
3. Import `NexPro` and click **"Deploy"** (zero custom build settings needed).

> ⚠️ **Storage note:** Vercel's filesystem is ephemeral, so the SQLite file
> (orders, admin edits) resets on every deployment. For persistent multi-user
> data, prefer the Docker/VPS option below — or swap the embedded SQLite layer
> (`lib/sqlite.ts` + `lib/db.ts`) for a hosted Postgres in one place.

### Deploy with Docker / Any VPS (Recommended for persistent data)
```dockerfile
FROM node:18-alpine AS runner
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 💰 Monetization & Resale Value

This web application can be immediately sold, licensed, or white-labeled as:
1. **Turnkey E-Commerce Platform for Veterinary Pharmacies & Pet Clinics** ($1,500 - $5,000+ per sale).
2. **SaaS Tele-Pet Care & Prescription Refill Platform** (Recurring monthly subscription model).
3. **Animal Hospital Pharmacy Management System** with digital Rx dispatching and cold-chain parcel tracking.

---

## 📜 License
MIT License. 100% free to sell, rebrand, white-label, and deploy commercially!
