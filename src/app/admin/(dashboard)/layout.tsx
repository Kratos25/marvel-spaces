import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { signOut } from "@/app/admin/actions/auth";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { supabase, user, isAdmin, isDevAdmin, hasServiceKey } = await getAdmin();
  if (!user) redirect("/admin/login");

  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 text-center">
        <div>
          <h1 className="text-xl font-semibold">No admin access</h1>
          <p className="mt-2 text-sm text-gray-600">
            {user.email} is signed in but isn’t listed as an admin. Ask the site owner to add you.
          </p>
          <form action={signOut} className="mt-6">
            <button className="btn-primary py-2 text-sm">Sign out</button>
          </form>
        </div>
      </div>
    );
  }

  const { count } = await supabase.from("enquiries").select("id", { count: "exact", head: true }).eq("status", "new");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 lg:flex">
      <AdminSidebar email={user.email} newEnquiries={count ?? 0} />
      <main className="min-w-0 flex-1 p-6 lg:p-10">
        {isDevAdmin && (
          <div role="status" className="mb-6 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            <strong className="font-semibold">Temporary admin login.</strong> You’re signed in with the DEV_ADMIN_* credentials
            from the environment. Remove them before handing the site over.
            {!hasServiceKey && (
              <span className="mt-1 block">
                Data won’t load or save yet — add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> to
                your environment.
              </span>
            )}
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
