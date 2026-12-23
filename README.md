# ANJORA TECHNOLOGIES — Full-Stack Creative Technology Agency Website

Complete, database-driven MERN full-stack website and 30-module Admin Dashboard for **ANJORA TECHNOLOGIES**.

Every editable piece of content (branding, theme colors, fonts, navigation, hero copy/media, about, statistics, services, projects, technologies, development process, benefits, freelancing platforms, testimonials, team, blog, pricing, FAQs, footer, social links, SEO metadata, legal policies, and homepage section ordering) is stored in **MongoDB** and managed through the protected **Admin Dashboard**. Nothing editable is hardcoded inside React components.

---

## Architecture

```text
Technology/
├── backend/   # Express.js + Mongoose MVC REST API (29 MongoDB models, JWT RBAC, Cloudinary, Nodemailer/Resend, Zod, Jest+Supertest)
└── client/    # React.js + Vite + Tailwind CSS + GSAP + Framer Motion + Three.js (R3F) + Lenis + Recharts
```

> **Note:** The existing `backend/` folder was extended in place without duplicating models or routes.

---

## Quick Start (Local Development)

### 1. Backend (`backend/`)
```bash
cd backend
npm install
cp .env.example .env      # fill in MONGODB_URI, JWT_SECRET, Cloudinary, Email, SEED_ADMIN_*

# Create initial Super Admin (no public registration endpoint exists)
npm run seed:admin

# Seed idempotent initial editable agency data (never overwrites existing admin changes)
npm run seed:initial

# Run automated backend API test suite (in-memory MongoDB)
npm test

# Start dev server on http://localhost:5000
npm run dev
```

### 2. Frontend (`client/`)
```bash
cd client
npm install
cp .env.example .env      # set VITE_API_URL=http://localhost:5000/api/v1
npm run dev               # starts Vite dev server on http://localhost:5173
```

### 3. Production Build (`client/`)
```bash
cd client
npm run build
```

---

## Key Backend Endpoints (`/api/v1`)

- **Combined Dynamic Homepage:** `GET /api/v1/homepage`
- **Dynamic SEO Sitemap:** `GET /api/v1/sitemap.xml`
- **Health Check:** `GET /api/v1/health`
- **Public APIs (`/api/v1/public/*`):**
  `company`, `navigation`, `hero`, `about`, `statistics`, `services`, `services/:slug`, `projects`, `projects/:slug`, `technologies`, `process`, `benefits`, `platforms`, `POST platforms/:id/click`, `testimonials`, `POST testimonials`, `team`, `blogs`, `blogs/:slug`, `pricing`, `faqs`, `seo/:pageKey`, `legal/:slug`, `footer`, `social-links`, `sections`, `settings`, `POST inquiries`, `POST analytics/track`
- **Admin Auth (`/api/v1/admin/auth/*`):**
  `POST login`, `POST logout`, `GET me`, `PATCH me`, `PATCH change-password`, `GET/POST/PATCH users` (`super_admin` only)
- **Protected Admin CRUD (`/api/v1/admin/*`):**
  `dashboard`, `company`, `navigation`, `hero`, `about`, `statistics`, `projects`, `services`, `technologies`, `process`, `benefits`, `inquiries` (incl. `POST /:id/reply` & `POST /:id/retry-email`), `email-logs` (incl. `POST /:id/retry`), `platforms`, `testimonials`, `team`, `blogs`, `pricing`, `faqs`, `media` (single/multi upload + unused cleanup), `analytics/*`, `notifications`, `seo`, `legal`, `footer`, `social-links`, `sections`, `activity-logs`, `settings`

---

## Deployment Guide

### Backend on Render + MongoDB Atlas
1. Create a MongoDB Atlas cluster, database user, and connection string (`MONGODB_URI`).
2. Create a Render Web Service pointing to **Root Directory: `backend`**, **Build: `npm install`**, **Start: `npm start`**, **Health Check: `/api/v1/health`**.
3. Configure all variables from `backend/.env.example` (including `CORS_ORIGINS=https://your-vercel-domain.vercel.app`, Cloudinary, Email SMTP/Resend, `JWT_SECRET`, `ANALYTICS_IP_SALT`).
4. Run `npm run seed:admin` and `npm run seed:initial` once from the Render Shell.

### Frontend on Vercel
1. Import the repository into Vercel and set **Root Directory: `client`**.
2. Add environment variable: `VITE_API_URL=https://your-render-service.onrender.com/api/v1`.
3. Deploy — `client/vercel.json` handles SPA client-side routing rewrites automatically.

---

## Credentials You Must Provide

- **MongoDB Atlas:** `MONGODB_URI`
- **JWT Security:** `JWT_SECRET` (32+ random characters)
- **Cloudinary:** `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- **Email Service:** `EMAIL_PROVIDER` (`nodemailer` or `resend`) + `SMTP_*` or `RESEND_API_KEY`, `EMAIL_FROM_EMAIL`, `ADMIN_NOTIFICATION_EMAIL`
- **Admin Seed Account:** `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`
- **Real Links & Content:** Add your verified Fiverr, Upwork, Guru, Freelancer, LinkedIn, GitHub, and WhatsApp Business URLs, real statistics, approved client testimonials, and published projects inside the **Admin Dashboard**.
