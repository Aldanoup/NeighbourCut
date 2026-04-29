import "server-only";

import type { QuoteEstimate } from "@/lib/quote/estimate";
import { formatQuoteNotification } from "@/lib/quote/format";
import type { QuoteRequest } from "@/lib/quote/schema";

type SendTelegramQuoteAlertInput = {
  quote: QuoteRequest;
  estimate: QuoteEstimate;
  quoteId?: string;
};

export async function sendTelegramQuoteAlert({
  quote,
  estimate,
  quoteId
}: SendTelegramQuoteAlertInput) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return { status: "skipped" as const };
  }

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: formatQuoteNotification(quote, estimate, quoteId),
      disable_web_page_preview: true
    })
  });

  if (!response.ok) {
    throw new Error(`Telegram alert failed with status ${response.status}`);
  }

  return { status: "sent" as const };
}
