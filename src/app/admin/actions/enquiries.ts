"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import type { EnquiryStatus } from "@/types";

const STATUSES: EnquiryStatus[] = ["new", "contacted", "closed"];

export async function updateEnquiryStatus(id: string, formData: FormData) {
  const status = String(formData.get("status")) as EnquiryStatus;
  if (!STATUSES.includes(status)) throw new Error("Invalid status");
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("enquiries").update({ status }).eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}

export async function deleteEnquiry(id: string) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) throw new Error(error.message);
  revalidatePath("/admin", "layout");
}
