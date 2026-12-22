# Priyanka Puthran — AWS Data Engineering Masterclass

A modern, premium, conversion-focused online masterclass landing page with a full-featured **Admin Dashboard**, **Supabase database & authentication** integration, responsive design, and payment-gateway-ready enrollment flow.

## Features

- **13 Conversion-Focused Landing Page Sections**: Hero with video preview modal, About the Instructor, What You Will Learn, Interactive Curriculum accordion with video preview support, Real-World Projects showcase, Why Choose This Masterclass, Responsive Student Testimonials carousel (with video testimonial support), Career Opportunities (no unsupported placement/salary guarantees), Pricing & Enrollment with configurable limited-time offer, FAQ accordion, Final Call to Action, and Footer with Privacy & Terms pages.
- **Admin Dashboard (`/admin`)**:
  - Course & Hero editor (titles, badges, headlines, descriptions, metadata, CTA, footer links)
  - Instructor Profile editor (portrait, bio, companies, expertise, achievements, LinkedIn)
  - Learning Outcomes CRUD + icon picker + reordering
  - Curriculum & Modules CRUD + topics + duration + preview video URLs
  - Projects CRUD (thumbnails, descriptions, technologies, skills gained)
  - Student Testimonials CRUD (reviews, photos, career transition stories, video links)
  - Pricing, auto-calculated discount %, limited-time offer toggle, and payment provider selector
  - FAQ accordion manager
  - Registrations & Enrollments viewer with status updates & CSV export
  - Media Library catalog for images & videos
- **Supabase + Local Fallback**: Runs immediately in local browser storage demo mode before credentials are added, and switches automatically to Supabase Auth & PostgreSQL once environment variables are configured.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Connecting Supabase

1. Create a new Supabase project.
2. Open the **SQL Editor** and run `supabase/schema.sql`.
3. Create an admin user under **Authentication → Users**.
4. Copy `.env.example` to `.env` and fill in:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

5. Restart the dev server (or rebuild). Visit `/admin` and sign in with your Supabase admin account.

## Payment Integration Readiness

Online checkout is intentionally inactive until configured (`VITE_PAYMENT_PROVIDER=none`). Enrollments are safely saved as seat reservation inquiries in the `enrollments` table (or local storage in demo mode). To activate Razorpay or Stripe, configure server-side order creation and webhook verification using your merchant keys.
