# Project Context

## Business Goal

NeighbourCut needs a clean, conversion-focused website that helps Mississauga and nearby GTA homeowners request a quote for a finished lawn cut.

## Brand Positioning

NeighbourCut is local, premium, simple, and personal. The service is owner-operated and focused on visible finish quality: a clean cut, sharp edges, tidy blowing, bagging when needed, and light cleanup when appropriate.

## Service Area

Mississauga is the primary market, especially Meadowvale, Streetsville, Erin Mills, Lisgar, and Central Mississauga. Nearby GTA areas such as Brampton, Etobicoke, and Oakville can be considered depending on distance and route.

## Core Offer

A clean cut, sharp edges, and a finished look every visit.

## Current Implementation

- The website is a one-page Next.js App Router site with hero, proof points, services, pricing, work preview, about/operator, service-area, quote form, FAQ, and final CTA sections.
- Business-facing content now lives in `src/lib/business.ts` so brand name, CTAs, pricing, service areas, SEO keywords, planned image paths, and notification copy stay consistent.
- The homepage can render before real photos are available. It checks for local assets in `public/assets/neighbourcut` and falls back to temporary public placeholder images or a clear operator-photo placeholder.
- Quote requests are validated client-side and server-side, saved through Supabase, and can trigger Resend email and Telegram notifications when those environment variables are configured.
- `launch-website.cmd` and `launch-website.ps1` provide a Windows-friendly local launch path, including repo-local portable Node.js under `.tools` when system Node.js is not available.

## Known Placeholders

- `businessConfig.phone` currently contains a placeholder phone number and must be replaced before real traffic.
- Real work, operator, equipment, and area images still need to be added under `public/assets/neighbourcut`.

## What The Site Should Not Become

- Not a bloated corporate lawn-care site.
- Not a full landscaping, fertilization, or hardscaping brand.
- Not hype-heavy or franchise-like.
- No fake reviews, awards, years of experience, or guaranteed perfect stripes.
- No complicated booking system before the quote workflow is proven.

## Future Roadmap

Future versions can add real project photos, secure photo uploads, an admin dashboard, quote status management, Google Business Profile links, analytics, service-area pages, review capture, and optional booking calendar support.
