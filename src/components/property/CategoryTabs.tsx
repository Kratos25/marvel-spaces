import { PROPERTY_CATEGORIES, type PropertyCategory } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function tabClass(active: boolean) {
  return cn(
    "shrink-0 rounded border px-4 py-1.5 text-sm transition-colors whitespace-nowrap",
    active ? "border-brand-600 bg-brand-600 text-white" : "border-black/20 bg-transparent text-ink hover:border-brand-600",
  );
}

type Props = {
  active: PropertyCategory | "all";
  includeAll?: boolean;
  renderTab: (value: PropertyCategory | "all", label: string, className: string) => React.ReactNode;
};

/** Renders the category pills; the parent decides whether each tab is a link or a button. */
export function CategoryTabs({ active, includeAll, renderTab }: Props) {
  const tabs = [...(includeAll ? [{ value: "all" as const, label: "All" }] : []), ...PROPERTY_CATEGORIES];
  return (
    <div role="tablist" className="-mx-1 flex gap-3 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
      {tabs.map((t) => renderTab(t.value, t.label, tabClass(active === t.value)))}
    </div>
  );
}
