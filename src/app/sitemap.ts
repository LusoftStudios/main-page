import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { routing } from "@/i18n/routing";
import { getAllBlogSlugs, getBlogAlternates } from "@/lib/blog";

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

  const blogEntries = getAllBlogSlugs().flatMap((slug) => {
    const locales = getBlogAlternates(slug);
    return locales.map((locale) => ({
      url: `${siteConfig.url}/${locale}/blog/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    }));
  });

  return [...staticEntries, ...blogEntries];
}
