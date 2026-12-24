import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured } from "./env";
import { DEV_ADMIN_COOKIE, verifyDevSessionToken } from "@/lib/dev-admin";

type CookieToSet = { name: string; value: string; options: CookieOptions };

export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  const devSession = await verifyDevSessionToken(request.cookies.get(DEV_ADMIN_COOKIE)?.value);
  let hasSupabaseUser = false;

  if (!devSession && isSupabaseConfigured()) {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet: CookieToSet[]) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      },
    );
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      hasSupabaseUser = Boolean(user);
    } catch {
      hasSupabaseUser = false;
    }
  }

  const signedIn = hasSupabaseUser || Boolean(devSession);
  const { pathname } = request.nextUrl;
  const isLoginPage = pathname.startsWith("/admin/login");

  if (!signedIn && !isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(url);
  }

  if (signedIn && isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}
