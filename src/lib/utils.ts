import { clsx, type ClassValue } from "clsx";
import { siteConfig } from "@/config/site";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(value: number | null | undefined) {
  if (value === null || value === undefined) return null;
  return inr.format(value);
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

/** wa.me link to the business (or another number) with an optional prefilled message. */
export function whatsappLink(message?: string, phone: string = siteConfig.whatsappNumber) {
  let digits = phone.replace(/\D/g, "");
  if (digits.length === 10) digits = `91${digits}`; // Indian number typed without country code
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${digits}${text}`;
}

export function formatDate(value: string | null | undefined) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function parseJsonArray<T = unknown>(value: FormDataEntryValue | null | undefined): T[] {
  if (typeof value !== "string" || !value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}
