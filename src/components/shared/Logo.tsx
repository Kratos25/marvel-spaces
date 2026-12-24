import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * Two versions of the Marvel Spaces logo:
 * - "header": the M monogram (public/logo-mark.png) with the name set as text,
 *   so it stays sharp and readable at small sizes.
 * - "full": the complete gold badge (public/logo-full.png), used in the footer.
 * To change the logo, replace those two files and keep the names.
 */
export function Logo({ className, variant = "header" }: { className?: string; variant?: "header" | "full" }) {
  if (variant === "full") {
    return (
      <Link href="/" aria-label={`${siteConfig.name}, home`} className={cn("inline-block", className)}>
        <Image src="/logo-full.png" alt={siteConfig.name} width={160} height={160} className="h-36 w-36 md:h-40 md:w-40" />
      </Link>
    );
  }
  return (
    <Link href="/" aria-label={`${siteConfig.name}, home`} className={cn("inline-flex items-center gap-3", className)}>
      <Image src="/logo-mark.png" alt="" width={48} height={48} priority className="h-10 w-10 md:h-12 md:w-12" />
      <span className="flex flex-col leading-none text-brand-900">
        <span className="text-lg font-medium tracking-[0.22em] md:text-xl">MARVEL</span>
        <span className="mt-1 flex items-center gap-1.5 text-[0.6rem] tracking-[0.38em] text-gold-deep md:text-[0.65rem]">
          <span className="h-px w-3 bg-gold" aria-hidden />
          SPACES
          <span className="h-px w-3 bg-gold" aria-hidden />
        </span>
      </span>
    </Link>
  );
}
