# ANJORA TECHNOLOGIES — Backend REST API

Production-oriented Node.js, Express.js, MongoDB Atlas, and Mongoose backend for the **ANJORA TECHNOLOGIES** freelance technology agency website and admin dashboard.

---

## Folder Structure

```text
backend/
├── config/
│   ├── cloudinary.js
│   ├── constants.js
│   ├── db.js
│   ├── email.js
│   └── env.js
├── controllers/
│   ├── activityLog.controller.js
│   ├── analytics.controller.js
│   ├── auth.controller.js
│   ├── blog.controller.js
│   ├── company.controller.js
│   ├── dashboard.controller.js
│   ├── faq.controller.js
│   ├── hero.controller.js
│   ├── inquiry.controller.js
│   ├── legal.controller.js
│   ├── media.controller.js
│   ├── notification.controller.js
│   ├── platform.controller.js
│   ├── pricing.controller.js
│   ├── project.controller.js
│   ├── seo.controller.js
│   ├── service.controller.js
│   ├── settings.controller.js
│   ├── team.controller.js
│   ├── technology.controller.js
│   └── testimonial.controller.js
├── middleware/
│   ├── auth.js
│   ├── errorHandler.js
│   ├── maintenance.js
│   ├── rateLimiter.js
│   ├── sanitize.js
│   ├── upload.js
│   └── validate.js
├── models/
│   ├── ActivityLog.js
│   ├── Admin.js
│   ├── AnalyticsEvent.js
│   ├── Blog.js
│   ├── Company.js
│   ├── EmailLog.js
│   ├── FAQ.js
│   ├── FreelancingPlatform.js
│   ├── HeroSection.js
│   ├── Inquiry.js
│   ├── LegalPage.js
│   ├── Media.js
│   ├── Notification.js
│   ├── PricingPackage.js
│   ├── Project.js
│   ├── SEO.js
│   ├── Service.js
│   ├── TeamMember.js
│   ├── Technology.js
│   ├── Testimonial.js
│   └── WebsiteSettings.js
├── routes/
│   ├── admin.routes.js
│   ├── auth.routes.js
│   ├── index.js
│   └── public.routes.js
├── seeds/
│   ├── createAdmin.js
│   └── seedInitialData.js
├── services/
│   ├── activityLog.service.js
│   ├── email.service.js
│   ├── media.service.js
│   └── notification.service.js
├── templates/
│   └── emails/
│       └── inquiryTemplates.js
├── tests/
│   ├── api.test.js
│   └── setup.js
├── utils/
│   ├── apiResponse.js
│   ├── AppError.js
│   ├── asyncHandler.js
│   ├── crudFactory.js
│   ├── privacy.js
│   ├── queryHelper.js
│   └── slugify.js
├── validators/
│   ├── analytics.validator.js
│   ├── auth.validator.js
│   ├── blog.validator.js
│   ├── common.validator.js
│   ├── company.validator.js
│   ├── faq.validator.js
│   ├── hero.validator.js
│   ├── inquiry.validator.js
│   ├── legal.validator.js
│   ├── media.validator.js
│   ├── platform.validator.js
│   ├── pricing.validator.js
│   ├── project.validator.js
│   ├── seo.validator.js
│   ├── service.validator.js
│   ├── settings.validator.js
│   ├── team.validator.js
│   ├── technology.validator.js
│   └── testimonial.validator.js
├── .env.example
├── .gitignore
├── app.js
├── jest.config.js
├── package.json
├── README.md
└── server.js
```

---

## Required Credentials & Configuration

Copy `.env.example` to `.env` and fill in your private credentials:

1. **MongoDB Atlas (`MONGODB_URI`)**:
   - Create a cluster in MongoDB Atlas, add a database user, allow network access (or `0.0.0.0/0` for Render), and paste the `mongodb+srv://...` URI.
2. **JWT Authentication (`JWT_SECRET`)**:
   - Generate a random 64-byte hex string:
     ```bash
     node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
     ```
3. **CORS (`CORS_ORIGINS`)**:
   - Comma-separated URLs of your deployed React website and Admin Dashboard (e.g. `https://anjoratechnologies.com,https://admin.anjoratechnologies.com`).
4. **Cloudinary (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`)**:
   - From your Cloudinary Dashboard for image uploads and media library management.
5. **Email Service (`EMAIL_PROVIDER`, `SMTP_*` or `RESEND_API_KEY`)**:
   - Set `EMAIL_PROVIDER=nodemailer` with `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (e.g. Gmail App Password, Brevo, or Mailgun), **or** set `EMAIL_PROVIDER=resend` with `RESEND_API_KEY`.
   - Set `EMAIL_FROM_EMAIL` and `ADMIN_NOTIFICATION_EMAIL`.
6. **Analytics Salt (`ANALYTICS_IP_SALT`)**:
   - Random secret used to hash visitor IPs daily so raw IP PII is never persisted.
7. **Initial Super Admin Seed (`SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD`)**:
   - Used once when running `npm run seed:admin`.

---

## Local Setup & Scripts

```bash
cd backend
npm install
cp .env.example .env   # then edit .env with your credentials

# 1. Create the initial Super Admin (no public registration endpoint exists)
npm run seed:admin

# 2. (Optional) Seed baseline editable company, services, tech, FAQ, pricing, legal, and SEO records
npm run seed:initial

# 3. Start development or production server
npm run dev
# or
npm start

# 4. Run automated Jest + Supertest API tests (uses in-memory MongoDB)
npm test
```

---

## API Overview (`/api/v1`)

All responses use a consistent JSON format:

```json
{
  "success": true,
  "message": "...",
  "data": {},
  "meta": {
    "pagination": {
      "page": 1,
      "limit": 12,
      "total": 25,
      "totalPages": 3,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

### Query Parameters on List Endpoints

`?page=1&limit=12&search=mern&sort=-createdAt` (plus resource-specific filters like `category`, `status`, `isFeatured`, `isActive`, `isRead`, `platformType`).

### Health
- `GET /api/v1/health`

### Public Website APIs (`/api/v1/public`)
Return **only published/active/approved** content and respect maintenance mode:
- `GET /public/company` — Company info, founder, contact, active social links
- `GET /public/settings` — Safe public settings (maintenance status, language, timezone, currency, social links)
- `GET /public/hero` — Active hero sections ordered by `displayOrder`
- `GET /public/projects` & `GET /public/projects/:slug` — Published projects (detail view increments views & logs `project_view`)
- `GET /public/services` & `GET /public/services/:identifier` — Active services
- `GET /public/technologies` — Active technologies
- `POST /public/inquiries` — Submit client inquiry (rate-limited, Zod validated, honeypot anti-spam; saves inquiry first, notifies admin dashboard, sends admin + client HTML emails)
- `GET /public/platforms` & `POST /public/platforms/:id/click` — Active freelancing platforms & click tracking
- `GET /public/testimonials` & `POST /public/testimonials` — Approved testimonials & public submission (stored as `pending`)
- `GET /public/team` — Active team members
- `GET /public/blogs` & `GET /public/blogs/:slug` — Published blog posts
- `GET /public/faqs` — Active FAQs
- `GET /public/pricing` — Active pricing packages
- `POST /public/analytics/track` — Privacy-conscious `page_view` / `project_view` / `platform_click` tracking
- `GET /public/seo` & `GET /public/seo/:pageKey` — Active SEO metadata
- `GET /public/legal` & `GET /public/legal/:identifier` — Published legal pages

### Admin APIs (`/api/v1/admin`)
Require `Authorization: Bearer <token>` (or `anjora_admin_token` cookie) + role/permission checks:
- **Auth**: `POST /admin/auth/login`, `POST /admin/auth/logout`, `GET /admin/auth/me`, `PATCH /admin/auth/me`, `PATCH /admin/auth/change-password`, `GET/POST/PATCH /admin/auth/users` (`super_admin` only)
- **Dashboard**: `GET /admin/dashboard`
- **Company**: `GET /admin/company`, `PUT /admin/company`
- **CRUD Modules** (`GET`, `POST`, `GET /:id`, `PATCH /:id`, `DELETE /:id`):
  - `/admin/hero`, `/admin/projects`, `/admin/services`, `/admin/technologies`, `/admin/platforms`, `/admin/testimonials`, `/admin/team`, `/admin/blogs`, `/admin/faqs`, `/admin/pricing`, `/admin/seo`, `/admin/legal`
- **Client Inquiries & Email Delivery**:
  - `GET /admin/inquiries`, `GET /admin/inquiries/:id` (auto-marks read), `PATCH /admin/inquiries/:id`, `DELETE /admin/inquiries/:id`
  - `POST /admin/inquiries/:id/retry-email`
  - `GET /admin/email-logs`, `POST /admin/email-logs/:id/retry`
- **Media Library**:
  - `GET /admin/media`, `GET /admin/media/unused`, `POST /admin/media/upload` (field: `file`), `POST /admin/media/upload-multiple` (field: `files`), `PATCH /admin/media/:id`, `DELETE /admin/media/unused`, `DELETE /admin/media/:id`
- **Analytics**:
  - `GET /admin/analytics/overview`, `GET /admin/analytics/monthly`, `GET /admin/analytics/projects`, `GET /admin/analytics/platforms`
- **Notifications**:
  - `GET /admin/notifications`, `PATCH /admin/notifications/read-all`, `PATCH /admin/notifications/:id/read`, `DELETE /admin/notifications/:id`
- **Activity Logs**:
  - `GET /admin/activity-logs`
- **Website Settings**:
  - `GET /admin/settings`, `PUT /admin/settings`

---

## Deployment on Render & MongoDB Atlas

### 1. MongoDB Atlas Setup
1. Log in to [MongoDB Atlas](https://www.mongodb.com/atlas) and create a Free or Dedicated cluster.
2. Under **Database Access**, create a database user with **Read and write to any database** permissions.
3. Under **Network Access**, add Render's outbound IPs or `0.0.0.0/0` (protected by strong database user credentials).
4. Click **Connect -> Drivers** and copy your `mongodb+srv://...` connection string.

### 2. Render Web Service Setup
1. Push your repository to GitHub/GitLab.
2. In [Render](https://render.com), click **New + -> Web Service** and connect your repo.
3. Configure the service:
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/api/v1/health`
4. Add all Environment Variables from `.env.example` in Render's **Environment** tab:
   - `NODE_ENV=production`
   - `TRUST_PROXY=1`
   - `MONGODB_URI=<your-atlas-uri>`
   - `JWT_SECRET=<strong-64-byte-hex-secret>`
   - `CORS_ORIGINS=https://your-frontend-domain.com,https://your-admin-domain.com`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `EMAIL_PROVIDER`, `EMAIL_FROM_NAME`, `EMAIL_FROM_EMAIL`, `ADMIN_NOTIFICATION_EMAIL`, and either `SMTP_*` or `RESEND_API_KEY`
   - `ANALYTICS_IP_SALT=<strong-random-salt>`
   - `SEED_ADMIN_NAME`, `SEED_ADMIN_EMAIL`, `SEED_ADMIN_PASSWORD` (only needed until you run the seed script, or delete after seeding)
5. Deploy the service, then open the Render **Shell** tab once and run:
   ```bash
   npm run seed:admin
   npm run seed:initial
   ```
6. Verify your live backend at `https://<your-render-service>.onrender.com/api/v1/health`.
