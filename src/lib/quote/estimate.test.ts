import { describe, expect, it } from "vitest";
import { getStartingEstimate } from "@/lib/quote/estimate";

describe("getStartingEstimate", () => {
  it("returns the base range for a maintained small recurring lawn", () => {
    const estimate = getStartingEstimate({
      lawnSize: "small",
      frequency: "biweekly",
      grassCondition: "maintained",
      baggingRequired: "no",
      cleanupRequired: "no"
    });

    expect(estimate).toMatchObject({
      min: 55,
      max: 70,
      label: "Starting estimate: $55-$70",
      custom: false
    });
  });

  it("adds expected ranges for one-time overgrown cuts with bagging and cleanup", () => {
    const estimate = getStartingEstimate({
      lawnSize: "medium",
      frequency: "one-time",
      grassCondition: "overgrown",
      baggingRequired: "yes",
      cleanupRequired: "yes"
    });

    expect(estimate.min).toBe(175);
    expect(estimate.max).toBe(305);
    expect(estimate.custom).toBe(true);
    expect(estimate.label).toBe("Starting estimate: $175-$305");
  });

  it("returns a custom quote label when lawn size is unknown", () => {
    const estimate = getStartingEstimate({
      lawnSize: "unsure",
      frequency: "unsure",
      grassCondition: "maintained",
      baggingRequired: "unsure",
      cleanupRequired: "unsure"
    });

    expect(estimate.min).toBeNull();
    expect(estimate.max).toBeNull();
    expect(estimate.label).toBe("Starting estimate: custom quote");
  });
});
