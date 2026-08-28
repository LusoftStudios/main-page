import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { buildLandingMarkdown } from "@/lib/llms/page-markdown";
import { markdownResponse } from "@/lib/llms/markdown-response";
import { getLandingIdFromRoute, LANDING_ROUTE_KEYS } from "@/lib/landings";
import { getLandingPath } from "@/lib/landings";
import type { LandingId } from "@/lib/landings";
import { siteConfig } from "@/lib/site-config";

type Props = {
  params: Promise<{ locale: string; landingId: string }>;
};

const LANDING_ID_SET = new Set<string>([
  "createWebsiteCr",
  "mobileAppCr",
  "socialMediaCr",
  "websiteCostCr",
]);

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    LANDING_ROUTE_KEYS.map((route) => {
      const landingId = getLandingIdFromRoute(route)!;
      return { locale, landingId };
    }),
  );
}

export async function GET(_request: Request, { params }: Props) {
  const { locale, landingId } = await params;

  if (!routing.locales.includes(locale as "en" | "es")) {
    notFound();
  }

  if (!LANDING_ID_SET.has(landingId)) {
    notFound();
  }

  const body = await buildLandingMarkdown(locale, landingId as LandingId);
  const htmlPath = getLandingPath(landingId as LandingId, locale);
  const htmlUrl = `${siteConfig.url}/${locale}${htmlPath}`;

  return markdownResponse(body, htmlUrl);
}
