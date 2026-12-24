import { siteConfig } from "@/config/site";
import { formatDate, formatINR } from "@/lib/utils";

/** Country code added to numbers typed without one (10-digit Indian mobiles). */
const DEFAULT_COUNTRY_CODE = "91";

/** Digits-only number in the international format wa.me expects. */
export function toWhatsAppNumber(phone: string) {
  let digits = phone.replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) digits = digits.slice(1);
  if (digits.length === 10) digits = DEFAULT_COUNTRY_CODE + digits;
  return digits;
}

export function whatsappUrl(phone: string, message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${toWhatsAppNumber(phone)}${text}`;
}

export type EnquiryPropertyDetails = {
  title: string;
  slug: string | null;
  location: string | null;
  configuration: string | null;
  area: string | null;
  total_price: number | null;
  price_per_sqft: number | null;
};

export function propertyUrl(slug: string | null | undefined) {
  return slug ? `${siteConfig.url.replace(/\/$/, "")}/properties/${slug}` : null;
}

/** e.g. "11 Gunta (8,800 SQFT) · ₹350 per sq ft · Total ₹30,80,000" */
export function propertyDetailsLine(p: EnquiryPropertyDetails) {
  return [
    p.configuration,
    p.area,
    p.price_per_sqft ? `₹${Number(p.price_per_sqft).toLocaleString("en-IN")} per sq ft` : null,
    p.total_price ? `Total ${formatINR(Number(p.total_price))}` : null,
  ]
    .filter(Boolean)
    .join(" · ");
}

function propertyHeading(p: EnquiryPropertyDetails) {
  return p.location ? `${p.title}, ${p.location}` : p.title;
}

type VisitorEnquiry = {
  first_name: string;
  last_name: string | null;
  phone: string;
  email: string | null;
  plot_preference: string | null;
  preferred_visit_date: string | null;
  message: string | null;
};

/** Message the visitor sends to the business right after submitting the form. */
export function visitorEnquiryMessage(e: VisitorEnquiry, property: EnquiryPropertyDetails | null) {
  const lines = [
    `Hi ${siteConfig.shortName}, I've just sent an enquiry on your website.`,
    "",
    `Name: ${[e.first_name, e.last_name].filter(Boolean).join(" ")}`,
    `Phone: ${e.phone}`,
    e.email ? `Email: ${e.email}` : null,
  ];

  if (property) {
    const details = propertyDetailsLine(property);
    const link = propertyUrl(property.slug);
    lines.push(`Property: ${propertyHeading(property)}`);
    if (details) lines.push(`Details: ${details}`);
    if (link) lines.push(`Link: ${link}`);
  } else {
    lines.push("Property: General enquiry");
  }

  if (e.plot_preference) lines.push(`Plot preference: ${e.plot_preference}`);
  if (e.preferred_visit_date) lines.push(`Preferred visit: ${formatDate(e.preferred_visit_date)}`);
  if (e.message) lines.push(`Message: ${e.message}`);

  return lines.filter((l) => l !== null).join("\n");
}

type AdminEnquiry = {
  first_name: string;
  preferred_visit_date: string | null;
  property_title: string | null;
  property_slug: string | null;
  property_location: string | null;
  property_configuration: string | null;
  property_area: string | null;
  property_total_price: number | null;
  property_price_per_sqft: number | null;
};

/** Message the admin sends back to the customer from the enquiry inbox. */
export function adminReplyMessage(e: AdminEnquiry) {
  const lines: string[] = [];
  if (e.property_title) {
    const property: EnquiryPropertyDetails = {
      title: e.property_title,
      slug: e.property_slug,
      location: e.property_location,
      configuration: e.property_configuration,
      area: e.property_area,
      total_price: e.property_total_price,
      price_per_sqft: e.property_price_per_sqft,
    };
    lines.push(`Hi ${e.first_name}, this is ${siteConfig.name} about your enquiry for ${propertyHeading(property)}.`);
    const details = propertyDetailsLine(property);
    if (details) lines.push(details);
    const link = propertyUrl(e.property_slug);
    if (link) lines.push(link);
  } else {
    lines.push(`Hi ${e.first_name}, this is ${siteConfig.name} about the enquiry you sent on our website.`);
  }
  if (e.preferred_visit_date) lines.push("", `You asked to visit on ${formatDate(e.preferred_visit_date)}.`);
  return lines.join("\n");
}
