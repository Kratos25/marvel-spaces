import { cookies } from "next/headers";
import { createClient as createSupabaseClient, type SupabaseClient } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/server";
import { createServiceClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { DEV_ADMIN_COOKIE, verifyDevSessionToken } from "@/lib/dev-admin";
import { checkIsAdmin } from "@/lib/admin-check";

export type AdminUser = { id: string; email?: string };

export type AdminContext = {
  supabase: SupabaseClient;
  user: AdminUser | null;
  isAdmin: boolean;
  /** Signed in with the temporary .env login */
  isDevAdmin: boolean;
  /** Dev admin has a service-role key, so data loads and saves */
  hasServiceKey: boolean;
};

/** Client used when nothing better is available — queries return errors instead of crashing. */
function fallbackClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || "http://127.0.0.1:54321",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "not-configured",
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
}

export async function getAdmin(): Promise<AdminContext> {
  const cookieStore = await cookies();
  const dev = await verifyDevSessionToken(cookieStore.get(DEV_ADMIN_COOKIE)?.value);

  if (dev) {
    const service = createServiceClient();
    return {
      supabase: service ?? fallbackClient(),
      user: { id: "dev-admin", email: dev.email },
      isAdmin: true,
      isDevAdmin: true,
      hasServiceKey: Boolean(service),
    };
  }

  if (!isSupabaseConfigured()) {
    return { supabase: fallbackClient(), user: null, isAdmin: false, isDevAdmin: false, hasServiceKey: false };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { supabase, user: null, isAdmin: false, isDevAdmin: false, hasServiceKey: false };

  const { isAdmin } = await checkIsAdmin(supabase, user.id);
  return { supabase, user: { id: user.id, email: user.email }, isAdmin, isDevAdmin: false, hasServiceKey: false };
}

/** Use at the top of every admin server action. Throws if the caller isn't an admin. */
export async function requireAdmin() {
  const result = await getAdmin();
  if (!result.user || !result.isAdmin) throw new Error("Unauthorized");
  return result;
}
