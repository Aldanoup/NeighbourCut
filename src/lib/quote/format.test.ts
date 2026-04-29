import { describe, expect, it } from "vitest";
import { getStartingEstimate } from "@/lib/quote/estimate";
import { buildQuoteInsertPayload, formatQuoteNotification } from "@/lib/quote/format";
import type { QuoteRequest } from "@/lib/quote/schema";

const quote: QuoteRequest = {
  name: "Alex Homeowner",
  phone: "416-555-0199",
  email: "alex@example.com",
  address: "123 Meadowvale Drive",
  postalCode: "L5N 1A1",
  city: "Mississauga",
  lawnSize: "medium",
  frequency: "biweekly",
  grassCondition: "maintained",
  baggingRequired: "no",
  cleanupRequired: "unsure",
  gateAccess: "yes",
  notes: "Back gate is on the left."
};

describe("quote formatting", () => {
  it("formats the Supabase insert payload with database field names", () => {
    const estimate = getStartingEstimate(quote);
    const payload = buildQuoteInsertPayload(quote, estimate);

    expect(payload).toMatchObject({
      postal_code: "L5N 1A1",
      lawn_size: "medium",
      grass_condition: "maintained",
      bagging_required: "no",
      cleanup_required: "unsure",
      estimate_label: "Starting estimate: $80-$100",
      source: "website",
      status: "new"
    });
  });

  it("formats a compact notification payload for email and Telegram", () => {
    const estimate = getStartingEstimate(quote);
    const message = formatQuoteNotification(quote, estimate, "quote-123");

    expect(message).toContain("New NeighbourCut quote request");
    expect(message).toContain("Quote ID: quote-123");
    expect(message).toContain("Name: Alex Homeowner");
    expect(message).toContain("Starting estimate: $80-$100");
  });
});
