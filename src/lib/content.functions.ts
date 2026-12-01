import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";

// Public read of CMS overrides; RLS allows anon SELECT on site_content only.
export const getSiteContent = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return "{}";
  const supabase = createClient(url, key, { auth: { persistSession: false } });
  const { data, error } = await supabase.from("site_content").select("key, data");
  if (error) {
    console.error("site_content read failed", error.message);
    return "{}";
  }
  const out: Record<string, unknown> = {};
  for (const row of data ?? []) out[row.key] = row.data as unknown;
  return JSON.stringify(out);
});
