"use server";

import { z } from "zod";
import { createPublicClient } from "@/lib/supabase/public";
import { visitorEnquiryMessage, type EnquiryPropertyDetails } from "@/lib/whatsapp";
import { whatsappLink } from "@/lib/utils";
import type { FormState } from "@/types";

const optionalText = (max: number) => z.string().trim().max(max).optional().transform((v) => v || null);

const enquirySchema = z.object({
  first_name: z.string().trim().min(1, "Enter your first name").max(80),
  last_name: optionalText(80),
  email: z
    .string()
    .trim()
    .max(160)
    .optional()
    .refine((v) => !v || z.string().email().safeParse(v).success, "Enter a valid email address")
    .transform((v) => v || null),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone number we can reach you on")
    .max(20, "Phone number is too long")
    .regex(/^[+\d\s()-]+$/, "Use digits, spaces and + only"),
  plot_preference: optionalText(120),
  preferred_visit_date: z
    .string()
    .optional()
    .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), "Pick a valid date")
    .transform((v) => v || null),
  message: optionalText(2000),
  property_id: z
    .string()
    .optional()
    .refine((v) => !v || z.string().uuid().safeParse(v).success, "Choose a property from the list")
    .transform((v) => v || null),
  source: z.enum(["contact_page", "property_page", "site_visit"]).catch("contact_page"),
});

const PROPERTY_FIELDS = "id, title, slug, location, configuration, area, total_price, price_per_sqft";

export async function submitEnquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  // Bots fill the hidden honeypot field — pretend success and drop it.
  if (formData.get("company")) return { ok: true, message: "Thanks! We’ll be in touch shortly." };

  const parsed = enquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      errors[key] ??= issue.message;
    }
    return { ok: false, message: "Check the highlighted fields and try again.", errors };
  }

  const supabase = createPublicClient();

  // Look the property up on the server so the WhatsApp message uses real details.
  // (The database also copies them onto the enquiry itself.)
  let property: EnquiryPropertyDetails | null = null;
  if (parsed.data.property_id) {
    const { data } = await supabase
      .from("properties")
      .select(PROPERTY_FIELDS)
      .eq("id", parsed.data.property_id)
      .eq("is_published", true)
      .maybeSingle();
    if (!data) {
      return {
        ok: false,
        message: "Check the highlighted fields and try again.",
        errors: { property_id: "This property is no longer listed. Choose another, or pick General enquiry." },
      };
    }
    property = data as EnquiryPropertyDetails;
  }

  const { error } = await supabase.from("enquiries").insert(parsed.data);

  if (error) {
    console.error("[submitEnquiry]", error);
    return { ok: false, message: "Your enquiry couldn’t be sent. Try again, or reach us on WhatsApp." };
  }

  return {
    ok: true,
    message: "Enquiry received.",
    whatsappUrl: whatsappLink(visitorEnquiryMessage(parsed.data, property)),
  };
}
