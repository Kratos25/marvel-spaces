"use client";

import Link from "next/link";
import { startTransition, useActionState } from "react";
import { saveProperty } from "@/app/admin/actions/properties";
import { AVAILABILITY_OPTIONS, PROPERTY_CATEGORIES } from "@/lib/constants";
import type { FormState, Property } from "@/types";
import { Card, Checkbox, TextArea, TextField } from "./FormBits";
import { ImageUploader } from "./ImageUploader";
import { HighlightsEditor } from "./HighlightsEditor";

const initial: FormState = { ok: false, message: "" };

export function PropertyForm({ property }: { property?: Property }) {
  const [state, action, pending] = useActionState(saveProperty, initial);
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
      <input type="hidden" name="id" value={property?.id ?? ""} />

      <Card title="Basics">
        <div className="grid gap-5 md:grid-cols-2">
          <TextField label="Title" name="title" required defaultValue={property?.title} error={err("title")} />
          <TextField
            label="URL slug"
            name="slug"
            defaultValue={property?.slug}
            error={err("slug")}
            hint="Leave blank to generate from the title, e.g. godrej-eden-estate"
          />
          <div>
            <label htmlFor="category" className="admin-label">Category</label>
            <select id="category" name="category" defaultValue={property?.category ?? "residential_plots"} className="admin-input">
              {PROPERTY_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
            {err("category") && <p className="mt-1 text-xs text-red-600">{err("category")}</p>}
          </div>
          <TextField label="Location" name="location" defaultValue={property?.location} placeholder="Hinjewadi, Pune" error={err("location")} />
          <TextField label="Configuration" name="configuration" defaultValue={property?.configuration ?? ""} placeholder="Luxurious 2BHK & 3BHK" />
          <TextField label="Sort order" name="sort_order" type="number" defaultValue={property?.sort_order ?? 0} hint="Lower numbers show first" />
        </div>
        <TextArea label="Description" name="description" rows={4} defaultValue={property?.description ?? ""} error={err("description")} />
      </Card>

      <Card title="Pricing & plot details">
        <div className="grid gap-5 md:grid-cols-2">
          <TextField label="Total price (₹)" name="total_price" type="number" min={0} step="1" defaultValue={property?.total_price ?? ""} hint="Leave blank to show “Price on request”" error={err("total_price")} />
          <TextField label="Price per sq. ft (₹)" name="price_per_sqft" type="number" min={0} step="0.01" defaultValue={property?.price_per_sqft ?? ""} error={err("price_per_sqft")} />
          <TextField label="Plot dimensions" name="plot_dimensions" defaultValue={property?.plot_dimensions ?? ""} placeholder="28m (L) × 29m (W)" />
          <TextField label="Area" name="area" defaultValue={property?.area ?? ""} placeholder="11 Gunta (8,800 SQFT)" />
          <TextField label="Road frontage" name="road_frontage" defaultValue={property?.road_frontage ?? ""} placeholder="7.5m Internal Road" />
        </div>
        <TextArea
          label="Inclusions"
          name="inclusions"
          rows={6}
          defaultValue={property?.inclusions.join("\n") ?? ""}
          hint="One per line, e.g. “Underground electricity connection ready”"
        />
        <HighlightsEditor name="highlights" defaultValue={property?.highlights ?? []} />
      </Card>

      <Card title="Images">
        <ImageUploader name="cover_image" label="Cover image" folder="properties" defaultValue={property?.cover_image ? [property.cover_image] : []} hint="Used on cards and as the main photo. Landscape, at least 1600px wide." />
        <ImageUploader name="gallery" label="Gallery" folder="properties" multiple defaultValue={property?.gallery ?? []} hint="The first two appear beside the main photo on the property page." />
      </Card>

      <Card title="Availability & visibility">
        <div className="max-w-xs">
          <label htmlFor="availability" className="admin-label">Availability</label>
          <select id="availability" name="availability" defaultValue={property?.availability ?? "available"} className="admin-input">
            {AVAILABILITY_OPTIONS.map((a) => (
              <option key={a.value} value={a.value}>{a.label}</option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500">Booked and Sold show a label on the website. Sold properties can’t be booked.</p>
        </div>
        <div className="flex flex-wrap gap-6">
          <Checkbox name="is_published" label="Published on website" defaultChecked={property?.is_published ?? true} />
          <Checkbox name="is_featured" label="Featured" defaultChecked={property?.is_featured ?? false} />
        </div>
      </Card>

      <div className="sticky bottom-0 -mx-6 flex items-center justify-between gap-4 border-t bg-gray-50/95 px-6 py-4 backdrop-blur lg:-mx-10 lg:px-10">
        <p role="status" className="text-sm text-red-600">{!state.ok && state.message}</p>
        <div className="flex gap-3">
          <Link href="/admin/properties" className="rounded-full border px-5 py-2 text-sm">Cancel</Link>
          <button type="submit" disabled={pending} className="btn-primary py-2 text-sm">
            {pending ? "Saving…" : property ? "Save changes" : "Create property"}
          </button>
        </div>
      </div>
    </form>
  );
}
