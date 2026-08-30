# 🐾 PetMediCare Pro — Buyer Handoff

This document is what you (the seller) send to the buyer after the sale.
Everything the buyer needs to run their pet-medicine store — **nothing to install**.

---

## 1. What you bought

A complete, production-grade pet medicine sales platform:

- 🛒 **Online pharmacy storefront** — medicine catalog, search & filters, cart,
  multi-currency checkout (card / bKash / Nagad / Cash-on-Delivery / insurance),
  PDF tax invoice on every order
- 📋 **Prescription (Rx) verification system** — customers upload vet slips,
  your pharmacist approves or rejects them in one click
- 👨‍️ **Admin / Pharmacist console** — revenue analytics, inventory management
  (add medicines, adjust stock, delete), order fulfillment pipeline
  (placed → review → approved → dispensed → out for delivery → delivered),
  batch & expiry tracking
- 🩺 **Clinical tool suite** — dosage calculator, drug-interaction checker,
  24/7 AI emergency triage, tele-vet booking
- 📍 **Order tracking** — every order has a tracking number the customer
  can check from any device
- 🔐 **Role-based accounts** — ADMIN / VET / CUSTOMER, secured login

## 2. Getting started (zero installation)

The store is already running. You only need **one link**:

| What | Where |
|---|---|
| **Welcome / setup page** | *(insert your live URL + `/welcome` — e.g. https://yourstore.example.com/welcome)* |

Open that page in any browser (desktop, tablet, or phone). It shows your
store credentials with a copy button, a tour of everything included, and a
5-minute first-steps checklist. Log in at `/auth/login` with the admin
account → you land in the full control console at `/admin`.

<details>
<summary>Credentials (shown on the /welcome page too)</summary>

- **Admin / owner:** `admin@petmedicare.pro` / `Admin@123`
- **Customer demo:** `customer@petmedicare.pro` / `Customer@123`

</details>

### ⚠️ First things to do (5 minutes)
1. **Change the admin password** — register a new account at `/auth/register`
   with your own email, promote it to admin in the database, or reset via the
   password-reset flow.
2. **Set your branding** — store name, colors and logo live in `app/layout.tsx`,
   `components/layout/Navbar.tsx` and `components/layout/Footer.tsx`.
3. **Adjust the catalog** — add your real medicines in `/admin` → Inventory
   (the seeded catalog is sample data).
4. **Set your payment details** — wire bKash/Nagad/card to your merchant
   accounts in `app/checkout/page.tsx`.

## 3. Keeping the store online (one command)

The whole platform — website + database — is a single application. To run it
on any server (or to restart it), one command is enough:

```bash
./start.sh
```

…or with Docker:

```bash
docker compose up -d --build
```

The database is a single file (`data/petmedicare.db`). **Backing up your
business = copying that one file.** No database server, no cloud bill,
no external accounts.

## 4. What you own

100% of the source code (MIT-licensed). Modify it, extend it, resell it,
white-label it for other clinics — it's yours.
