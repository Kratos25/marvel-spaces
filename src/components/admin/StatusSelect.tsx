"use client";

import { updateEnquiryStatus } from "@/app/admin/actions/enquiries";
import { ENQUIRY_STATUSES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { EnquiryStatus } from "@/types";

const colors: Record<EnquiryStatus, string> = {
  new: "bg-amber-50 text-amber-800 border-amber-200",
  contacted: "bg-blue-50 text-blue-800 border-blue-200",
  closed: "bg-gray-100 text-gray-700 border-gray-200",
};

export function StatusSelect({ id, status }: { id: string; status: EnquiryStatus }) {
  return (
    <form action={updateEnquiryStatus.bind(null, id)}>
      <select
        name="status"
        defaultValue={status}
        aria-label="Enquiry status"
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className={cn("rounded-full border px-2.5 py-1 text-xs font-medium", colors[status])}
      >
        {ENQUIRY_STATUSES.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </form>
  );
}
