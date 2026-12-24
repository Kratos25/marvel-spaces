import Link from "next/link";
import { Download, Search } from "lucide-react";
import { getAdmin } from "@/lib/auth";
import { ENQUIRY_STATUSES } from "@/lib/constants";
import { applyEnquiryFilters, parseEnquiryFilters } from "@/lib/enquiry-filters";
import { cn, formatDate } from "@/lib/utils";
import { adminReplyMessage, propertyDetailsLine, whatsappUrl } from "@/lib/whatsapp";
import { deleteEnquiry } from "@/app/admin/actions/enquiries";
import { StatusSelect } from "@/components/admin/StatusSelect";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import type { Enquiry } from "@/types";

const PAGE_SIZE = 20;
const SOURCE_LABELS: Record<string, string> = {
  contact_page: "Contact page",
  property_page: "Property page",
  site_visit: "Site visit request",
};

type Props = { searchParams: Promise<{ status?: string; q?: string; page?: string }> };

export default async function EnquiriesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const filters = parseEnquiryFilters(sp);
  const { status, q } = filters;
  const page = Math.max(1, Number(sp.page) || 1);
  const from = (page - 1) * PAGE_SIZE;

  const { supabase } = await getAdmin();
  const query = applyEnquiryFilters(
    supabase.from("enquiries").select("*", { count: "exact" }).order("created_at", { ascending: false }),
    filters,
  ).range(from, from + PAGE_SIZE - 1);
  const { data, count, error } = await query;
  const enquiries = (data ?? []) as Enquiry[];
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE));

  const href = (opts: { status?: string; q?: string; page?: number }) => {
    const params = new URLSearchParams();
    if (opts.status) params.set("status", opts.status);
    if (opts.q) params.set("q", opts.q);
    if (opts.page && opts.page > 1) params.set("page", String(opts.page));
    const qs = params.toString();
    return qs ? `?${qs}` : "";
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Enquiries</h1>
        <a
          href={`/admin/enquiries/export${href({ status, q })}`}
          className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm hover:border-brand-600"
        >
          <Download className="h-4 w-4" aria-hidden /> Export CSV
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <form role="search" action="/admin/enquiries" className="flex min-w-0 flex-1 basis-72 items-center gap-2">
          {status && <input type="hidden" name="status" value={status} />}
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" aria-hidden />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search by name, phone, email or property"
              aria-label="Search enquiries"
              className="admin-input mt-0 pl-9"
            />
          </div>
          <button type="submit" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700">
            Search
          </button>
          {q && (
            <Link href={`/admin/enquiries${href({ status })}`} className="text-sm text-gray-600 hover:underline">
              Clear
            </Link>
          )}
        </form>

        <nav className="flex flex-wrap gap-2" aria-label="Filter by status">
          {[{ value: undefined, label: "All" }, ...ENQUIRY_STATUSES].map((s) => (
            <Link
              key={s.label}
              href={`/admin/enquiries${href({ status: s.value, q })}`}
              className={cn(
                "rounded-full border px-3 py-1 text-sm",
                status === s.value ? "border-brand-600 bg-brand-600 text-white" : "bg-white text-gray-700",
              )}
            >
              {s.label}
            </Link>
          ))}
        </nav>
      </div>

      {q && !error && (
        <p className="text-sm text-gray-600">
          {count ?? 0} {count === 1 ? "enquiry" : "enquiries"} matching “{q}”
        </p>
      )}
      {error && <p className="text-sm text-red-600">Couldn’t load enquiries: {error.message}</p>}

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full min-w-[1000px] text-left text-sm">
          <thead className="border-b bg-gray-50 text-xs text-gray-500">
            <tr>
              <th className="px-4 py-3 font-medium">Received</th>
              <th className="px-4 py-3 font-medium">Name & contact</th>
              <th className="px-4 py-3 font-medium">Property & interest</th>
              <th className="px-4 py-3 font-medium">Message</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="divide-y align-top">
            {enquiries.map((e) => {
              const details = e.property_title
                ? propertyDetailsLine({
                    title: e.property_title,
                    slug: e.property_slug,
                    location: e.property_location,
                    configuration: e.property_configuration,
                    area: e.property_area,
                    total_price: e.property_total_price,
                    price_per_sqft: e.property_price_per_sqft,
                  })
                : "";
              return (
                <tr key={e.id}>
                  <td className="px-4 py-3 whitespace-nowrap text-gray-500">
                    {formatDate(e.created_at)}
                    <p className="text-xs">{SOURCE_LABELS[e.source] ?? e.source}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium">{e.first_name} {e.last_name}</p>
                    <a href={`tel:${e.phone}`} className="block text-gray-700 hover:underline">{e.phone}</a>
                    {e.email && <a href={`mailto:${e.email}`} className="block text-gray-500 hover:underline">{e.email}</a>}
                    <a
                      href={whatsappUrl(e.phone, adminReplyMessage(e))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-brand-700 hover:underline"
                    >
                      Reply on WhatsApp
                    </a>
                  </td>
                  <td className="max-w-xs px-4 py-3">
                    {e.property_title ? (
                      <>
                        {e.property_id && e.property_slug ? (
                          <Link href={`/properties/${e.property_slug}`} target="_blank" className="font-medium text-brand-700 hover:underline">
                            {e.property_title}
                          </Link>
                        ) : (
                          <span className="font-medium">
                            {e.property_title} <span className="text-xs font-normal text-gray-400">(no longer listed)</span>
                          </span>
                        )}
                        {e.property_location && <p className="text-xs text-gray-500">{e.property_location}</p>}
                        {details && <p className="text-xs text-gray-500">{details}</p>}
                      </>
                    ) : (
                      <span className="text-gray-500">General enquiry</span>
                    )}
                    {e.plot_preference && <p className="mt-1 text-xs text-gray-700">Plot preference: {e.plot_preference}</p>}
                    {e.preferred_visit_date && <p className="text-xs text-gray-700">Visit: {formatDate(e.preferred_visit_date)}</p>}
                  </td>
                  <td className="max-w-xs px-4 py-3 text-gray-600">
                    {e.message ? <p className="line-clamp-3 whitespace-pre-line" title={e.message}>{e.message}</p> : <span className="text-gray-400">—</span>}
                  </td>
                  <td className="px-4 py-3"><StatusSelect id={e.id} status={e.status} /></td>
                  <td className="px-4 py-3 text-right">
                    <form action={deleteEnquiry.bind(null, e.id)}>
                      <ConfirmButton message="Delete this enquiry?">Delete</ConfirmButton>
                    </form>
                  </td>
                </tr>
              );
            })}
            {!enquiries.length && (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-gray-500">
                  {q ? `No enquiries match “${q}”.` : `No enquiries ${status ? `marked “${status}”` : "yet"}.`}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">Page {page} of {totalPages}</span>
          <div className="flex gap-2">
            {page > 1 && <Link href={`/admin/enquiries${href({ status, q, page: page - 1 })}`} className="rounded-full border bg-white px-4 py-1.5">Previous</Link>}
            {page < totalPages && <Link href={`/admin/enquiries${href({ status, q, page: page + 1 })}`} className="rounded-full border bg-white px-4 py-1.5">Next</Link>}
          </div>
        </div>
      )}
    </div>
  );
}
