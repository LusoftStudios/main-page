import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["en", "es"],
  defaultLocale: "en",
  pathnames: {
    "/": "/",
    "/services": "/services",
    "/services/[slug]": "/services/[slug]",
    "/portfolio": "/portfolio",
    "/about": "/about",
    "/contact": "/contact",
    "/blog": "/blog",
    "/blog/[slug]": "/blog/[slug]",
    "/privacy": "/privacy",
    "/crear-pagina-web-costa-rica": {
      en: "/create-website-costa-rica",
      es: "/crear-pagina-web-costa-rica",
    },
    "/desarrollo-app-movil-costa-rica": {
      en: "/mobile-app-development-costa-rica",
      es: "/desarrollo-app-movil-costa-rica",
    },
    "/administracion-redes-sociales-costa-rica": {
      en: "/social-media-management-costa-rica",
      es: "/administracion-redes-sociales-costa-rica",
    },
    "/cuanto-cuesta-pagina-web": {
      en: "/website-cost-costa-rica",
      es: "/cuanto-cuesta-pagina-web",
    },
  },
});
