import Link from "next/link";
import { SliderForm } from "@/components/admin/SliderForm";

export default function NewSlidePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Link href="/admin/sliders" className="text-sm text-gray-500 hover:underline">← Homepage slider</Link>
      <h1 className="text-2xl font-semibold">Add slide</h1>
      <SliderForm />
    </div>
  );
}
