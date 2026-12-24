import { NextResponse, type NextRequest } from "next/server";
import { getAdmin } from "@/lib/auth";
import { applyEnquiryFilters, parseEnquiryFilters } from "@/lib/enquiry-filters";

export const dynamic = "force-dynamic";

// Quote every cell and neutralise spreadsheet formulas (CSV injection).
function cell(value: unknown) {
  let s = value === null || value === undefined ? "" : String(value);
  if (/^[=+\-@]/.test(s)) s = `'${s}`;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(request: NextRequest) {
  const { supabase, user, isAdmin } = await getAdmin();
  if (!user || !isAdmin) return new NextResponse("Unauthorized", { status: 401 });

  const params = request.nextUrl.searchParams;
  const filters = parseEnquiryFilters({ status: params.get("status"), q: params.get("q") });
  const query = applyEnquiryFilters(
    supabase
      .from("enquiries")
      .select(
        "created_at, first_name, last_name, phone, email, plot_preference, preferred_visit_date, message, source, status, " +
          "property_title, property_location, property_configuration, property_area, property_total_price, property_price_per_sqft",
      )
      .order("created_at", { ascending: false }),
    filters,
  ).limit(5000);

  const { data, error } = await query;
  if (error) return new NextResponse(error.message, { status: 500 });

  const header = [
    "Received", "First name", "Last name", "Phone", "Email",
    "Property", "Location", "Configuration", "Area", "Total price", "Price per sq ft",
    "Plot preference", "Visit date", "Message", "Source", "Status",
  ];
  const rows = ((data ?? []) as unknown as Record<string, unknown>[]).map((e) =>
    [
      new Date(String(e.created_at)).toISOString(),
      e.first_name, e.last_name, e.phone, e.email,
      e.property_title ?? "General enquiry", e.property_location, e.property_configuration, e.property_area,
      e.property_total_price, e.property_price_per_sqft,
      e.plot_preference, e.preferred_visit_date, e.message, e.source, e.status,
    ].map(cell).join(","),
  );

  const csv = "\uFEFF" + [header.map(cell).join(","), ...rows].join("\r\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
