import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { PropertyForm } from "@/components/admin/PropertyForm";
import type { Property } from "@/types";

type Props = { params: Promise<{ id: string }> };

export default async function EditPropertyPage({ params }: Props) {
  const { id } = await params;
  const { supabase } = await getAdmin();
  const { data } = await supabase.from("properties").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const property = data as Property;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/admin/properties" className="text-sm text-gray-500 hover:underline">← Properties</Link>
      <h1 className="text-2xl font-semibold">Edit {property.title}</h1>
      <PropertyForm property={property} />
    </div>
  );
}
