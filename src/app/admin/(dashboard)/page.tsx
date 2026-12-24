import Link from "next/link";
import { getAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import type { Enquiry } from "@/types";

export default async function DashboardPage() {
  const { supabase } = await getAdmin();

  const countOf = async (table: string, filter?: [string, string | boolean]) => {
    let q = supabase.from(table).select("id", { count: "exact", head: true });
    if (filter) q = q.eq(filter[0], filter[1]);
    const { count } = await q;
    return count ?? 0;
  };

  const [properties, published, newEnquiries, totalEnquiries, slides, recent] = await Promise.all([
    countOf("properties"),
    countOf("properties", ["is_published", true]),
    countOf("enquiries", ["status", "new"]),
    countOf("enquiries"),
    countOf("sliders", ["is_active", true]),
    supabase
      .from("enquiries")
      .select("id, first_name, last_name, phone, created_at, status, property_title")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  const stats = [
    { label: "New enquiries", value: newEnquiries, href: "/admin/enquiries?status=new" },
    { label: "All enquiries", value: totalEnquiries, href: "/admin/enquiries" },
    { label: "Published properties", value: `${published} / ${properties}`, href: "/admin/properties" },
    { label: "Active slides", value: slides, href: "/admin/sliders" },
  ];

  const recentEnquiries = (recent.data ?? []) as unknown as Enquiry[];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <Link href="/admin/properties/new" className="btn-primary py-2 text-sm">Add property</Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="rounded-xl border bg-white p-5 hover:border-brand-600">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className="mt-2 text-3xl font-semibold">{s.value}</p>
          </Link>
        ))}
      </div>

      <section className="rounded-xl border bg-white">
        <div className="flex items-center justify-between border-b px-5 py-4">
          <h2 className="font-semibold">Latest enquiries</h2>
          <Link href="/admin/enquiries" className="text-sm text-brand-700 hover:underline">See all</Link>
        </div>
        {recentEnquiries.length ? (
          <ul className="divide-y">
            {recentEnquiries.map((e) => (
              <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
                <span className="font-medium">{e.first_name} {e.last_name}</span>
                <span className="text-gray-500">{e.property_title ?? "General enquiry"}</span>
                <a href={`tel:${e.phone}`} className="text-gray-700">{e.phone}</a>
                <span className="text-gray-500">{formatDate(e.created_at)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-5 py-8 text-sm text-gray-500">No enquiries yet. They’ll appear here when visitors use the contact form.</p>
        )}
      </section>
    </div>
  );
}
