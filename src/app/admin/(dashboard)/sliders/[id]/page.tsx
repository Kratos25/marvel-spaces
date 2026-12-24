import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { SliderForm } from "@/components/admin/SliderForm";
import type { Slide } from "@/types";

type Props = { params: Promise<{ id: string }> };

export default async function EditSlidePage({ params }: Props) {
  const { id } = await params;
  const { supabase } = await getAdmin();
  const { data } = await supabase.from("sliders").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link href="/admin/sliders" className="text-sm text-gray-500 hover:underline">← Homepage slider</Link>
      <h1 className="text-2xl font-semibold">Edit slide</h1>
      <SliderForm slide={data as Slide} />
    </div>
  );
}
