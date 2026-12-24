import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/shared/Logo";

export function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr] md:px-16">
        <div className="space-y-5">
          <Logo variant="full" />
          <p className="text-sm tracking-[0.2em] text-gold uppercase">{siteConfig.tagline}</p>
          <p>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="hover:text-gold">
              {siteConfig.phone}
            </a>
          </p>
          <p>
            <a href={`mailto:${siteConfig.email}`} className="hover:text-gold">
              {siteConfig.email}
            </a>
          </p>
        </div>
        <FooterColumn title="Quick Links" links={siteConfig.footerLinks.quick} />
        <FooterColumn title="About" links={siteConfig.footerLinks.about} />
        <div className="flex gap-3 md:pt-14">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden />
          <address className="text-sm leading-relaxed not-italic">
            {siteConfig.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
        </div>
      </div>
      <div className="container-x">
        <div className="mx-auto max-w-4xl border-t border-gold/25 py-8 text-center text-sm">
          © {new Date().getFullYear()} {siteConfig.name}. All rights reserved
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: readonly { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="text-lg text-gold">{title}</h2>
      <ul className="mt-6 space-y-5 text-sm text-white/60">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="hover:text-gold">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
