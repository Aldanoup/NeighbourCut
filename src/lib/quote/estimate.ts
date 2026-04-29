import type { QuoteRequest } from "@/lib/quote/schema";

export type QuoteEstimateInput = Pick<
  QuoteRequest,
  "lawnSize" | "frequency" | "grassCondition" | "baggingRequired" | "cleanupRequired"
>;

export type QuoteEstimate = {
  min: number | null;
  max: number | null;
  label: string;
  notes: string[];
  custom: boolean;
};

const baseRanges = {
  small: { min: 55, max: 70 },
  medium: { min: 80, max: 100 },
  large: { min: 110, max: 150 }
} as const;

export function getStartingEstimate(input: QuoteEstimateInput): QuoteEstimate {
  if (input.lawnSize === "unsure") {
    return {
      min: null,
      max: null,
      label: "Starting estimate: custom quote",
      notes: ["Lawn size is needed before a useful range can be shown."],
      custom: true
    };
  }

  let min = baseRanges[input.lawnSize].min;
  let max = baseRanges[input.lawnSize].max;
  const notes: string[] = [];

  if (input.grassCondition === "slightly_overgrown") {
    min += 25;
    max += 40;
    notes.push("Slightly overgrown grass may need slower cutting or extra passes.");
  }

  if (input.grassCondition === "overgrown") {
    min += 50;
    max += 75;
    notes.push("Overgrown or reset cuts are reviewed as custom quotes.");
  }

  if (input.grassCondition === "unsure") {
    notes.push("Grass condition can change the final quote.");
  }

  if (input.baggingRequired === "yes") {
    min += 10;
    max += 30;
    notes.push("Bagging adds time and disposal volume.");
  }

  if (input.baggingRequired === "unsure") {
    notes.push("Bagging can be confirmed after reviewing the lawn.");
  }

  if (input.cleanupRequired === "yes") {
    min += 20;
    max += 60;
    notes.push("Light cleanup can affect the final range.");
  }

  if (input.cleanupRequired === "unsure") {
    notes.push("Cleanup needs can be confirmed from photos or a visit.");
  }

  if (input.frequency === "one-time") {
    min += 15;
    max += 40;
    notes.push("One-time cuts can cost more than recurring visits.");
  }

  return {
    min,
    max,
    label: `Starting estimate: $${min}-$${max}`,
    notes,
    custom: input.grassCondition === "overgrown"
  };
}
