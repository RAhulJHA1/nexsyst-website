# Nexsyst Website

Standalone marketing site for the **Nexsyst ERP** platform — separate from the Nexsyst CRM/ERP app. Deploy this `website/` folder as its own Vercel project.

## Run locally

```bash
cd website
npm install
cp .env.example .env.local   # add real Resend key (never commit)
npm run dev
```

Opens at [http://localhost:5174](http://localhost:5174).

From the monorepo root you can also run:

```bash
npm run website
```

Optional client env (safe to expose):

| Name | Purpose |
|------|---------|
| `VITE_APP_LOGIN_URL` | Login button target (defaults to production app login) |
| `VITE_APP_TRIAL_URL` | Free-trial CTA (`/contact` by default) |

The demo form posts to `/api/demo-request`. Locally, Vite middleware handles it using secrets from `.env.local` (no `VITE_` prefix).

## Deploy to Vercel

1. Import **only** the `website` directory as the project root (or set Root Directory = `website`).
2. Framework preset: Vite (or leave auto).
3. In **Project → Settings → Environment Variables**, add (Production + Preview):

| Name | Example | Notes |
|------|---------|--------|
| `RESEND_API_KEY` | `re_…` | **Server only** — never use `VITE_` |
| `RESEND_FROM_ADDRESS` | `noreply@nexsyst.in` | Verified sender in Resend |
| `RESEND_FROM_NAME` | `Nexsyst` | Optional |
| `DEMO_NOTIFY_EMAIL` | `sales@example.com,manager@example.com` | Who receives enquiries. Separate several addresses with commas. Defaults to `info@nexsyst.in` |

4. Deploy. Form → `POST /api/demo-request` (Vercel serverless) → email via Resend.

## Re-render the film

The homepage film and the document flow section share one data file, `src/landing/flow.ts`.
After you change it, render the film again:

```bash
npm install --no-save puppeteer-core ffmpeg-static
npm run dev                 # keep this running
node film/render.mjs        # in a second terminal; writes public/video/
```

Preview it at [localhost:5174/film/index.html](http://localhost:5174/film/index.html).
Set `CHROME_PATH` if Chrome is not in its default Windows location.

## Build

```bash
npm run build
npm run preview
```

## Contents

Conversion-focused ERP marketing site (patterns from Zoho One / Sage / mid-market ERP):

- Hero, film and interactive document flow (enquiry to invoice, attendance to payslip)
- `/document-flow`: every document explained, with app screens (`public/product/app/`, captured with sample data)
- Modules, pricing bands, buyer FAQ, guides
- Quotation form on the homepage and `/contact`
- Demo/quote email via `/api/demo-request` (Resend)
