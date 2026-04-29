import "server-only";

import { Resend } from "resend";
import type { QuoteEstimate } from "@/lib/quote/estimate";
import { formatQuoteEmailSubject, formatQuoteNotification } from "@/lib/quote/format";
import type { QuoteRequest } from "@/lib/quote/schema";

type SendQuoteEmailInput = {
  quote: QuoteRequest;
  estimate: QuoteEstimate;
  quoteId?: string;
};

export async function sendQuoteEmail({ quote, estimate, quoteId }: SendQuoteEmailInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.QUOTE_NOTIFICATION_EMAIL;

  if (!apiKey || !from || !to) {
    return { status: "skipped" as const };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: quote.email,
    subject: formatQuoteEmailSubject(quote),
    text: formatQuoteNotification(quote, estimate, quoteId)
  });

  if (error) {
    throw new Error(error.message);
  }

  return { status: "sent" as const };
}
