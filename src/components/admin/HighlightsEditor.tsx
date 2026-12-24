"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { Highlight } from "@/types";

export function HighlightsEditor({ name, defaultValue = [] }: { name: string; defaultValue?: Highlight[] }) {
  const [items, setItems] = useState<Highlight[]>(defaultValue);

  const update = (i: number, field: keyof Highlight, value: string) =>
    setItems((prev) => prev.map((h, idx) => (idx === i ? { ...h, [field]: value } : h)));

  return (
    <div>
      <span className="admin-label">Highlight cards</span>
      <p className="mt-0.5 text-xs text-gray-500">Shown as green tiles on the property page. Leave empty to use the defaults.</p>
      <input type="hidden" name={name} value={JSON.stringify(items)} />
      <div className="mt-2 space-y-3">
        {items.map((h, i) => (
          <div key={i} className="grid gap-2 rounded-lg border bg-gray-50 p-3 sm:grid-cols-[1fr_2fr_auto]">
            <input
              value={h.title}
              onChange={(e) => update(i, "title", e.target.value)}
              placeholder="Title"
              aria-label={`Highlight ${i + 1} title`}
              className="admin-input mt-0"
            />
            <input
              value={h.description}
              onChange={(e) => update(i, "description", e.target.value)}
              placeholder="Short description"
              aria-label={`Highlight ${i + 1} description`}
              className="admin-input mt-0"
            />
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
              aria-label="Remove highlight"
              className="justify-self-end p-2 text-gray-500 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      {items.length < 8 && (
        <button
          type="button"
          onClick={() => setItems((prev) => [...prev, { title: "", description: "" }])}
          className="mt-3 inline-flex items-center gap-1 text-sm text-brand-700 hover:underline"
        >
          <Plus className="h-4 w-4" /> Add highlight
        </button>
      )}
    </div>
  );
}
