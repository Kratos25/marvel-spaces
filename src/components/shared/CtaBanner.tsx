import Link from "next/link";
import { SmartImage } from "./SmartImage";
import { images } from "@/config/content";

type Props = { title: string; description: string; ctaLabel: string; ctaHref: string };

export function CtaBanner({ title, description, ctaLabel, ctaHref }: Props) {
  return (
    <section className="container-x py-10">
      <div className="relative overflow-hidden rounded-xl bg-brand-900 ring-1 ring-gold/30">
        <SmartImage src={images.ctaBanner} alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/95 via-brand-900/60 to-transparent" aria-hidden />
        <div className="relative flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-lg text-white">
            <h2 className="text-3xl leading-tight md:text-4xl">{title}</h2>
            <p className="mt-4 text-sm text-white/85">{description}</p>
          </div>
          <Link
            href={ctaHref}
            className="btn-gold w-fit"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
