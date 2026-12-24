import Link from "next/link";
import { SmartImage } from "@/components/shared/SmartImage";
import { images, tamhini } from "@/config/content";

export function LayoutSection() {
  return (
    <section className="py-12">
      <div className="container-x text-center">
        <h2 className="section-title">A Countryside Lifestyle, Closer to Nature</h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          Tamhini Valley offers an opportunity to explore farmhouse living in the scenic Sahyadri landscape.
        </p>
      </div>
      <div className="relative mt-8 h-64 w-full md:h-[480px]">
        <SmartImage src={images.layoutMap} alt="Site layout of the Tamhini Valley plots" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="container-x mt-8 grid gap-4 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="rounded-sm bg-brand-900 p-7 text-white">
          <h3 className="text-xl">Layout details</h3>
          <p className="mt-2 text-sm text-white/85">
            Demarcated with concrete boundary markers and underground utility conduits.
          </p>
          <Link
            href={`/contact?property=${tamhini.enquirySlug}`}
            className="btn-gold mt-6 px-5 py-2 text-sm"
          >
            Enquire about plots
          </Link>
        </div>
        {tamhini.layout.map((item) => (
          <div key={item.label} className="flex flex-col items-center justify-center rounded-sm bg-brand-100 p-7 text-center">
            <p className="text-3xl text-gold-deep">{item.value}</p>
            <p className="mt-1 text-xs text-muted">{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
