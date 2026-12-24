"use client";

import { setPropertyAvailability } from "@/app/admin/actions/properties";
import { AVAILABILITY_OPTIONS, type Availability } from "@/lib/constants";
import { cn } from "@/lib/utils";

const colors: Record<Availability, string> = {
  available: "bg-brand-50 text-brand-700 border-brand-200",
  booked: "bg-amber-50 text-amber-800 border-amber-200",
  sold: "bg-gray-100 text-gray-700 border-gray-300",
};

export function AvailabilitySelect({ id, availability }: { id: string; availability: Availability }) {
  return (
    <form action={setPropertyAvailability.bind(null, id)}>
      <select
        name="availability"
        defaultValue={availability}
        aria-label="Availability"
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", colors[availability])}
      >
        {AVAILABILITY_OPTIONS.map((a) => (
          <option key={a.value} value={a.value}>
            {a.label}
          </option>
        ))}
      </select>
    </form>
  );
}
