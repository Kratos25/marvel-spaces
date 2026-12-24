import type { Metadata } from "next";
import { AboutIntro } from "@/components/about/AboutIntro";
import { VisionSection } from "@/components/about/VisionSection";
import { CoreCompetencies } from "@/components/about/CoreCompetencies";
import { WhatWeDo } from "@/components/about/WhatWeDo";
import { Associates } from "@/components/shared/Associates";
import { Services } from "@/components/shared/Services";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { PropertyShowcaseGallery } from "@/components/shared/PropertyShowcaseGallery";
import { FaqSection } from "@/components/shared/FaqSection";
import { getShowcaseProperties } from "@/lib/data";

export const metadata: Metadata = {
  title: "About us",
  description: "Marvel Spaces helps buyers find the right plot, home or commercial space.",
};

// Re-generate at most once a minute so the showcase picks up new properties.
export const revalidate = 60;

export default async function AboutPage() {
  const showcase = await getShowcaseProperties();
  return (
    <>
      <AboutIntro />
      <VisionSection />
      <Associates />
      <Services />
      <CoreCompetencies />
      <WhatWeDo />
      <CtaBanner
        title="Experience Luxury Properties in Person"
        description="A site visit lets you experience the landscape, explore the property and speak directly with our team."
        ctaLabel="Contact us"
        ctaHref="/contact"
      />
      <PropertyShowcaseGallery properties={showcase} />
      <FaqSection />
    </>
  );
}
