export const LANDING_IDS = [
  "createWebsiteCr",
  "mobileAppCr",
  "socialMediaCr",
  "websiteCostCr",
] as const;

export type LandingId = (typeof LANDING_IDS)[number];

export const LANDING_PATHS: Record<LandingId, { es: string; en: string }> = {
  createWebsiteCr: {
    es: "/crear-pagina-web-costa-rica",
    en: "/create-website-costa-rica",
  },
  mobileAppCr: {
    es: "/desarrollo-app-movil-costa-rica",
    en: "/mobile-app-development-costa-rica",
  },
  socialMediaCr: {
    es: "/administracion-redes-sociales-costa-rica",
    en: "/social-media-management-costa-rica",
  },
  websiteCostCr: {
    es: "/cuanto-cuesta-pagina-web",
    en: "/website-cost-costa-rica",
  },
};

/** Internal pathname keys used in the App Router and next-intl pathnames. */
export const LANDING_ROUTE_KEYS = [
  "/crear-pagina-web-costa-rica",
  "/desarrollo-app-movil-costa-rica",
  "/administracion-redes-sociales-costa-rica",
  "/cuanto-cuesta-pagina-web",
] as const;

export type LandingRouteKey = (typeof LANDING_ROUTE_KEYS)[number];

export const LANDING_ROUTE_BY_ID: Record<LandingId, LandingRouteKey> = {
  createWebsiteCr: "/crear-pagina-web-costa-rica",
  mobileAppCr: "/desarrollo-app-movil-costa-rica",
  socialMediaCr: "/administracion-redes-sociales-costa-rica",
  websiteCostCr: "/cuanto-cuesta-pagina-web",
};

export const LANDING_ID_BY_ROUTE: Record<LandingRouteKey, LandingId> = {
  "/crear-pagina-web-costa-rica": "createWebsiteCr",
  "/desarrollo-app-movil-costa-rica": "mobileAppCr",
  "/administracion-redes-sociales-costa-rica": "socialMediaCr",
  "/cuanto-cuesta-pagina-web": "websiteCostCr",
};

export function getLandingIdFromRoute(route: string): LandingId | undefined {
  return LANDING_ID_BY_ROUTE[route as LandingRouteKey];
}

export function getLandingPath(
  landingId: LandingId,
  locale: string,
): string {
  const paths = LANDING_PATHS[landingId];
  return locale === "es" ? paths.es : paths.en;
}
