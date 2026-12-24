import type { Metadata } from "next";
import { Jost } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

// Jost: a geometric sans close to the lettering in the Marvel Spaces logo
const brandFont = Jost({ subsets: ["latin"], variable: "--font-brand", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={brandFont.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
