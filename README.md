# 🐾 PetMediCare — Full-Stack Pet Medicine E-Commerce Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=for-the-badge&logo=stripe&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[![Live Demo](https://img.shields.io/badge/🚀_Live_Demo-Visit_Site-green?style=for-the-badge)](YOUR_VERCEL_URL_HERE)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**A modern, blazing-fast, and fully responsive e-commerce platform built exclusively for pet medicines and healthcare products.**

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Routes](#-api-routes)
- [Database Schema](#-database-schema)
- [Deployment](#-deployment)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🎯 Overview

**PetMediCare** is a production-grade, full-stack web application designed to make purchasing pet medicines and healthcare products seamless, secure, and delightful. Built with cutting-edge technologies, it offers a blazing-fast shopping experience with server-side rendering, real-time inventory management, and secure payment processing.

> 🐶 Whether it's medicine for your furry friend, supplements for your bird, or healthcare essentials for your cat — PetMediCare has got them covered.

---

## ✨ Key Features

### 🛍️ Shopping Experience
- [x] Browse medicines by pet category (Dog, Cat, Bird, Fish, etc.)
- [x] Advanced search with real-time filtering and sorting
- [x] Product detail pages with dosage info and side effects
- [x] Smart cart with quantity management
- [x] Wishlist / Save for later
- [x] Flash sales and discount coupons

### 👤 User Management
- [x] Email/Password & Social Authentication (Google, GitHub)
- [x] User profile and address management
- [x] Order history with real-time status tracking
- [x] Prescription upload for restricted medicines

### 💳 Payment & Orders
- [x] Stripe payment integration (Card, Apple Pay, Google Pay)
- [x] Cash on Delivery (COD) option
- [x] Order confirmation via email
- [x] Automated invoice generation (PDF)

### 📊 Admin Dashboard
- [x] Product CRUD operations with image upload
- [x] Inventory management with low-stock alerts
- [x] Order management and status updates
- [x] Sales analytics with charts and graphs
- [x] Customer management

### ⚡ Performance & SEO
- [x] Server-Side Rendering (SSR) & Static Generation (SSG)
- [x] Image optimization with Next.js Image
- [x] Lighthouse score: 95+
- [x] Dynamic meta tags for each product (SEO optimized)

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Framework** | Next.js 15 | Full-stack React framework |
| **Language** | TypeScript | Type-safe development |
| **Styling** | Tailwind CSS 4 + shadcn/ui | Modern responsive UI |
| **Database** | Supabase (PostgreSQL) | Relational data storage |
| **Authentication** | Supabase Auth | Secure user management |
| **Storage** | Supabase Storage | Product image hosting |
| **ORM** | Prisma / Supabase Client | Database queries |
| **Payments** | Stripe API | Secure transactions |
| **State Mgmt** | Zustand / React Context | Client-side state |
| **Forms** | React Hook Form + Zod | Validation & forms |
| **Deployment** | Vercel | CI/CD & hosting |
| **Version Control** | Git + GitHub | Code management |

---

## 📁 Project Structure

```text
pet-medicine-app/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth pages (login, register)
│   │   ├── login/
│   │   └── register/
│   ├── (shop)/                   # Main shop layout
│   │   ├── page.tsx              # Homepage
│   │   ├── products/
│   │   │   ├── page.tsx          # All products listing
│   │   │   └── [slug]/           # Individual product page
│   │   ├── categories/
│   │   └── search/
│   ├── cart/                     # Shopping cart
│   ├── checkout/                 # Checkout flow
│   ├── orders/                   # Order history
│   ├── dashboard/                # User dashboard
│   ├── admin/                    # Admin panel
│   │   ├── products/
│   │   ├── orders/
│   │   └── analytics/
│   └── api/                      # API routes
│       ├── products/
│       ├── orders/
│       ├── payments/
│       └── auth/
├── components/                   # Reusable components
│   ├── ui/                       # shadcn/ui components
│   ├── layout/                   # Navbar, Footer, Sidebar
│   ├── products/                 # Product cards, filters
│   ├── cart/                     # Cart items, summary
│   └── shared/                   # Buttons, Modals, Toasts
├── lib/                          # Utilities & configs
│   ├── supabase/                 # Supabase client
│   ├── stripe/                   # Stripe config
│   ├── validations/              # Zod schemas
│   └── utils.ts                  # Helper functions
├── hooks/                        # Custom React hooks
├── types/                        # TypeScript interfaces
├── public/                       # Static assets
├── supabase/                     # Supabase migrations
│   └── migrations/
├── .env.local                    # Environment variables
├── tailwind.config.ts            # Tailwind configuration
├── next.config.mjs               # Next.js configuration
└── package.json
