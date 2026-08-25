import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/site-config";
import { pageMarkdownUrl } from "@/lib/llms/paths";

export type SeoPagePath =
  | ""
  | "/services"
  | "/about"
  | "/contact"
  | "/privacy"
  | "/blog"
  | "/portfolio";

export async function generatePageMetadata(
  locale: string,
  namespace: string,
  path: SeoPagePath,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const url = `${siteConfig.url}/${locale}${path}`;
  const markdownPath = path === "" ? "home" : path.slice(1);

  return {
    title: t("title"),
    description: t("description"),
    keywords: t("keywords"),
    authors: [{ name: siteConfig.founder.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
      canonical: url,
      languages: {
        en: `${siteConfig.url}/en${path}`,
        es: `${siteConfig.url}/es${path}`,
        "x-default": `${siteConfig.url}/en${path}`,
      },
      types: {
        "text/markdown": pageMarkdownUrl(locale, markdownPath),
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url,
      siteName: siteConfig.name,
      locale: locale === "es" ? "es_ES" : "en_US",
      alternateLocale: locale === "es" ? ["en_US"] : ["es_ES"],
      type: "website",
      images: [
        {
          url: `${siteConfig.url}/og-image`,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
      images: [`${siteConfig.url}/og-image`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
