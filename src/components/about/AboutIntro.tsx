import { siteConfig } from "@/config/site";
import { BadgeCheck } from "lucide-react";
import { SmartImage } from "@/components/shared/SmartImage";
import { images } from "@/config/content";

export function AboutIntro() {
  return (
    <section className="container-x grid items-center gap-10 py-10 lg:grid-cols-2">
      <div>
        <h1 className="text-4xl font-medium">About {siteConfig.name}</h1>
        <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink/80">
          <p>
            At {siteConfig.name}, we believe that a property is more than a piece of land — it is an opportunity to create a
            lifestyle shaped by nature, comfort and meaningful experiences.
          </p>
          <p>
            At {siteConfig.name}, our mission is to facilitate seamless real estate transactions, foster client satisfaction
            and help every buyer find a space that fits their vision.
          </p>
        </div>
        {siteConfig.licence && (
          <div className="mt-6 inline-flex items-center gap-3 rounded-md border border-gold/40 bg-gold/15 py-2 pr-5 pl-2">
            <span className="relative h-14 w-14 overflow-hidden rounded border-2 border-ink/80 bg-white">
              <SmartImage src={images.shopAct} alt="Registration certificate" fill sizes="56px" className="object-cover" />
            </span>
            <span className="flex items-center gap-1.5 text-sm">
              <BadgeCheck className="h-4 w-4 text-gold-deep" aria-hidden />
              {siteConfig.licence}
            </span>
          </div>
        )}
      </div>
      <div className="grid grid-cols-3 items-start gap-4">
        {images.aboutGallery.map((src, i) => (
          <div key={src} className={`relative h-56 overflow-hidden rounded-md md:h-72 ${i === 1 ? "mt-4" : i === 2 ? "mt-8" : ""}`}>
            <SmartImage src={src} alt={`${siteConfig.name} project ${i + 1}`} fill sizes="20vw" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
