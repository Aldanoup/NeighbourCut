"use client";

import { type FormEvent, useMemo, useState } from "react";
import { Loader2, Upload } from "lucide-react";
import { businessConfig } from "@/lib/business";
import { getStartingEstimate, type QuoteEstimateInput } from "@/lib/quote/estimate";
import {
  getQuoteRequestFieldErrors,
  quoteRequestSchema,
  type QuoteRequestFieldErrors
} from "@/lib/quote/schema";

const initialEstimateInput: QuoteEstimateInput = {
  lawnSize: "unsure",
  frequency: "unsure",
  grassCondition: "maintained",
  baggingRequired: "unsure",
  cleanupRequired: "unsure"
};

const inputClass =
  "mt-2 w-full rounded-md border border-green-900/15 bg-white px-3 py-3 text-base text-stone-950 shadow-sm outline-none transition focus:border-green-700 focus:ring-4 focus:ring-green-700/10";

const labelClass = "text-sm font-semibold text-stone-900";
const helpClass = "mt-1 text-sm leading-6 text-stone-600";

type Status = {
  type: "idle" | "success" | "error";
  message: string;
};

type EstimateField = keyof QuoteEstimateInput;

function FieldError({
  errors,
  name
}: {
  errors: QuoteRequestFieldErrors;
  name: keyof QuoteRequestFieldErrors;
}) {
  const message = errors[name];

  if (!message) {
    return null;
  }

  return (
    <p id={`${String(name)}-error`} className="mt-2 text-sm font-medium text-red-700">
      {message}
    </p>
  );
}

export function QuoteForm() {
  const [errors, setErrors] = useState<QuoteRequestFieldErrors>({});
  const [status, setStatus] = useState<Status>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [estimateInput, setEstimateInput] = useState<QuoteEstimateInput>(initialEstimateInput);

  const estimate = useMemo(() => getStartingEstimate(estimateInput), [estimateInput]);

  function updateEstimateField<Field extends EstimateField>(
    field: Field,
    value: QuoteEstimateInput[Field]
  ) {
    setEstimateInput((current) => ({
      ...current,
      [field]: value
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const rawPayload = Object.fromEntries(formData.entries());
    const parsed = quoteRequestSchema.safeParse(rawPayload);

    setStatus({ type: "idle", message: "" });

    if (!parsed.success) {
      setErrors(getQuoteRequestFieldErrors(parsed.error));
      setStatus({ type: "error", message: "Please check the highlighted fields." });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(rawPayload)
      });
      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
        fieldErrors?: QuoteRequestFieldErrors;
      };

      if (!response.ok || !result.ok) {
        setErrors(result.fieldErrors ?? {});
        setStatus({
          type: "error",
          message: result.message ?? "The quote request could not be sent. Please try again."
        });
        return;
      }

      form.reset();
      setEstimateInput(initialEstimateInput);
      setStatus({
        type: "success",
        message: result.message ?? "Thanks - your quote request was sent."
      });
    } catch {
      setStatus({
        type: "error",
        message: "The quote request could not be sent. Please check your connection and try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-6">
      <div className="hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Name
          </label>
          <input
            className={inputClass}
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          <FieldError errors={errors} name="name" />
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            Phone
          </label>
          <input
            className={inputClass}
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          <FieldError errors={errors} name="phone" />
        </div>

        <div>
          <label className={labelClass} htmlFor="email">
            Email
          </label>
          <input
            className={inputClass}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          <FieldError errors={errors} name="email" />
        </div>

        <div>
          <label className={labelClass} htmlFor="preferredDay">
            Preferred day
          </label>
          <input
            className={inputClass}
            id="preferredDay"
            name="preferredDay"
            type="text"
            placeholder="Example: Tuesday or Friday"
            aria-invalid={Boolean(errors.preferredDay)}
            aria-describedby={errors.preferredDay ? "preferredDay-error" : undefined}
          />
          <FieldError errors={errors} name="preferredDay" />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-[1.5fr_0.7fr_0.8fr]">
        <div>
          <label className={labelClass} htmlFor="address">
            Address
          </label>
          <input
            className={inputClass}
            id="address"
            name="address"
            type="text"
            autoComplete="street-address"
            aria-invalid={Boolean(errors.address)}
            aria-describedby={errors.address ? "address-error" : undefined}
          />
          <FieldError errors={errors} name="address" />
        </div>

        <div>
          <label className={labelClass} htmlFor="postalCode">
            Postal code
          </label>
          <input
            className={inputClass}
            id="postalCode"
            name="postalCode"
            type="text"
            autoComplete="postal-code"
            placeholder="L5N 1A1"
            aria-invalid={Boolean(errors.postalCode)}
            aria-describedby={errors.postalCode ? "postalCode-error" : undefined}
          />
          <FieldError errors={errors} name="postalCode" />
        </div>

        <div>
          <label className={labelClass} htmlFor="city">
            City
          </label>
          <input
            className={inputClass}
            id="city"
            name="city"
            type="text"
            defaultValue="Mississauga"
            autoComplete="address-level2"
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "city-error" : undefined}
          />
          <FieldError errors={errors} name="city" />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="lawnSize">
            Lawn size
          </label>
          <select
            className={inputClass}
            id="lawnSize"
            name="lawnSize"
            defaultValue="unsure"
            onChange={(event) => updateEstimateField("lawnSize", event.target.value as QuoteEstimateInput["lawnSize"])}
            aria-invalid={Boolean(errors.lawnSize)}
          >
            <option value="unsure">Unsure</option>
            <option value="small">Small</option>
            <option value="medium">Medium</option>
            <option value="large">Large / complex</option>
          </select>
          <FieldError errors={errors} name="lawnSize" />
        </div>

        <div>
          <label className={labelClass} htmlFor="frequency">
            Frequency
          </label>
          <select
            className={inputClass}
            id="frequency"
            name="frequency"
            defaultValue="unsure"
            onChange={(event) => updateEstimateField("frequency", event.target.value as QuoteEstimateInput["frequency"])}
            aria-invalid={Boolean(errors.frequency)}
          >
            <option value="unsure">Unsure</option>
            <option value="weekly">Weekly</option>
            <option value="biweekly">Biweekly</option>
            <option value="one-time">One-time</option>
          </select>
          <FieldError errors={errors} name="frequency" />
        </div>

        <div>
          <label className={labelClass} htmlFor="grassCondition">
            Grass condition
          </label>
          <select
            className={inputClass}
            id="grassCondition"
            name="grassCondition"
            defaultValue="maintained"
            onChange={(event) =>
              updateEstimateField("grassCondition", event.target.value as QuoteEstimateInput["grassCondition"])
            }
            aria-invalid={Boolean(errors.grassCondition)}
          >
            <option value="maintained">Maintained</option>
            <option value="slightly_overgrown">Slightly overgrown</option>
            <option value="overgrown">Overgrown</option>
            <option value="unsure">Unsure</option>
          </select>
          <FieldError errors={errors} name="grassCondition" />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="baggingRequired">
            Bagging required
          </label>
          <select
            className={inputClass}
            id="baggingRequired"
            name="baggingRequired"
            defaultValue="unsure"
            onChange={(event) =>
              updateEstimateField("baggingRequired", event.target.value as QuoteEstimateInput["baggingRequired"])
            }
            aria-invalid={Boolean(errors.baggingRequired)}
          >
            <option value="unsure">Unsure</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
          <FieldError errors={errors} name="baggingRequired" />
        </div>

        <div>
          <label className={labelClass} htmlFor="cleanupRequired">
            Light cleanup required
          </label>
          <select
            className={inputClass}
            id="cleanupRequired"
            name="cleanupRequired"
            defaultValue="unsure"
            onChange={(event) =>
              updateEstimateField("cleanupRequired", event.target.value as QuoteEstimateInput["cleanupRequired"])
            }
            aria-invalid={Boolean(errors.cleanupRequired)}
          >
            <option value="unsure">Unsure</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
          <FieldError errors={errors} name="cleanupRequired" />
        </div>

        <div>
          <label className={labelClass} htmlFor="gateAccess">
            Gate access
          </label>
          <select
            className={inputClass}
            id="gateAccess"
            name="gateAccess"
            defaultValue="unsure"
            aria-invalid={Boolean(errors.gateAccess)}
          >
            <option value="unsure">Unsure</option>
            <option value="yes">Yes</option>
            <option value="no">No</option>
          </select>
          <FieldError errors={errors} name="gateAccess" />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="notes">
          Notes
        </label>
        <textarea
          className={`${inputClass} min-h-32 resize-y`}
          id="notes"
          name="notes"
          placeholder="Anything helpful about slope, access, grass length, pets, or cleanup."
          aria-invalid={Boolean(errors.notes)}
          aria-describedby={errors.notes ? "notes-error" : undefined}
        />
        <FieldError errors={errors} name="notes" />
      </div>

      <div className="rounded-lg border border-dashed border-green-900/25 bg-green-950/[0.03] p-4">
        <div className="flex items-start gap-3">
          <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-md bg-white text-green-800 shadow-sm">
            <Upload aria-hidden="true" className="size-5" />
          </div>
          <div>
            <label className={labelClass} htmlFor="photos">
              Photos
            </label>
            <p className={helpClass}>
              For now, describe the lawn and I can request photos when I reply.
            </p>
            <input
              className="mt-3 block w-full text-sm text-stone-600 file:mr-4 file:rounded-md file:border-0 file:bg-green-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white disabled:cursor-not-allowed disabled:opacity-60"
              id="photos"
              name="photos"
              type="file"
              multiple
              disabled
            />
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-green-900/10 bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold text-green-900">{estimate.label}</p>
        <p className={helpClass}>
          This is not a guaranteed quote. Final pricing depends on size, grass length, slope,
          access, bagging, cleanup, and visit frequency.
        </p>
      </div>

      {status.message ? (
        <div
          className={`rounded-lg border p-4 text-sm font-medium ${
            status.type === "success"
              ? "border-green-700/20 bg-green-700/10 text-green-950"
              : "border-red-700/20 bg-red-700/10 text-red-800"
          }`}
          role={status.type === "error" ? "alert" : "status"}
        >
          {status.message}
        </div>
      ) : null}

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-green-900 px-5 py-4 text-base font-semibold text-white shadow-sm transition hover:bg-green-800 focus:outline-none focus:ring-4 focus:ring-green-800/20 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        disabled={isSubmitting}
      >
        {isSubmitting ? <Loader2 aria-hidden="true" className="size-5 animate-spin" /> : null}
        {isSubmitting ? businessConfig.ctas.quoteFormSubmitting : businessConfig.ctas.quoteFormSubmit}
      </button>
    </form>
  );
}
