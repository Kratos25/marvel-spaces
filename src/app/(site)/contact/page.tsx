import type { Metadata } from "next";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { ContactForm } from "@/components/property/ContactForm";
import { getPropertyOptions } from "@/lib/data";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Send an enquiry or book a site visit with the Marvel Spaces team.",
};

type Props = { searchParams: Promise<{ property?: string; intent?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const sp = await searchParams;
  const properties = await getPropertyOptions();
  const selected = sp.property ? properties.find((p) => p.slug === sp.property) : undefined;
  const notice =
    sp.property && !selected ? "That property is no longer listed. Choose another below, or send a general enquiry." : null;
  const intent = sp.intent === "visit" ? "visit" : null;

  return (
    <>
      <section className="container-x py-8 md:py-10">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-xl bg-white p-2 shadow-[0_20px_60px_rgba(30,20,60,0.06)] lg:grid-cols-[5fr_7fr]">
          <div className="relative overflow-hidden rounded-lg bg-brand-900 p-8 text-white md:p-10">
            <h1 className="text-3xl font-semibold">Contact Information</h1>
            <p className="mt-2 text-lg text-white/80">Tell us what you’re looking for and we’ll get back to you.</p>
            <ul className="relative z-10 mt-12 space-y-10">
              <li className="flex items-center gap-6">
                <PhoneCall className="h-5 w-5 shrink-0 text-gold" aria-hidden />
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:underline">{siteConfig.phone}</a>
              </li>
              <li className="flex items-center gap-6">
                <Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden />
                <a href={`mailto:${siteConfig.email}`} className="hover:underline">{siteConfig.email}</a>
              </li>
              <li className="flex gap-6">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
                <address className="not-italic">{siteConfig.address.join(", ")}</address>
              </li>
            </ul>
            <div className="h-40" aria-hidden />
            <span className="absolute right-[-60px] bottom-[-60px] h-64 w-64 rounded-full bg-gold/15" aria-hidden />
            <span className="absolute right-44 bottom-44 h-12 w-12 rounded-full bg-gold/15" aria-hidden />
            <span className="absolute right-48 bottom-24 h-6 w-6 rounded-full bg-gold/15" aria-hidden />
          </div>
          <div className="p-6 md:p-12">
            <ContactForm properties={properties} selectedId={selected?.id ?? null} intent={intent} notice={notice} />
          </div>
        </div>
      </section>
      <section aria-label="Map" className="mt-8">
        <iframe
          title="Location map"
          src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapQuery)}&output=embed`}
          className="h-[380px] w-full border-0 grayscale-[30%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
