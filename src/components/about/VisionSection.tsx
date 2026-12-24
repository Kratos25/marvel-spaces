import { siteConfig } from "@/config/site";
import { SmartImage } from "@/components/shared/SmartImage";
import { images } from "@/config/content";

export function VisionSection() {
  return (
    <section className="container-x grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_1fr]">
      <div className="grid grid-cols-2 gap-4">
        {images.vision.map((src, i) => (
          <div key={src} className="relative h-56 overflow-hidden rounded-md md:h-72">
            <SmartImage src={src} alt={`${siteConfig.name} development ${i + 1}`} fill sizes="25vw" className="object-cover" />
          </div>
        ))}
      </div>
      <div>
        <h2 className="section-title">Our Vision</h2>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/80">
          <p>To be a market leader in providing sustainable real estate solutions in India.</p>
          <p>
            From discovering available farm plots to exploring farmhouse options and resort facilities, we want every
            enquiry to be a straightforward step towards understanding what Tamhini Valley has to offer.
          </p>
        </div>
      </div>
    </section>
  );
}
