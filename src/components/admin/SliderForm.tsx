"use client";

import Link from "next/link";
import { startTransition, useActionState } from "react";
import { saveSlider } from "@/app/admin/actions/sliders";
import type { FormState, Slide } from "@/types";
import { Card, Checkbox, TextArea, TextField } from "./FormBits";
import { ImageUploader } from "./ImageUploader";

const initial: FormState = { ok: false, message: "" };

export function SliderForm({ slide }: { slide?: Slide }) {
  const [state, action, pending] = useActionState(saveSlider, initial);
  const err = (k: string) => state.errors?.[k];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="space-y-6"
    >
      <input type="hidden" name="id" value={slide?.id ?? ""} />
      <Card title="Content">
        <TextField label="Small text above title" name="tagline" defaultValue={slide?.tagline ?? ""} placeholder="Luxury Residentials · Plots · Commercial" />
        <TextField label="Title" name="title" required defaultValue={slide?.title} error={err("title")} />
        <TextArea label="Description" name="description" rows={3} defaultValue={slide?.description ?? ""} error={err("description")} />
        <ImageUploader name="image_url" label="Background image" folder="sliders" defaultValue={slide?.image_url ? [slide.image_url] : []} hint="Wide landscape image, at least 2000px wide." />
      </Card>
      <Card title="Buttons">
        <div className="grid gap-5 md:grid-cols-2">
          <TextField label="Primary button text" name="primary_label" defaultValue={slide?.primary_label ?? "Explore properties"} />
          <TextField label="Primary button link" name="primary_href" defaultValue={slide?.primary_href ?? "/properties"} />
          <TextField label="Secondary button text" name="secondary_label" defaultValue={slide?.secondary_label ?? "Contact us"} />
          <TextField label="Secondary button link" name="secondary_href" defaultValue={slide?.secondary_href ?? "/contact"} />
        </div>
        <p className="text-xs text-gray-500">Leave a button’s text empty to hide it.</p>
      </Card>
      <Card title="Display">
        <p className="text-sm text-gray-500">To change the order, use the arrows on the Homepage slider list.</p>
        <div className="flex flex-wrap items-end gap-6">
          <Checkbox name="is_active" label="Show on homepage" defaultChecked={slide?.is_active ?? true} />
        </div>
      </Card>
      <div className="flex items-center justify-between gap-4">
        <p role="status" className="text-sm text-red-600">{!state.ok && state.message}</p>
        <div className="flex gap-3">
          <Link href="/admin/sliders" className="rounded-full border px-5 py-2 text-sm">Cancel</Link>
          <button type="submit" disabled={pending} className="btn-primary py-2 text-sm">
            {pending ? "Saving…" : slide ? "Save slide" : "Create slide"}
          </button>
        </div>
      </div>
    </form>
  );
}
