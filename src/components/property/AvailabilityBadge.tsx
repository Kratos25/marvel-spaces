import { availabilityLabel, type Availability } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** "Booked" / "Sold" label. Nothing is shown for available properties. */
export function AvailabilityBadge({ availability, className }: { availability: Availability; className?: string }) {
  if (availability === "available") return null;
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
        availability === "sold" ? "bg-ink text-white" : "bg-gold text-ink",
        className,
      )}
    >
      {availabilityLabel(availability)}
    </span>
  );
}
