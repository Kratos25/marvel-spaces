import type { Metadata } from "next";
import Link from "next/link";
import { PropertyCard } from "@/components/property/PropertyCard";
import { CategoryTabs } from "@/components/property/CategoryTabs";
import { FeatureCards } from "@/components/shared/FeatureCards";
import { FaqSection } from "@/components/shared/FaqSection";
import { getProperties } from "@/lib/data";
import { isCategory, PROPERTIES_PAGE_SIZE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Properties",
  description: "Browse farm plots, apartments, villas and commercial properties in Pune and Tamhini Valley.",
};

type Props = { searchParams: Promise<{ category?: string; page?: string }> };

export default async function PropertiesPage({ searchParams }: Props) {
  const sp = await searchParams;
  const category = isCategory(sp.category) ? sp.category : undefined;
  const page = Math.max(1, Math.min(50, Number(sp.page) || 1));
  const { items, total } = await getProperties({ category, limit: PROPERTIES_PAGE_SIZE * page });

  const href = (cat?: string, p?: number) => {
    const params = new URLSearchParams();
    if (cat && cat !== "all") params.set("category", cat);
    if (p && p > 1) params.set("page", String(p));
    const qs = params.toString();
    return qs ? `/properties?${qs}` : "/properties";
  };

  return (
    <>
      <section className="container-x pt-8 pb-12">
        <h1 className="text-4xl font-medium">Find Your Perfect Plot</h1>
        <div className="mt-8">
          <CategoryTabs
            includeAll
            active={category ?? "all"}
            renderTab={(value, label, className) => (
              <Link key={value} href={href(value)} scroll={false} className={className} aria-current={(category ?? "all") === value ? "page" : undefined}>
                {label}
              </Link>
            )}
          />
        </div>

        {items.length ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-xl bg-white px-6 py-16 text-center">
            <p className="text-lg">No properties listed in this category yet.</p>
            <p className="mt-2 text-sm text-muted">Tell us what you’re looking for and we’ll share matching options.</p>
            <Link href="/contact" className="btn-primary mt-6">
              Share your requirement
            </Link>
          </div>
        )}

        {items.length < total && (
          <div className="mt-10 text-center">
            <Link href={href(category, page + 1)} scroll={false} className="btn-outline px-8 py-3">
              Load more
            </Link>
          </div>
        )}
      </section>

      <section className="container-x pb-4">
        <FeatureCards />
      </section>
      <FaqSection />
    </>
  );
}
