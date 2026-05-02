import { businessConfig } from "@/lib/business";
import type { QuoteEstimate } from "@/lib/quote/estimate";
import type { QuoteRequest } from "@/lib/quote/schema";

const labelMaps = {
  lawnSize: {
    small: "Small",
    medium: "Medium",
    large: "Large / complex",
    unsure: "Unsure"
  },
  frequency: {
    weekly: "Weekly",
    biweekly: "Biweekly",
    "one-time": "One-time",
    unsure: "Unsure"
  },
  grassCondition: {
    maintained: "Maintained",
    slightly_overgrown: "Slightly overgrown",
    overgrown: "Overgrown",
    unsure: "Unsure"
  },
  yesNoUnsure: {
    yes: "Yes",
    no: "No",
    unsure: "Unsure"
  }
} as const;

export type QuoteInsertPayload = {
  name: string;
  phone: string;
  email: string;
  address: string;
  postal_code: string;
  city: string;
  lawn_size: string;
  frequency: string;
  grass_condition: string;
  bagging_required: string;
  cleanup_required: string;
  gate_access: string;
  preferred_day: string | null;
  notes: string | null;
  estimate_min: number | null;
  estimate_max: number | null;
  estimate_label: string;
  source: "website";
  status: "new";
};

export function buildQuoteInsertPayload(
  quote: QuoteRequest,
  estimate: QuoteEstimate
): QuoteInsertPayload {
  return {
    name: quote.name,
    phone: quote.phone,
    email: quote.email,
    address: quote.address,
    postal_code: quote.postalCode,
    city: quote.city,
    lawn_size: quote.lawnSize,
    frequency: quote.frequency,
    grass_condition: quote.grassCondition,
    bagging_required: quote.baggingRequired,
    cleanup_required: quote.cleanupRequired,
    gate_access: quote.gateAccess,
    preferred_day: quote.preferredDay ?? null,
    notes: quote.notes ?? null,
    estimate_min: estimate.min,
    estimate_max: estimate.max,
    estimate_label: estimate.label,
    source: "website",
    status: "new"
  };
}

export function formatQuoteEmailSubject(quote: QuoteRequest) {
  return `New ${businessConfig.name} quote request - ${quote.city}, ${quote.postalCode}`;
}

export function formatQuoteNotification(
  quote: QuoteRequest,
  estimate: QuoteEstimate,
  quoteId?: string
) {
  const lines = [
    `New ${businessConfig.name} quote request`,
    quoteId ? `Quote ID: ${quoteId}` : undefined,
    "",
    `Name: ${quote.name}`,
    `Phone: ${quote.phone}`,
    `Email: ${quote.email}`,
    `Address: ${quote.address}`,
    `City: ${quote.city}`,
    `Postal code: ${quote.postalCode}`,
    "",
    `Lawn size: ${labelMaps.lawnSize[quote.lawnSize]}`,
    `Frequency: ${labelMaps.frequency[quote.frequency]}`,
    `Grass: ${labelMaps.grassCondition[quote.grassCondition]}`,
    `Bagging: ${labelMaps.yesNoUnsure[quote.baggingRequired]}`,
    `Cleanup: ${labelMaps.yesNoUnsure[quote.cleanupRequired]}`,
    `Gate access: ${labelMaps.yesNoUnsure[quote.gateAccess]}`,
    `Preferred day: ${quote.preferredDay ?? "Not specified"}`,
    "",
    estimate.label,
    estimate.notes.length > 0 ? `Estimate notes: ${estimate.notes.join(" ")}` : undefined,
    "",
    `Customer notes: ${quote.notes ?? "None"}`
  ];

  return lines.filter(Boolean).join("\n");
}
