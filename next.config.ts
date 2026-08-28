import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const landingMarkdownRewrites = [
  { slug: "crear-pagina-web-costa-rica", id: "createWebsiteCr" },
  { slug: "create-website-costa-rica", id: "createWebsiteCr" },
  { slug: "desarrollo-app-movil-costa-rica", id: "mobileAppCr" },
  { slug: "mobile-app-development-costa-rica", id: "mobileAppCr" },
  { slug: "administracion-redes-sociales-costa-rica", id: "socialMediaCr" },
  { slug: "social-media-management-costa-rica", id: "socialMediaCr" },
  { slug: "cuanto-cuesta-pagina-web", id: "websiteCostCr" },
  { slug: "website-cost-costa-rica", id: "websiteCostCr" },
] as const;

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/:locale(en|es)/blog/:slug.md",
        destination: "/llms-md/:locale/blog/:slug",
      },
      {
        source: "/:locale(en|es)/index.md",
        destination: "/llms-md/:locale/home",
      },
      {
        source: "/:locale(en|es)/services/:slug.md",
        destination: "/llms-md/:locale/services/:slug",
      },
      ...landingMarkdownRewrites.map(({ slug, id }) => ({
        source: `/:locale(en|es)/${slug}.md`,
        destination: `/llms-md/:locale/landings/${id}`,
      })),
      {
        source:
          "/:locale(en|es)/:page(services|about|contact|privacy|portfolio|blog).md",
        destination: "/llms-md/:locale/:page",
      },
    ];
  },
  async headers() {
    const markdownType = {
      key: "Content-Type",
      value: "text/markdown; charset=utf-8",
    };

    return [
      { source: "/llms.txt", headers: [markdownType] },
      { source: "/:locale(en|es)/index.md", headers: [markdownType] },
      { source: "/:locale(en|es)/services/:slug.md", headers: [markdownType] },
      ...landingMarkdownRewrites.map(({ slug }) => ({
        source: `/:locale(en|es)/${slug}.md`,
        headers: [markdownType],
      })),
      {
        source:
          "/:locale(en|es)/:page(services|about|contact|privacy|portfolio|blog).md",
        headers: [markdownType],
      },
      { source: "/:locale(en|es)/blog/:slug.md", headers: [markdownType] },
    ];
  },
};

export default withNextIntl(nextConfig);
