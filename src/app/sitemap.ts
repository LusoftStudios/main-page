import type { MetadataRoute } from "next";
import { siteConfig, services } from "@/lib/site-config";
import { routing } from "@/i18n/routing";
import { getAllBlogSlugs, getBlogAlternates } from "@/lib/blog";
import { getPathname } from "@/i18n/navigation";
import { LANDING_IDS, LANDING_ROUTE_BY_ID } from "@/lib/landings";

const staticPaths = ["", "/services", "/portfolio", "/about", "/contact", "/privacy", "/blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries = routing.locales.flatMap((locale) =>
    staticPaths.map((path) => ({
      url: `${siteConfig.url}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: (path === "/blog" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1 : path === "/blog" ? 0.9 : 0.8,
    })),
  );

  const serviceEntries = routing.locales.flatMap((locale) =>
    services.map((service) => ({
      url: `${siteConfig.url}/${locale}/services/${service.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  );

  const landingEntries = routing.locales.flatMap((locale) =>
    LANDING_IDS.map((landingId) => {
      const href = LANDING_ROUTE_BY_ID[landingId];
      const path = getPathname({ locale, href });
      return {
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.85,
      };
    }),
  );

  const blogEntries = getAllBlogSlugs().flatMap((slug) => {
    const locales = getBlogAlternates(slug);
    return locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  });

  return [...staticEntries, ...serviceEntries, ...landingEntries, ...blogEntries];
}
