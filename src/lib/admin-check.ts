import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * Is the signed-in user listed in public.admins?
 * Uses the is_admin() database function (not blocked by row-level security),
 * falling back to a direct read. Returns the database error, if any,
 * instead of silently treating it as "not an admin".
 */
export async function checkIsAdmin(
  supabase: SupabaseClient,
  userId: string,
): Promise<{ isAdmin: boolean; error: string | null }> {
  const rpc = await supabase.rpc("is_admin");
  if (!rpc.error) return { isAdmin: rpc.data === true, error: null };

  const direct = await supabase.from("admins").select("user_id").eq("user_id", userId).maybeSingle();
  if (!direct.error) return { isAdmin: Boolean(direct.data), error: null };

  console.error("[checkIsAdmin] is_admin():", rpc.error.message, "| admins table:", direct.error.message);
  return { isAdmin: false, error: direct.error.message || rpc.error.message };
}
