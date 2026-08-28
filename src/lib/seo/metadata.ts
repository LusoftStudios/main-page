import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/site-config";
import { pageMarkdownUrl } from "@/lib/llms/paths";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo/urls";
import type { ServiceId } from "@/lib/site-config";

export type SeoPagePath =
  | ""
  | "/services"
  | "/about"
  | "/contact"
  | "/privacy"
  | "/blog"
  | "/portfolio";

function baseMetadata(
  locale: string,
  title: string,
  description: string,
  keywords: string,
  url: string,
  languages: Record<string, string>,
  markdownPath?: string,
): Metadata {
  return {
    title,
    description,
    keywords,
    authors: [{ name: siteConfig.founder.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    alternates: {
      canonical: url,
      languages: {
        ...languages,
        "x-default": languages.en ?? url,
      },
      ...(markdownPath
        ? { types: { "text/markdown": pageMarkdownUrl(locale, markdownPath) } }
        : {}),
    },
    openGraph: {
      title,
      description,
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
      title,
      description,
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

export async function generatePageMetadata(
  locale: string,
  namespace: string,
  path: SeoPagePath,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const markdownPath = path === "" ? "home" : path.slice(1);
  const url = `${siteConfig.url}/${locale}${path}`;

  return baseMetadata(
    locale,
    t("title"),
    t("description"),
    t("keywords"),
    url,
    {
      en: `${siteConfig.url}/en${path}`,
      es: `${siteConfig.url}/es${path}`,
    },
    markdownPath,
  );
}

export async function generateServiceMetadata(
  locale: string,
  serviceId: ServiceId,
): Promise<Metadata> {
  const t = await getTranslations({
    locale,
    namespace: `metadata.servicePages.${serviceId}`,
  });
  const href = {
    pathname: "/services/[slug]",
    params: { slug: serviceId },
  } as const;
  const url = localizedPageUrl(locale, href);

  return baseMetadata(
    locale,
    t("title"),
    t("description"),
    t("keywords"),
    url,
    localizedAlternates(href),
    `services/${serviceId}`,
  );
}
