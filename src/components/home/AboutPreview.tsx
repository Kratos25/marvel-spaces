import { siteConfig } from "@/config/site";
import Link from "next/link";
import { SmartImage } from "@/components/shared/SmartImage";
import { images } from "@/config/content";

export function AboutPreview() {
  return (
    <section className="container-x py-12">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.4fr_1fr]">
        <div>
          <h2 className="section-title">About {siteConfig.name}</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            At {siteConfig.name}, our mission is to facilitate seamless real estate transactions, foster client satisfaction
            and help every buyer find a space that fits their vision.
          </p>
          <Link href="/about" className="btn-outline mt-6 py-2 text-sm">
            More about us
          </Link>
        </div>
        <div className="grid grid-cols-[0.8fr_1fr] items-center gap-5">
          <div className="relative h-56 overflow-hidden rounded-md md:h-72">
            <SmartImage src={images.aboutBuilding} alt="Residential towers in Pune" fill sizes="25vw" className="object-cover" />
          </div>
          <div className="relative h-56 overflow-hidden rounded-md md:h-72">
            <SmartImage src={images.aboutVilla} alt="Farmhouse villa in Tamhini Valley" fill sizes="30vw" className="object-cover" />
          </div>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="text-xl">Our Vision</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              To be a market leader in providing sustainable real estate solutions in India.
            </p>
          </div>
          <div>
            <h3 className="text-xl">Core Competencies</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {siteConfig.name} aims to make a significant contribution to the future of real estate projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
