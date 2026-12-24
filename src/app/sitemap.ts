import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { getAllPropertySlugs } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = siteConfig.url;
  const staticRoutes = ["", "/properties", "/about", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
  const properties = (await getAllPropertySlugs()).map((p) => ({
    url: `${base}/properties/${p.slug}`,
    lastModified: new Date(p.updated_at),
  }));
  return [...staticRoutes, ...properties];
}
