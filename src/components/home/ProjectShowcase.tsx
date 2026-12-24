"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { PropertyCard } from "@/components/property/PropertyCard";
import { CategoryTabs } from "@/components/property/CategoryTabs";
import { PROPERTY_CATEGORIES, type PropertyCategory } from "@/lib/constants";
import type { Property } from "@/types";

export function ProjectShowcase({ properties }: { properties: Property[] }) {
  const firstWithItems =
    PROPERTY_CATEGORIES.find((c) => properties.some((p) => p.category === c.value))?.value ?? PROPERTY_CATEGORIES[0].value;
  const [category, setCategory] = useState<PropertyCategory>(firstWithItems);
  const scroller = useRef<HTMLDivElement>(null);
  const filtered = properties.filter((p) => p.category === category);

  const scroll = (dir: 1 | -1) =>
    scroller.current?.scrollBy({ left: dir * scroller.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <section className="bg-sage py-16 md:py-20">
      <div className="container-x">
        <h2 className="section-title text-center">Our project showcase</h2>
        <div className="mt-8">
          <CategoryTabs
            active={category}
            renderTab={(value, label, className) => (
              <button
                key={value}
                type="button"
                role="tab"
                aria-selected={value === category}
                className={className}
                onClick={() => setCategory(value as PropertyCategory)}
              >
                {label}
              </button>
            )}
          />
        </div>

        <div ref={scroller} className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none]">
          {filtered.length ? (
            filtered.map((p) => (
              <div key={p.id} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]">
                <PropertyCard property={p} />
              </div>
            ))
          ) : (
            <p className="w-full rounded-xl bg-white/60 py-16 text-center text-muted">
              New projects in this category are coming soon. <Link href="/contact" className="text-brand-600 underline">Ask our team</Link> about upcoming launches.
            </p>
          )}
        </div>

        <div className="relative mt-8 flex items-center justify-center">
          <Link href={`/properties?category=${category}`} className="btn-outline py-2 text-sm">
            View all properties <ChevronRight className="h-4 w-4" aria-hidden />
          </Link>
          {filtered.length > 1 && (
            <div className="absolute right-0 hidden gap-4 md:flex">
              <button type="button" onClick={() => scroll(-1)} aria-label="Scroll left" className="p-1 text-muted hover:text-ink">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <button type="button" onClick={() => scroll(1)} aria-label="Scroll right" className="p-1 hover:text-brand-600">
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
