import { siteConfig } from "@/config/site";
import { SmartImage } from "@/components/shared/SmartImage";
import { images } from "@/config/content";

export function CoreCompetencies() {
  return (
    <section className="container-x py-16">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="section-title">Core competencies</h2>
          <p className="mt-3 max-w-md text-sm text-muted">
            {siteConfig.name} aims to make a significant contribution to the future of real estate projects.
          </p>
        </div>
        <p className="text-sm leading-relaxed text-ink/80">
          We take an integrated team approach to development so our projects address every design and lifestyle
          parameter, from the first planning stages through to completion.
        </p>
      </div>
      <div className="relative mt-8 h-72 overflow-hidden rounded-md md:h-[480px]">
        <SmartImage src={images.coreCompetencies} alt="Aerial view of a planned villa community" fill sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}
