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
