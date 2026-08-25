import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { routing } from "@/i18n/routing";
import { blogMarkdownUrl } from "@/lib/llms/paths";

type PostMetadataInput = {
  locale: string;
  slug: string;
  title: string;
  description: string;
  date: string;
};

export function generatePostMetadata({
  locale,
  slug,
  title,
  description,
  date,
}: PostMetadataInput): Metadata {
  const url = `${siteConfig.url}/${locale}/blog/${slug}`;
  const alternates: Metadata["alternates"] = {
    canonical: url,
    languages: Object.fromEntries(
      routing.locales.map((loc) => [
        loc,
        `${siteConfig.url}/${loc}/blog/${slug}`,
      ]),
    ),
    types: {
      "text/markdown": blogMarkdownUrl(locale, slug),
    },
  };
  alternates.languages!["x-default"] = `${siteConfig.url}/en/blog/${slug}`;

  return {
    title,
    description,
    authors: [{ name: siteConfig.founder.name }],
    alternates,
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: date,
      siteName: siteConfig.name,
      locale: locale === "es" ? "es_ES" : "en_US",
      images: [{ url: `${siteConfig.url}/og-image`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
