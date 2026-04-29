import { describe, expect, it } from "vitest";
import { quoteRequestSchema } from "@/lib/quote/schema";

const validQuotePayload = {
  name: "Alex Homeowner",
  phone: "416-555-0199",
  email: "alex@example.com",
  address: "123 Meadowvale Drive",
  postalCode: "l5n1a1",
  city: "Mississauga",
  lawnSize: "medium",
  frequency: "biweekly",
  grassCondition: "maintained",
  baggingRequired: "no",
  cleanupRequired: "unsure",
  gateAccess: "yes",
  preferredDay: "",
  notes: "Back gate is on the left.",
  company: ""
};

describe("quoteRequestSchema", () => {
  it("validates and normalizes a complete quote request", () => {
    const result = quoteRequestSchema.safeParse(validQuotePayload);

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.postalCode).toBe("L5N 1A1");
      expect(result.data.preferredDay).toBeUndefined();
      expect("company" in result.data).toBe(false);
    }
  });

  it("rejects invalid contact and address fields", () => {
    const result = quoteRequestSchema.safeParse({
      ...validQuotePayload,
      name: "",
      phone: "abc",
      email: "not-an-email",
      address: "",
      postalCode: "12345"
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      const paths = result.error.issues.map((issue) => issue.path.join("."));
      expect(paths).toContain("name");
      expect(paths).toContain("phone");
      expect(paths).toContain("email");
      expect(paths).toContain("address");
      expect(paths).toContain("postalCode");
    }
  });

  it("rejects honeypot spam submissions", () => {
    const result = quoteRequestSchema.safeParse({
      ...validQuotePayload,
      company: "Spam Ltd."
    });

    expect(result.success).toBe(false);

    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === "company")).toBe(true);
    }
  });
});
