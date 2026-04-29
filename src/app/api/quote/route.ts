import { NextResponse } from "next/server";
import { sendQuoteEmail } from "@/lib/notifications/email";
import { sendTelegramQuoteAlert } from "@/lib/notifications/telegram";
import { getStartingEstimate } from "@/lib/quote/estimate";
import { buildQuoteInsertPayload } from "@/lib/quote/format";
import { getQuoteRequestFieldErrors, quoteRequestSchema } from "@/lib/quote/schema";
import { saveQuoteRequest } from "@/lib/supabase/admin";

export const runtime = "nodejs";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Could not read the quote request. Please try again."
      },
      { status: 400 }
    );
  }

  const parsed = quoteRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        fieldErrors: getQuoteRequestFieldErrors(parsed.error)
      },
      { status: 400 }
    );
  }

  const quote = parsed.data;
  const estimate = getStartingEstimate(quote);

  let quoteId: string | undefined;

  try {
    const savedQuote = await saveQuoteRequest(buildQuoteInsertPayload(quote, estimate));
    quoteId = savedQuote.id;
  } catch (error) {
    console.error("Failed to save quote request", error);

    return NextResponse.json(
      {
        ok: false,
        message: "The quote request could not be saved. Please try again or contact us directly."
      },
      { status: 500 }
    );
  }

  const notificationResults = await Promise.allSettled([
    sendQuoteEmail({ quote, estimate, quoteId }),
    sendTelegramQuoteAlert({ quote, estimate, quoteId })
  ]);

  notificationResults.forEach((result) => {
    if (result.status === "rejected") {
      console.error("Quote notification failed", result.reason);
    }
  });

  return NextResponse.json({
    ok: true,
    message: "Thanks - your quote request was sent. I will review it and reply with pricing.",
    quoteId,
    estimate: estimate.label
  });
}
