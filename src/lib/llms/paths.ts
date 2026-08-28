import { siteConfig, type ServiceId } from "@/lib/site-config";

export const STATIC_PAGE_SEGMENTS = [
  "services",
  "about",
  "contact",
  "privacy",
  "portfolio",
  "blog",
] as const;

export type StaticPageSegment = (typeof STATIC_PAGE_SEGMENTS)[number];

export function pageHtmlUrl(locale: string, path: string): string {
  if (path === "" || path === "home") {
    return `${siteConfig.url}/${locale}`;
  }
  return `${siteConfig.url}/${locale}/${path}`;
}

export function pageMarkdownUrl(locale: string, path: string): string {
  if (path === "" || path === "home") {
    return `${siteConfig.url}/${locale}/index.md`;
  }
  return `${siteConfig.url}/${locale}/${path}.md`;
}

export function serviceHtmlUrl(locale: string, serviceId: ServiceId): string {
  return `${siteConfig.url}/${locale}/services/${serviceId}`;
}

export function serviceMarkdownUrl(locale: string, serviceId: ServiceId): string {
  return `${siteConfig.url}/${locale}/services/${serviceId}.md`;
}

export function blogHtmlUrl(locale: string, slug: string): string {
  return `${siteConfig.url}/${locale}/blog/${slug}`;
}

export function blogMarkdownUrl(locale: string, slug: string): string {
  return `${siteConfig.url}/${locale}/blog/${slug}.md`;
}

export function llmsTxtUrl(): string {
  return `${siteConfig.url}/llms.txt`;
}
