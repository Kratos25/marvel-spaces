# Marvel Spaces — Next.js + Supabase

Public website (Home, Properties, Property detail, About, Contact) plus an admin panel for properties, the homepage slider and enquiries.

**Stack:** Next.js 15 (App Router, Server Actions) · TypeScript · Tailwind CSS v4 · Supabase (Postgres, Auth, Storage) · Vercel


## Before launch: Marvel Spaces checklist

This project started as a copy of another client's site. These parts still hold
placeholder or sample content and must be replaced:

| What | Where |
|---|---|
| Phone, email, office address, map location, licence badge | `src/config/site.ts` (all marked TODO) |
| WhatsApp number | `NEXT_PUBLIC_WHATSAPP_NUMBER` in `.env.local` and Vercel |
| FAQs, associates (developer logos), services text | `src/config/content.ts` |
| "Tamhini Valley" featured-project section, its figures and `enquirySlug` | `src/config/content.ts` (`tamhini`), `src/components/home/TamhiniSection.tsx`, `src/components/home/LayoutSection.tsx` |
| Website photos | `public/images/` (see `public/images/IMAGES.md`) |
| Logo | `public/logo-full.png` (footer badge), `public/logo-mark.png` (header monogram), `src/app/icon.png` (browser tab) |
| Sample properties and slides | Delete them in the admin panel if you ran `seed.sql` |

The theme colours (navy and gold) are in `src/app/globals.css`, at the top.

---

## 1. Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## 2. Set up Supabase (one time)

1. Create a project at supabase.com.
2. **SQL Editor →** paste and run `supabase/schema.sql` (tables, row-level security, `media` storage bucket).
3. Optional: run `supabase/seed.sql` for sample properties and slides.
   - Already set up the database before? Run `supabase/migrations/002_enquiry_details_availability.sql` once to add enquiry property details, search and availability.
4. **Project Settings → API:** copy the Project URL and the anon / publishable key into `.env.local`.
5. **Authentication → Users → Add user:** create your admin login (email + password, tick “Auto confirm”).
6. Make that user an admin (SQL Editor):

   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'you@example.com';
   ```

7. Sign in at `/admin/login`.

> Tip: in **Authentication → Sign In / Providers** turn off “Allow new users to sign up” — admins are added by hand.

## Temporary admin login (before the client's account exists)

To look around the admin panel without creating a Supabase user, add these to `.env.local` and restart `npm run dev`:

```bash
DEV_ADMIN_EMAIL=preview@marvelspaces.local
DEV_ADMIN_PASSWORD=choose-a-strong-password
DEV_ADMIN_SECRET=<64 hex chars from: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))">
SUPABASE_SERVICE_ROLE_KEY=<service_role key>   # optional, lets the panel load and save real data
```

Sign in at `/admin/login` with that email and password. A yellow banner shows while you're using it.

- Without `SUPABASE_SERVICE_ROLE_KEY` you can open every admin screen, but lists are empty and saving fails.
- With it, the temporary admin can manage real data (the key bypasses row-level security, so keep it server-only).
- **Before handover:** delete the three `DEV_ADMIN_*` values (locally and in Vercel) and create the client's real admin as described above. The temporary login switches off as soon as any of them is missing.

## 3. Deploy to Vercel

1. Push the repo to GitHub and import it in Vercel.
2. Add the four variables from `.env.example` in **Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your real domain).
3. Deploy. Admin changes appear on the public site immediately (on-demand revalidation).

---

## Project structure

```
src/
  app/
    (site)/                 public pages — share Header, Footer, WhatsApp button
      page.tsx              Home
      properties/           listing (+ category tabs, load more) and [slug] detail
      about/  contact/
    admin/
      login/                sign in
      (dashboard)/          guarded by layout + middleware
        properties/ sliders/ enquiries/ (+ CSV export route)
      actions/              server actions: auth, properties, sliders, enquiries
    actions/enquiry.ts      public enquiry form action
    sitemap.ts  robots.ts  not-found.tsx
  components/
    layout/  home/  about/  property/  shared/  admin/
  config/
    site.ts                 phone, email, address, WhatsApp, nav  ← edit business details here
    content.ts              static copy: services, FAQs, associates, image paths
  lib/
    supabase/               browser, server, public (cacheable) clients + middleware helper
    auth.ts  data.ts  constants.ts  utils.ts
  middleware.ts             protects /admin/*
supabase/schema.sql, seed.sql
public/logo-full.png, public/logo-mark.png, public/images/*   ← placeholders; see public/images/IMAGES.md for names and sizes
```

## How things work

- **Security:** every table uses Row Level Security. Visitors can read published properties/active slides and *insert* enquiries only. Writes, uploads and reading enquiries require a user listed in `public.admins`. Admin server actions re-check this with `requireAdmin()`.
- **Image uploads:** the admin uploader sends files straight from the browser to the `media` bucket (max 5 MB, JPG/PNG/WebP/AVIF) and saves the public URL.
- **Enquiries:** “Make enquiry” / “Book this site” open `/contact?property=<slug>` so the enquiry is linked to the property. A honeypot field filters basic bots. Admins can change status, reply on WhatsApp, delete and export CSV.
- **WhatsApp:** floating “Quick enquiry” button and per-property link use `NEXT_PUBLIC_WHATSAPP_NUMBER`.
- **Caching:** public pages use a cookie-less Supabase client and revalidate every 60 s, plus instant revalidation after admin edits.
