import { getTranslations } from "next-intl/server";
import type { LandingId } from "@/lib/landings";
import { LANDING_ROUTE_BY_ID, getLandingPath } from "@/lib/landings";
import { localizedAlternates, localizedPageUrl } from "@/lib/seo/urls";
import type { Metadata } from "next";
import { pageMarkdownUrl } from "@/lib/llms/paths";
import { siteConfig } from "@/lib/site-config";

function buildMetadata(
  locale: string,
  title: string,
  description: string,
  keywords: string,
  landingId: LandingId,
): Metadata {
  const href = LANDING_ROUTE_BY_ID[landingId];
  const url = localizedPageUrl(locale, href);
  const markdownSlug = getLandingPath(landingId, locale).slice(1);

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
        ...localizedAlternates(href),
        "x-default": localizedPageUrl("en", href),
      },
      types: { "text/markdown": pageMarkdownUrl(locale, markdownSlug) },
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
    robots: { index: true, follow: true },
  };
}

export async function generateLandingMetadata(
  locale: string,
  landingId: LandingId,
): Promise<Metadata> {
  const t = await getTranslations({
    locale,
    namespace: `landings.${landingId}.metadata`,
  });

  return buildMetadata(
    locale,
    t("title"),
    t("description"),
    t("keywords"),
    landingId,
  );
}
