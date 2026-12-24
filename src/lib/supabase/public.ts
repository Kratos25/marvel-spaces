import { createClient } from "@supabase/supabase-js";

/**
 * Cookie-less client for public pages. Because it doesn't read cookies,
 * pages using it can be statically generated and revalidated (ISR).
 */
export function createPublicClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}
