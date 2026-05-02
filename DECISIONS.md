# Architectural Decisions

## Quote Request Before Booking

The first version uses quote requests instead of direct booking. Lawn size, access, grass length, cleanup, bagging, slope, and route distance affect price and schedule, so a reviewed quote is safer than promising fixed slots upfront.

## Supabase

Supabase provides a simple Postgres-backed place to store quote requests now and leaves room for future admin workflows, status tracking, and photo storage.

## Telegram Notifications

Telegram gives low-cost instant alerts without requiring an admin dashboard on day one. It helps the owner reply quickly while the business is still simple.

## Pricing Ranges

The site shows starting ranges instead of exact fixed prices because every property has different size, access, length, slope, bagging, cleanup, and frequency requirements.

## One-Page Landing Page First

A focused one-page site is enough for the launch: it explains the offer, builds trust, shows the service area, and captures quote requests without adding navigation or content overhead too early.

## Central Business Configuration

Brand copy, service areas, pricing ranges, CTA labels, SEO keywords, planned image paths, and notification wording now come from `src/lib/business.ts`. This keeps the landing page, metadata, structured data, quote form, and tests aligned while the business details are still changing.

## Real Asset Slots With Temporary Fallbacks

The site reserves local asset paths under `public/assets/neighbourcut` for real work, operator, equipment, and area images. Until those files exist, the homepage uses clearly labeled temporary placeholders so the layout remains usable without implying completed NeighbourCut work.

## Repo-Local Windows Launcher

The Windows launcher stores portable Node.js in `.tools`, dependencies in `node_modules`, and logs in `.logs`. Those folders are ignored so local runtime setup does not leak into source control, and the same script can reuse system Node.js when requested.
