import { ENQUIRY_STATUSES } from "@/lib/constants";
import type { EnquiryStatus } from "@/types";

export type EnquiryFilters = { status?: EnquiryStatus; q?: string };

export function parseEnquiryFilters(sp: { status?: string | null; q?: string | null }): EnquiryFilters {
  const status = ENQUIRY_STATUSES.some((s) => s.value === sp.status) ? (sp.status as EnquiryStatus) : undefined;
  const q = (sp.q ?? "").trim().slice(0, 80) || undefined;
  return { status, q };
}

/** Keep only characters that are safe inside a PostgREST filter value. */
function cleanTerm(term: string) {
  return term.replace(/[^\p{L}\p{N}@.+_-]/gu, "");
}

type Filterable<T> = { eq(column: string, value: string): T; or(filters: string): T };

/**
 * Applies the status filter and the search box to an enquiries query.
 * Every word must match the name, email, phone or property name, so
 * "rahul eden" finds Rahul's enquiry about Godrej Eden Estate.
 */
export function applyEnquiryFilters<T extends Filterable<T>>(query: T, { status, q }: EnquiryFilters): T {
  let result = query;
  if (status) result = result.eq("status", status);
  if (!q) return result;

  const terms = q.split(/\s+/).map(cleanTerm).filter(Boolean).slice(0, 4);
  for (const term of terms) {
    const like = `"%${term}%"`;
    const conditions = [
      `first_name.ilike.${like}`,
      `last_name.ilike.${like}`,
      `email.ilike.${like}`,
      `property_title.ilike.${like}`,
    ];
    const digits = term.replace(/\D/g, "");
    if (digits.length >= 3) conditions.push(`phone_digits.ilike."%${digits}%"`);
    result = result.or(conditions.join(","));
  }
  return result;
}
