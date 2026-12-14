# Steaming Detail | Professional Mobile Detailing

### *High-End Steam Sanitation & Interior Restoration*

This is the code for **[Steaming Detail](https://www.steamingdetail.com)**, a mobile interior detailing business serving Skagit and Whatcom Counties, WA. It includes the customer-facing website, an online booking flow, and a private admin area for managing services and pricing.

## Tech Stack

| Area | Technology |
|------|------------|
| Framework | **Next.js 14** (App Router, React, TypeScript) |
| Hosting | **Vercel**, with automatic deploys and SSL |
| Database & auth | **Supabase** (Postgres + Auth) |
| Booking | **Calendly** embed, prefilled from the site's booking form |
| Analytics | **Vercel Analytics** |
| DNS & domain | **AWS Route 53** (records point at Vercel) |

## Features

- **Service menu**: Interior packages (Level 1-3) and specialty add-ons such as Headlight Restoration.
- **Booking flow**: A form captures contact info, vehicle, package and add-ons, shows a live price estimate, then opens Calendly with the details prefilled.
- **Admin area** (`/admin`): Private, login-only pages for managing the business. Services & Pricing is live; other sections are placeholders.
- **Local SEO**: Per-page titles and descriptions, a canonical URL, and `LocalBusiness` structured data (JSON-LD).
- **Mobile-first design**: Dark, premium look built for customers booking from their phones.

## Project Structure

```
app/
├── (site)/                  Public website (own layout: nav, footer, schema, analytics)
│   ├── layout.tsx
│   ├── page.tsx             Home
│   ├── services/
│   ├── pastProjects/
│   └── scheduling/          Booking form + Calendly
├── admin/                   Admin area (own layout, no public nav/footer, noindex)
│   ├── layout.tsx
│   └── (protected)/         Pages behind login
│       ├── page.tsx         Admin home (cards)
│       └── pricing/         Services & Pricing editor
├── components/              Shared UI (Nav, Footer, ...)
├── lib/                     Helpers, including the business schema (schema.ts)
└── global.css
```

The public site and the admin use separate root layouts (route groups), so admin pages never show the public navigation, footer, business schema or analytics.

## Local Development

```bash
npm install
npm run dev        # http://localhost:3000
```

Create a `.env.local` file in the project root (never commit it) with your Supabase project values:

```
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

The variable names must match what `utils/supabase/*` reads. The same variables must also be set in the Vercel project settings.

## Technical Maintenance

### Updating services or pricing
Sign in and open **`/admin/pricing`**. Services are stored in the `services` table in Supabase. From there you can add a service, edit its price or description, hide it from the website (uncheck "Show on website"), or delete it.

### Adding an admin
1. In Supabase, go to **Authentication > Users > Add user** (or Invite user).
2. They can sign in to `/admin` right away.

Public sign-ups are disabled in Supabase Auth. Only accounts created this way can log in, and any signed-in account can edit services (enforced by row-level security on the `services` table).

### Changing booking behavior
Booking runs through Calendly. The event URL is the `CALENDLY_URL` constant in `app/(site)/scheduling/page.tsx`. In the Calendly event settings, question 1 should hold the vehicle and service details and question 2 the phone number, because the form fills those from the URL.

### Business info and SEO
- Business details used in search results (name, phone, email, service area, sameAs links): `app/lib/schema.ts`
- Site-wide title, description and canonical URL: `app/(site)/layout.tsx`
- Per-page titles and descriptions: each page's `metadata` export

### Deploying changes
Push to the `main` branch on GitHub. Vercel builds and deploys automatically to [steamingdetail.com](https://www.steamingdetail.com). Pull requests get preview deployments.

### Domain and DNS
The domain stays in AWS Route 53. The apex `A` record and the `www` `CNAME` point at Vercel, with `www` as the primary domain. To change them, edit the hosted zone in Route 53 and match the values shown in Vercel's Domains settings.

---

### Branding Updates
**How to update the favicon (browser tab icon):**
1. Place the square logo (at least 512x512px) in the `/app` directory.
2. Name the file `icon.png`.
3. Delete any existing `favicon.ico` or `icon.svg` in that folder.
4. Push the changes to GitHub.

---
© 2026 Steaming Detail | Built by Trades with Jack
