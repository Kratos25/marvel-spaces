import Link from "next/link";
import { SmartImage } from "@/components/shared/SmartImage";
import { FeatureCards } from "@/components/shared/FeatureCards";
import { images, tamhini } from "@/config/content";

export function TamhiniSection() {
  return (
    <section className="container-x py-16 md:py-20">
      <h2 className="section-title">Tamhini Valley Properties</h2>
      <p className="mt-2 text-sm text-muted">Your private escape to the Sahyadris</p>

      <div className="mt-6 grid gap-4 md:grid-cols-[1.9fr_1fr]">
        <div className="relative h-72 overflow-hidden rounded-md md:h-[460px]">
          <SmartImage src={images.tamhini[0]} alt="Farmhouse in Tamhini Valley" fill sizes="(min-width: 768px) 65vw, 100vw" className="object-cover" />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
          {images.tamhini.slice(1).map((src, i) => (
            <div key={src} className="relative h-40 overflow-hidden rounded-md md:h-auto">
              <SmartImage src={src} alt={`Tamhini Valley farmhouse ${i + 2}`} fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h3 className="text-xl">Farmhouse plots</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            Own a piece of nature in the scenic landscapes of Tamhini Valley. Discover farm plots surrounded by greenery,
            mountain views and the tranquillity of the Sahyadris.
          </p>
          <dl className="mt-6 flex flex-wrap divide-x divide-black/15">
            {tamhini.stats.map((s) => (
              <div key={s.label} className="px-5 first:pl-0">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-3xl text-gold-deep">{s.value}</dd>
                <dd className="text-xs text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/properties?category=residential_plots" className="btn-primary">
              Explore properties
            </Link>
            <Link href={`/contact?property=${tamhini.enquirySlug}&intent=visit`} className="btn-outline">
              Book a site visit
            </Link>
          </div>
          <p className="mt-4 max-w-xs text-xs text-muted">
            Plot availability, pricing and applicable terms are subject to confirmation.
          </p>
        </div>
        <FeatureCards columns={2} />
      </div>
    </section>
  );
}
