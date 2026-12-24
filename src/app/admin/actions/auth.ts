"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import {
  DEV_ADMIN_COOKIE,
  DEV_SESSION_MAX_AGE,
  checkDevCredentials,
  createDevSessionToken,
  isDevAdminEnabled,
} from "@/lib/dev-admin";
import { checkIsAdmin } from "@/lib/admin-check";

export type LoginState = { error: string | null };

const INVALID = "That email and password don’t match an account.";

export async function signIn(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const nextRaw = String(formData.get("next") ?? "/admin");
  // Only allow redirects back into the admin area (prevents open redirects).
  const next = nextRaw.startsWith("/admin") && !nextRaw.startsWith("/admin/login") ? nextRaw : "/admin";

  if (!email || !password) return { error: "Enter your email and password." };

  // 1. Temporary admin from .env (only when DEV_ADMIN_* variables are set)
  if (isDevAdminEnabled() && (await checkDevCredentials(email, password))) {
    const token = await createDevSessionToken();
    if (token) {
      (await cookies()).set(DEV_ADMIN_COOKIE, token, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: DEV_SESSION_MAX_AGE,
      });
      redirect(next);
    }
  }

  // 2. Real Supabase admin accounts
  if (!isSupabaseConfigured()) return { error: INVALID };

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) return { error: INVALID };

  const { isAdmin, error: checkError } = await checkIsAdmin(supabase, data.user.id);
  if (!isAdmin) {
    await supabase.auth.signOut();
    if (checkError) {
      return { error: `Signed in, but the admin check failed: ${checkError}. Run supabase/fix-admin-access.sql in the SQL Editor.` };
    }
    return { error: `${data.user.email} isn’t in the admins list. Add this user with the SQL in the README.` };
  }

  redirect(next);
}

export async function signOut() {
  (await cookies()).delete(DEV_ADMIN_COOKIE);
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
