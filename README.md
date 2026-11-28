# Light of Human Welfare Society (LOHWS) Platform

> **Registered Social Welfare Society — Jabalpur, Madhya Pradesh, India**  
> Serving children, patients, and families with free education, healthcare, and humanitarian aid since 2016.

---

## 🛠️ Technology Architecture

* **Frontend**: Next.js 15 (React 19, TypeScript) + Tailwind CSS + Lucide Icons
* **Design Scheme**: Terracotta (`#de885d`), Deep Teal (`#0f766e`), Warm Canvas (`#fbf7ee`)
* **Database**: PostgreSQL on **Neon Serverless**
* **ORM**: Prisma ORM with connection pooling
* **API Documentation**: **Swagger / OpenAPI 3.0** (`/api-docs`)
* **Storage**: Cloudflare R2 (for 30-sec videos and proofs)
* **Payments**: Direct PNB UPI (`7999854880m@pnb`, 0% commission) + Razorpay
* **Receipts**: Automated signed 80G PDF receipts (`@react-pdf` / `pdfkit`)
* **Mobile App**: Reserved placeholder in `mobile-app/` (No active development)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Generate Prisma Client & Migrate
Your Neon PostgreSQL connection string is pre-configured in `.env`:
```bash
npx prisma generate
npx prisma db push
```

### 3. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the website.

---

## 📍 Key Routes & Workspaces

| Route | Purpose | Audience |
| :--- | :--- | :--- |
| **`/`** | Public Website (Hero, About, Programs, Gallery, Donate) | General Public & Donors |
| **`/campaigns`** | Live Verified Fundraisers Catalog with Progress Bars | Donors & Well-wishers |
| **`/campaigns/request`** | Mobile OTP-verified Fundraiser Request Form | People Seeking Urgent Help |
| **`/admin`** | Super Admin Governance Desk (Approvals, Fraud Freeze, Audit) | Mr. Santosh Paraste (`+91 79998 54880`) |
| **`/field-ops`** | Ground Team Operations (Ranjhi, Adhartal, Garha & Warehouse) | LOHWS Field Officers |
| **`/donor`** | Donor History & Instant 80G PDF Receipt Downloads | Contributing Donors |
| **`/beneficiary`** | Requirement Taker Mobile Tracking (`Submitted ➔ Delivered`) | Beneficiaries & Students |
| **`/api-docs`** | Interactive **Swagger (OpenAPI 3.0)** UI | Developers & API Testers |

---

## 📞 Official Contacts
* **Location**: Jabalpur, Madhya Pradesh, India
* **Admin Mobile**: +91 79998 54880
* **Official UPI**: `7999854880m@pnb`
