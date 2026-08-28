import { getPathname } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { routing } from "@/i18n/routing";

type LocalizedHref = Parameters<typeof getPathname>[0]["href"];

export function localizedPageUrl(locale: string, href: LocalizedHref): string {
  const path = getPathname({ locale, href });
  return `${siteConfig.url}/${locale}${path}`;
}

export function localizedAlternates(href: LocalizedHref) {
  return Object.fromEntries(
    routing.locales.map((locale) => [
      locale,
      localizedPageUrl(locale, href),
    ]),
  );
}
