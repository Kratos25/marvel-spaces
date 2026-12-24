import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getAdmin } from "@/lib/auth";
import { deleteSlider, moveSlider, setSliderActive } from "@/app/admin/actions/sliders";
import { ConfirmButton, PendingButton } from "@/components/admin/ConfirmButton";
import type { Slide } from "@/types";

type Props = { searchParams: Promise<{ saved?: string }> };

export default async function AdminSlidersPage({ searchParams }: Props) {
  const { saved } = await searchParams;
  const { supabase } = await getAdmin();
  const { data } = await supabase
    .from("sliders")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  const slides = (data ?? []) as Slide[];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">Homepage slider</h1>
          <p className="mt-1 text-sm text-gray-500">Active slides rotate at the top of the homepage in this order. Use the arrows to move a slide earlier or later.</p>
        </div>
        <Link href="/admin/sliders/new" className="btn-primary py-2 text-sm">Add slide</Link>
      </div>
      {saved && <p className="rounded-lg bg-brand-50 px-4 py-2 text-sm text-brand-700">Slide saved.</p>}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {slides.map((s, i) => (
          <div key={s.id} className="overflow-hidden rounded-xl border bg-white">
            <div className="relative h-40 bg-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {s.image_url && <img src={s.image_url} alt="" className="h-full w-full object-cover" />}
              <span className="absolute top-2 left-2 rounded bg-black/60 px-2 py-0.5 text-xs text-white">
                Slide {i + 1} of {slides.length}
              </span>
            </div>
            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <p className="font-medium">{s.title}</p>
                <div className="flex shrink-0 gap-1">
                  <form action={moveSlider.bind(null, s.id, "up")}>
                    <PendingButton disabled={i === 0} title="Move earlier" className="rounded-md border p-1.5 text-gray-600 hover:border-brand-600 hover:text-brand-700 disabled:opacity-30">
                      <span className="sr-only">Move earlier</span>
                      <ArrowLeft className="h-4 w-4" aria-hidden />
                    </PendingButton>
                  </form>
                  <form action={moveSlider.bind(null, s.id, "down")}>
                    <PendingButton disabled={i === slides.length - 1} title="Move later" className="rounded-md border p-1.5 text-gray-600 hover:border-brand-600 hover:text-brand-700 disabled:opacity-30">
                      <span className="sr-only">Move later</span>
                      <ArrowRight className="h-4 w-4" aria-hidden />
                    </PendingButton>
                  </form>
                </div>
              </div>
              {s.tagline && <p className="text-xs text-gray-500">{s.tagline}</p>}
              <div className="flex items-center justify-between">
                <form action={setSliderActive.bind(null, s.id, !s.is_active)}>
                  <PendingButton className={s.is_active ? "rounded-full bg-brand-50 px-2.5 py-1 text-xs text-brand-700" : "rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600"}>
                    {s.is_active ? "Active" : "Hidden"}
                  </PendingButton>
                </form>
                <div className="flex items-center gap-4">
                  <Link href={`/admin/sliders/${s.id}`} className="text-sm text-brand-700 hover:underline">Edit</Link>
                  <form action={deleteSlider.bind(null, s.id)}>
                    <ConfirmButton message="Delete this slide?">Delete</ConfirmButton>
                  </form>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!slides.length && (
        <p className="rounded-xl border bg-white px-6 py-12 text-center text-sm text-gray-500">
          No slides yet — the homepage shows a default slide until you <Link href="/admin/sliders/new" className="text-brand-700 underline">add one</Link>.
        </p>
      )}
    </div>
  );
}
