# NeighbourCut

NeighbourCut is a premium, owner-operated lawn cutting website for Mississauga and nearby GTA homeowners. The first version is a lightweight one-page site focused on quote requests for mowing, edging, blowing, bagging, and light cleanup.

## Current Site State

Completed so far:

- One-page Next.js landing page with hero, services, pricing, work preview, service-area, FAQ, and quote-request sections.
- Central `businessConfig` file for brand name, placeholder phone CTA, service areas, pricing, CTAs, SEO keywords, and planned local asset paths.
- Owner/operator about section and illustrated service-area panel built from the shared business config.
- Quote-request form with validation, server-side Supabase insert path, optional Resend email notification, and optional Telegram alert.
- Local image asset folder structure under `public/assets/neighbourcut`, with temporary public photo placeholders used until real NeighbourCut photos are added.
- LocalBusiness JSON-LD and metadata derived from the shared business config.
- Windows launcher scripts for running the site with repo-local portable Node.js when system Node.js is unavailable.
- Vitest unit coverage for quote helpers and Playwright homepage/form smoke coverage.

Still intentionally temporary:

- The public phone CTA in `src/lib/business.ts` uses a placeholder number.
- Work, operator, equipment, and route-area images are placeholders until real business photos are added.

## Tech Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Zod
- Supabase
- Resend
- Telegram Bot API
- Vitest
- Playwright
- ESLint

## Local Setup

The easiest Windows launch path is:

```powershell
.\launch-website.cmd
```

The first run creates local, ignored folders for runtime files:

- `.tools/node` for portable Node.js when system Node is not being used
- `node_modules` for website dependencies
- `.logs` for launcher/server logs

Later launches reuse those folders, so portable Node.js and dependencies are not downloaded every
time. To force a fresh portable Node.js install, delete `.tools/node` and launch again.

If you already have Node.js on your machine and want to use it instead of the repo-local portable
copy, run:

```powershell
.\launch-website.ps1 -UseSystemNode
```

Manual setup still works too. Install Node.js 20.9 or newer, then run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

This workspace was scaffolded manually because `node`, `npm`, and `npx` were not available on PATH
during initial implementation. The launcher keeps that requirement contained by installing portable
Node.js into this repo when needed.

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
cp .env.example .env.local
```

Required production variables:

- `NEXT_PUBLIC_SITE_URL`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `QUOTE_NOTIFICATION_EMAIL`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

Never expose `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, or `TELEGRAM_BOT_TOKEN` in client-side code.

The public website can run locally without these values. Quote form submission needs Supabase
configured; Resend and Telegram are optional notification channels after a quote is saved.

## Supabase Setup

Create a Supabase project and add this table:

```sql
create table if not exists public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  phone text not null,
  email text not null,
  address text not null,
  postal_code text not null,
  city text not null,
  lawn_size text not null,
  frequency text not null,
  grass_condition text not null,
  bagging_required text not null,
  cleanup_required text not null,
  gate_access text not null,
  preferred_day text,
  notes text,
  estimate_min integer,
  estimate_max integer,
  estimate_label text not null,
  source text not null default 'website',
  status text not null default 'new'
);

alter table public.quote_requests enable row level security;
```

The website inserts through the server-only Supabase service role key. Do not add a public insert policy unless the architecture changes.

## Telegram Bot Setup

1. Create a bot with BotFather.
2. Copy the bot token into `TELEGRAM_BOT_TOKEN`.
3. Send a message to the bot from your Telegram account.
4. Use `getUpdates` to find your chat id.
5. Add it to `TELEGRAM_CHAT_ID`.

## Resend Setup

1. Create a Resend account.
2. Verify the sending domain.
3. Create an API key.
4. Add the key, sender, and destination inbox to `.env.local`.

## Test Commands

```bash
npm run lint
npm run test
npm run test:e2e
npm run build
```

Playwright starts the Next.js dev server automatically through `playwright.config.ts`.

## Deployment Notes

The app is Vercel-compatible. Add all environment variables in the hosting provider before production deploys. Confirm Resend domain verification and Telegram chat delivery before sending real quote traffic.

## GitHub Push

After committing locally:

```bash
git remote add origin https://github.com/YOUR_USERNAME/neighbourcut.git
git branch -M main
git push -u origin main
```
