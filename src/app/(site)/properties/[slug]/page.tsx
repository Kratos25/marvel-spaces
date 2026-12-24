import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { SmartImage } from "@/components/shared/SmartImage";
import { FeatureCards } from "@/components/shared/FeatureCards";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { AvailabilityBadge } from "@/components/property/AvailabilityBadge";
import { getPropertyBySlug } from "@/lib/data";
import { formatINR, whatsappLink } from "@/lib/utils";
import { siteConfig } from "@/config/site";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Property not found" };
  return {
    title: property.title,
    description: property.description?.slice(0, 160) ?? `${property.title} — ${property.location}`,
    openGraph: { images: property.cover_image ? [property.cover_image] : [] },
  };
}

export default async function PropertyDetailPage({ params }: Props) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const photos = [property.cover_image, ...property.gallery].filter((x): x is string => Boolean(x));
  const [main, second, third, ...rest] = photos;

  const specs = [
    { label: "Plot Dimensions", value: property.plot_dimensions },
    { label: "Area in Gunta", value: property.area },
    { label: "Road Frontage", value: property.road_frontage },
    { label: "Price per Sq. Ft", value: property.price_per_sqft ? `₹${property.price_per_sqft.toLocaleString("en-IN")}/- per sq. ft.` : null },
    { label: "Configuration", value: property.configuration },
    { label: "Location", value: property.location },
  ].filter((s) => s.value);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.description,
    url: `${siteConfig.url}/properties/${property.slug}`,
    image: photos,
  };

  return (
    <section className="container-x pt-4 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
        {/* Right column first on mobile so the hero image leads */}
        <div className="lg:order-2">
          <div className="mb-4 flex flex-wrap items-center gap-3 lg:hidden">
            <h1 className="text-3xl font-medium">{property.title}</h1>
            <AvailabilityBadge availability={property.availability} />
          </div>
          <div className="relative aspect-[2/1] overflow-hidden rounded-xl">
            <SmartImage src={main} alt={property.title} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
          {property.description && <p className="mt-6 leading-relaxed">{property.description}</p>}

          <div className="mt-6">
            <p className="text-sm text-muted">Total Plot Price</p>
            <p className="mt-1 text-2xl">{formatINR(property.total_price) ?? "Price on request"}</p>
            <p className="text-xs text-muted">(Inclusive of all tax)</p>
          </div>

          {property.availability === "sold" && (
            <p className="mt-6 rounded-md bg-ink/5 px-4 py-3 text-sm">
              This property has been sold. Explore our other plots, or ask us about similar options.
            </p>
          )}
          {property.availability === "booked" && (
            <p className="mt-6 rounded-md bg-gold/15 px-4 py-3 text-sm">
              This property is currently booked. Enquire to join the waiting list or hear about similar plots.
            </p>
          )}
          <div className="mt-6 flex flex-wrap gap-4">
            {property.availability === "available" && (
              <Link href={`/contact?property=${property.slug}&intent=visit`} className="btn-primary px-10 py-3 text-lg">
                Book this site
              </Link>
            )}
            {property.availability === "booked" && (
              <Link href={`/contact?property=${property.slug}`} className="btn-primary px-10 py-3 text-lg">
                Enquire about availability
              </Link>
            )}
            <Link href="/properties" className="btn-outline px-7 py-3 text-lg">
              Explore more plots
            </Link>
          </div>
          <a
            href={whatsappLink(`Hi ${siteConfig.shortName}, I'm interested in ${property.title}. ${siteConfig.url}/properties/${property.slug}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:underline"
          >
            <WhatsAppIcon className="h-4 w-4" /> Ask about this property on WhatsApp
          </a>
          <p className="mt-4 max-w-sm text-sm text-ink/70">
            Plot availability, pricing and applicable terms are subject to confirmation.
          </p>
        </div>

        <div className="lg:order-1">
          {(second || third) && (
            <div className="mb-6 grid grid-cols-2 gap-6">
              {[second, third].map((src, i) => (
                <div key={i} className="relative aspect-[1.05] overflow-hidden rounded-xl">
                  <SmartImage src={src} alt={`${property.title} photo ${i + 2}`} fill sizes="25vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
          <div className="hidden flex-wrap items-center gap-3 lg:flex">
            <h1 className="text-3xl font-medium">{property.title}</h1>
            <AvailabilityBadge availability={property.availability} />
          </div>

          {specs.length > 0 && (
            <dl className="mt-6 max-w-md">
              {specs.map((s) => (
                <div key={s.label} className="grid grid-cols-[9rem_1fr] items-center gap-4 border-b border-black/15 py-4 last:border-0">
                  <dt className="text-sm text-brand-700">{s.label}</dt>
                  <dd className="text-xl text-brand-600">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {property.inclusions.length > 0 && (
            <div className="mt-10">
              <h2 className="text-2xl font-medium">Plot Boundary Inclusions</h2>
              <ul className="mt-6 space-y-4">
                {property.inclusions.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="h-6 w-6 shrink-0 fill-gold text-brand-900" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 rounded-2xl bg-white p-6 md:p-10">
            <FeatureCards items={property.highlights} columns={2} />
          </div>
        </div>
      </div>

      {rest.length > 0 && (
        <div className="mt-14">
          <h2 className="text-2xl font-medium">More photos</h2>
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {rest.map((src, i) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                <SmartImage src={src} alt={`${property.title} photo ${i + 4}`} fill sizes="25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
