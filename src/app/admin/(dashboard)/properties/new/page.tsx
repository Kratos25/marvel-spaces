import Link from "next/link";
import { PropertyForm } from "@/components/admin/PropertyForm";

export default function NewPropertyPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link href="/admin/properties" className="text-sm text-gray-500 hover:underline">← Properties</Link>
      <h1 className="text-2xl font-semibold">Add property</h1>
      <PropertyForm />
    </div>
  );
}
