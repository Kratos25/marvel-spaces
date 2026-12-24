import { HeroSlider } from "@/components/home/HeroSlider";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProjectShowcase } from "@/components/home/ProjectShowcase";
// import { TamhiniSection } from "@/components/home/TamhiniSection";
// import { LayoutSection } from "@/components/home/LayoutSection";
import { Associates } from "@/components/shared/Associates";
import { Services } from "@/components/shared/Services";
import { CtaBanner } from "@/components/shared/CtaBanner";
import { PropertyShowcaseGallery } from "@/components/shared/PropertyShowcaseGallery";
import { FaqSection } from "@/components/shared/FaqSection";
import { getActiveSlides, getProperties, getShowcaseProperties } from "@/lib/data";
import { tamhini } from "@/config/content";

// Re-generate at most once a minute; admin changes also revalidate instantly.
export const revalidate = 60;

export default async function HomePage() {
  const [slides, { items }, showcase] = await Promise.all([
    getActiveSlides(),
    getProperties({ limit: 30 }),
    getShowcaseProperties(),
  ]);

  return (
    <>
      <HeroSlider slides={slides} />
      <Associates />
      <AboutPreview />
      <Services />
      <ProjectShowcase properties={items} />
      {/* <TamhiniSection /> */}
      {/* <LayoutSection /> */}
      <CtaBanner
        title="Experience Tamhini Valley in Person"
        description="A site visit lets you experience the landscape, explore the property and speak directly with our team."
        ctaLabel="Schedule a site visit"
        ctaHref={`/contact?property=${tamhini.enquirySlug}&intent=visit`}
      />
      <PropertyShowcaseGallery properties={showcase} />
      <FaqSection />
    </>
  );
}
