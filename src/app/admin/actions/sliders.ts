"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth";
import type { FormState } from "@/types";

const text = (max: number) => z.string().trim().max(max).optional().transform((v) => v || null);

const sliderSchema = z.object({
  title: z.string().trim().min(2, "Enter a title").max(120),
  tagline: text(120),
  description: text(400),
  image_url: text(1000),
  primary_label: text(40),
  primary_href: text(300),
  secondary_label: text(40),
  secondary_href: text(300),
});

export async function saveSlider(_prev: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();
  const parsed = sliderSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    return { ok: false, message: "Check the highlighted fields.", errors };
  }

  const id = String(formData.get("id") ?? "") || null;
  const record = { ...parsed.data, is_active: formData.get("is_active") === "on" };

  let error;
  if (id) {
    ({ error } = await supabase.from("sliders").update(record).eq("id", id));
  } else {
    // New slides go to the end; use the arrows on the slider list to move them.
    const { data: last } = await supabase
      .from("sliders")
      .select("sort_order")
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle();
    ({ error } = await supabase.from("sliders").insert({ ...record, sort_order: (last?.sort_order ?? 0) + 10 }));
  }

  if (error) {
    console.error("[saveSlider]", error);
    return { ok: false, message: `Couldn’t save the slide: ${error.message}` };
  }

  revalidatePath("/");
  redirect("/admin/sliders?saved=1");
}

export async function deleteSlider(id: string) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("sliders").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin/sliders");
}

export async function setSliderActive(id: string, active: boolean) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("sliders").update({ is_active: active }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/");
  revalidatePath("/admin/sliders");
}

/** Swap a slide with its neighbour. Order is renumbered 10, 20, 30… each time. */
export async function moveSlider(id: string, direction: "up" | "down") {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("sliders")
    .select("id, sort_order")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) throw new Error(error.message);

  const ids = (data ?? []).map((s) => s.id as string);
  const from = ids.indexOf(id);
  const to = direction === "up" ? from - 1 : from + 1;
  if (from === -1 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];

  const current = new Map((data ?? []).map((s) => [s.id as string, s.sort_order as number]));
  const updates = ids
    .map((slideId, index) => ({ id: slideId, sort_order: (index + 1) * 10 }))
    .filter((u) => current.get(u.id) !== u.sort_order);

  for (const u of updates) {
    const { error: updateError } = await supabase.from("sliders").update({ sort_order: u.sort_order }).eq("id", u.id);
    if (updateError) throw new Error(updateError.message);
  }

  revalidatePath("/");
  revalidatePath("/admin/sliders");
}
