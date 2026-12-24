import { features } from "@/config/content";
import type { Highlight } from "@/types";
import { cn } from "@/lib/utils";
import { Mountain } from "lucide-react";

type Props = {
  items?: Highlight[];
  columns?: 2 | 4;
  className?: string;
};

/** Green feature tiles. Uses the default features unless custom highlights are passed. */
export function FeatureCards({ items, columns = 4, className }: Props) {
  const list = items?.length
    ? items.map((h, i) => ({ ...h, icon: features[i % features.length]?.icon ?? Mountain }))
    : features;

  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", columns === 4 && "lg:grid-cols-4", className)}>
      {list.map(({ icon: Icon, title, description }) => (
        <div key={title} className="rounded-lg border border-brand-200 bg-brand-50 p-5">
          <Icon className="h-6 w-6 text-gold-deep" strokeWidth={1.5} aria-hidden />
          <h3 className="mt-4 font-medium text-brand-700">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
        </div>
      ))}
    </div>
  );
}
