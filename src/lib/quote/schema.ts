import { z, type ZodError } from "zod";

export const lawnSizeOptions = ["small", "medium", "large", "unsure"] as const;
export const frequencyOptions = ["weekly", "biweekly", "one-time", "unsure"] as const;
export const grassConditionOptions = [
  "maintained",
  "slightly_overgrown",
  "overgrown",
  "unsure"
] as const;
export const yesNoUnsureOptions = ["yes", "no", "unsure"] as const;

const emptyToUndefined = (value: unknown) => {
  if (typeof value === "string" && value.trim() === "") {
    return undefined;
  }

  return value;
};

export function formatCanadianPostalCode(postalCode: string) {
  const compact = postalCode.replace(/\s+/g, "").toUpperCase();

  if (compact.length !== 6) {
    return postalCode.trim().toUpperCase();
  }

  return `${compact.slice(0, 3)} ${compact.slice(3)}`;
}

export const quoteRequestBaseSchema = z
  .object({
    name: z.string().trim().min(1, "Name is required").max(80, "Name is too long"),
    phone: z
      .string()
      .trim()
      .min(7, "Phone number is required")
      .max(30, "Phone number is too long")
      .regex(/^[0-9+().\-\s]+$/, "Enter a valid phone number"),
    email: z.string().trim().email("Enter a valid email").max(120, "Email is too long"),
    address: z.string().trim().min(4, "Address is required").max(160, "Address is too long"),
    postalCode: z
      .string()
      .trim()
      .regex(/^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/, "Enter a valid Canadian postal code"),
    city: z.string().trim().min(2, "City is required").max(80, "City is too long"),
    lawnSize: z.enum(lawnSizeOptions),
    frequency: z.enum(frequencyOptions),
    grassCondition: z.enum(grassConditionOptions),
    baggingRequired: z.enum(yesNoUnsureOptions),
    cleanupRequired: z.enum(yesNoUnsureOptions),
    gateAccess: z.enum(yesNoUnsureOptions),
    preferredDay: z.preprocess(
      emptyToUndefined,
      z.string().trim().max(80, "Preferred day is too long").optional()
    ),
    notes: z.preprocess(emptyToUndefined, z.string().trim().max(1000, "Notes are too long").optional()),
    company: z.string().optional().default("")
  })
  .superRefine((value, context) => {
    if (value.company.trim().length > 0) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["company"],
        message: "Spam protection failed"
      });
    }
  });

export const quoteRequestSchema = quoteRequestBaseSchema.transform(({ company: _company, ...request }) => ({
  ...request,
  postalCode: formatCanadianPostalCode(request.postalCode)
}));

export type QuoteRequestInput = z.input<typeof quoteRequestSchema>;
export type QuoteRequest = z.output<typeof quoteRequestSchema>;

export type QuoteRequestFieldErrors = Partial<Record<keyof QuoteRequestInput | "form", string>>;

export function getQuoteRequestFieldErrors(error: ZodError): QuoteRequestFieldErrors {
  return error.issues.reduce<QuoteRequestFieldErrors>((errors, issue) => {
    const key = issue.path[0];

    if (typeof key === "string" && !(key in errors)) {
      errors[key as keyof QuoteRequestFieldErrors] = issue.message;
    }

    return errors;
  }, {});
}
