"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import { CATEGORY_VALUES, isAvailability } from "@/lib/constants";
import { parseJsonArray, slugify } from "@/lib/utils";
import type { FormState, Highlight } from "@/types";

const money = z.preprocess(
  (v) => (v === "" || v === null || v === undefined ? null : Number(v)),
  z.number({ invalid_type_error: "Enter a number" }).nonnegative("Must be 0 or more").nullable(),
);
const text = (max: number) => z.string().trim().max(max).optional().transform((v) => v || null);

const propertySchema = z.object({
  title: z.string().trim().min(2, "Enter a title").max(160),
  slug: z.string().trim().max(160).optional(),
  category: z.enum(CATEGORY_VALUES, { errorMap: () => ({ message: "Choose a category" }) }),
  location: z.string().trim().max(160).default(""),
  configuration: text(160),
  description: text(5000),
  total_price: money,
  price_per_sqft: money,
  plot_dimensions: text(120),
  area: text(120),
  road_frontage: text(120),
  sort_order: z.coerce.number().int().default(0),
  availability: z.enum(["available", "booked", "sold"]).catch("available"),
});

function revalidatePublic() {
  revalidatePath("/", "layout");
}

export async function saveProperty(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();

  const parsed = propertySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return { ok: false, message: "Check the highlighted fields.", errors };
  }

  const id = String(formData.get("id") ?? "") || null;
  const slug = slugify(parsed.data.slug || parsed.data.title);
  if (!slug) return { ok: false, message: "Check the highlighted fields.", errors: { slug: "Enter a valid slug" } };

  const inclusions = String(formData.get("inclusions") ?? "")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const highlights = parseJsonArray<Highlight>(formData.get("highlights"))
    .map((h) => ({ title: String(h?.title ?? "").trim(), description: String(h?.description ?? "").trim() }))
    .filter((h) => h.title);
  const gallery = parseJsonArray<string>(formData.get("gallery")).filter((u) => typeof u === "string" && u);

  const record = {
    ...parsed.data,
    slug,
    inclusions,
    highlights,
    gallery,
    cover_image: String(formData.get("cover_image") ?? "") || null,
    is_published: formData.get("is_published") === "on",
    is_featured: formData.get("is_featured") === "on",
  };

  const { error } = id
    ? await supabase.from("properties").update(record).eq("id", id)
    : await supabase.from("properties").insert(record);

  if (error) {
    if (error.code === "23505") {
      return { ok: false, message: "Check the highlighted fields.", errors: { slug: "Another property already uses this URL slug" } };
    }
    console.error("[saveProperty]", error);
    return { ok: false, message: `Couldn’t save the property: ${error.message}` };
  }

  revalidatePublic();
  redirect("/admin/properties?saved=1");
}

export async function deleteProperty(id: string) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("properties").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePublic();
  revalidatePath("/admin/properties");
}

export async function setPropertyPublished(id: string, published: boolean) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("properties").update({ is_published: published }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePublic();
  revalidatePath("/admin/properties");
}

export async function setPropertyAvailability(id: string, formData: FormData) {
  const availability = formData.get("availability");
  if (!isAvailability(availability)) throw new Error("Invalid availability");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("properties").update({ availability }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePublic();
  revalidatePath("/admin/properties");
}
