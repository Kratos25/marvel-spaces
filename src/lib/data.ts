import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import type { PropertyCategory } from "@/lib/constants";
import type { Property, PropertyOption, ShowcaseProperty, Slide } from "@/types";

// All public reads fail soft: a Supabase outage (or missing env vars during a
// first build) renders empty sections instead of crashing the page.

export async function getActiveSlides(): Promise<Slide[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("sliders")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: true });
    if (error) throw error;
    return (data ?? []) as Slide[];
  } catch (err) {
    console.error("[getActiveSlides]", err);
    return [];
  }
}

export async function getProperties(
  opts: { category?: PropertyCategory; limit?: number; featuredOnly?: boolean } = {},
): Promise<{ items: Property[]; total: number }> {
  try {
    const supabase = createPublicClient();
    let query = supabase
      .from("properties")
      .select("*", { count: "exact" })
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (opts.category) query = query.eq("category", opts.category);
    if (opts.featuredOnly) query = query.eq("is_featured", true);
    if (opts.limit) query = query.range(0, opts.limit - 1);

    const { data, error, count } = await query;
    if (error) throw error;
    return { items: (data ?? []) as Property[], total: count ?? 0 };
  } catch (err) {
    console.error("[getProperties]", err);
    return { items: [], total: 0 };
  }
}

export const getPropertyBySlug = cache(async (slug: string): Promise<Property | null> => {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("properties")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", true)
      .maybeSingle();
    if (error) throw error;
    return (data as Property) ?? null;
  } catch (err) {
    console.error("[getPropertyBySlug]", err);
    return null;
  }
});

export async function getAllPropertySlugs(): Promise<{ slug: string; updated_at: string }[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("properties")
      .select("slug, updated_at")
      .eq("is_published", true);
    if (error) throw error;
    return data ?? [];
  } catch {
    return [];
  }
}

/** Published properties for the enquiry form's property dropdown. */
export async function getPropertyOptions(): Promise<PropertyOption[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("properties")
      .select("id, title, slug, location, area, availability")
      .eq("is_published", true)
      .order("sort_order", { ascending: true })
      .order("title", { ascending: true });
    if (error) throw error;
    return (data ?? []) as PropertyOption[];
  } catch (err) {
    console.error("[getPropertyOptions]", err);
    return [];
  }
}

/** Published properties that have at least one photo, for the Property Showcase. */
export async function getShowcaseProperties(): Promise<ShowcaseProperty[]> {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase
      .from("properties")
      .select("id, title, slug, cover_image, gallery")
      .eq("is_published", true)
      .limit(60);
    if (error) throw error;
    return ((data ?? []) as ShowcaseProperty[]).filter((p) => p.cover_image || p.gallery?.length);
  } catch (err) {
    console.error("[getShowcaseProperties]", err);
    return [];
  }
}
