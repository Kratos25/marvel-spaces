import Link from "next/link";
import { SmartImage } from "@/components/shared/SmartImage";
import { formatINR } from "@/lib/utils";
import { AvailabilityBadge } from "./AvailabilityBadge";
import type { Property } from "@/types";

export function PropertyCard({ property }: { property: Property }) {
  const href = `/properties/${property.slug}`;
  return (
    <article className="flex h-full flex-col rounded-xl border border-black/10 bg-white p-2.5">
      <Link href={href} className="relative block aspect-[3/2] overflow-hidden rounded-lg">
        <SmartImage
          src={property.cover_image ?? property.gallery[0]}
          alt={property.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 90vw"
          className="object-cover transition-transform duration-500 hover:scale-[1.03]"
        />
        <AvailabilityBadge availability={property.availability} className="absolute top-3 left-3" />
      </Link>
      <div className="flex flex-1 flex-col px-1.5 pt-4 pb-2">
        <h3 className="text-xl font-medium">
          <Link href={href} className="hover:text-brand-600">
            {property.title}
          </Link>
        </h3>
        {property.location && <p className="mt-1 text-sm text-muted">{property.location}</p>}
        {property.configuration && <p className="mt-2">{property.configuration}</p>}
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-xs text-muted">Total Price</p>
            <p className="mt-0.5 text-lg">{formatINR(property.total_price) ?? "On request"}</p>
            <p className="text-xs text-muted">(Inclusive of all tax)</p>
          </div>
          {property.availability === "sold" ? (
            <Link href={`/properties/${property.slug}`} className="btn-outline shrink-0 px-5">
              View details
            </Link>
          ) : (
            <Link href={`/contact?property=${property.slug}`} className="btn-primary shrink-0 px-5">
              Make enquiry
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
