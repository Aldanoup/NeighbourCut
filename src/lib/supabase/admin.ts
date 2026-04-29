import "server-only";

import { createClient } from "@supabase/supabase-js";
import type { QuoteInsertPayload } from "@/lib/quote/format";

export async function saveQuoteRequest(payload: QuoteInsertPayload) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error("Supabase quote storage is not configured");
  }

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });

  const { data, error } = await supabase
    .from("quote_requests")
    .insert(payload)
    .select("id")
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return {
    id: data?.id as string | undefined
  };
}
