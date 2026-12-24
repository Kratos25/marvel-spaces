"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SmartImage } from "@/components/shared/SmartImage";
import { images } from "@/config/content";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import type { Slide } from "@/types";

// Shown only until the first slide is added in the admin panel.
const fallback: Slide = {
  id: "default",
  tagline: siteConfig.tagline,
  title: siteConfig.name,
  description: siteConfig.description,
  image_url: images.hero,
  primary_label: "Explore properties",
  primary_href: "/properties",
  secondary_label: "Contact us",
  secondary_href: "/contact",
  sort_order: 0,
  is_active: true,
};

export function HeroSlider({ slides }: { slides: Slide[] }) {
  const items = slides.length ? slides : [fallback];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = items.length;

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + count) % count), [count]);

  useEffect(() => {
    if (count < 2 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = setInterval(() => go(1), 6000);
    return () => clearInterval(timer);
  }, [count, paused, go]);

  return (
    <section className="container-x pt-2" aria-roledescription="carousel" aria-label="Featured projects">
      <div
        className="relative h-[460px] overflow-hidden rounded-3xl bg-brand-900 md:h-[540px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {items.map((s, i) => (
          <div
            key={s.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== index}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              i === index ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          >
            <SmartImage src={s.image_url} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-900/90 via-brand-900/45 to-transparent" aria-hidden />
            <div className="relative z-10 flex h-full max-w-2xl flex-col justify-end p-6 pb-12 text-white md:p-14">
              {s.tagline && <p className="text-sm tracking-[0.18em] text-gold-light uppercase">{s.tagline}</p>}
              {i === 0 ? (
                <h1 className="mt-2 text-3xl font-semibold uppercase md:text-5xl">{s.title}</h1>
              ) : (
                <h2 className="mt-2 text-3xl font-semibold uppercase md:text-5xl">{s.title}</h2>
              )}
              {s.description && <p className="mt-4 max-w-lg text-sm text-white/85 md:text-base">{s.description}</p>}
              <div className="mt-7 flex flex-wrap gap-3">
                {s.primary_label && (
                  <Link
                    href={s.primary_href || "/properties"}
                    tabIndex={i === index ? 0 : -1}
                    className="btn-gold"
                  >
                    {s.primary_label}
                  </Link>
                )}
                {s.secondary_label && (
                  <Link
                    href={s.secondary_href || "/contact"}
                    tabIndex={i === index ? 0 : -1}
                    className="inline-flex items-center rounded-full border border-gold/60 bg-brand-900/30 px-6 py-2.5 font-medium text-white backdrop-blur hover:border-gold hover:bg-brand-900/50"
                  >
                    {s.secondary_label}
                  </Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {count > 1 && (
        <div className="relative mt-4 flex items-center justify-end gap-3">
          <div className="absolute left-1/2 flex -translate-x-1/2 gap-1.5">
            {items.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={cn("h-1.5 rounded-full transition-all", i === index ? "w-6 bg-gold-deep" : "w-1.5 bg-ink/25")}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className="p-1 hover:text-brand-600">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <span className="text-sm text-muted tabular-nums">
            {String(index + 1).padStart(2, "0")}/{String(count).padStart(2, "0")}
          </span>
          <button type="button" onClick={() => go(1)} aria-label="Next slide" className="p-1 hover:text-brand-600">
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}
