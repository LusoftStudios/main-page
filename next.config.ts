import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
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
        source:
          "/:locale(en|es)/:page(services|about|contact|privacy|portfolio|blog).md",
        destination: "/llms-md/:locale/:page",
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/llms.txt",
        headers: [
          {
            key: "Content-Type",
            value: "text/markdown; charset=utf-8",
          },
        ],
      },
      {
        source: "/:locale(en|es)/index.md",
        headers: [
          {
            key: "Content-Type",
            value: "text/markdown; charset=utf-8",
          },
        ],
      },
      {
        source:
          "/:locale(en|es)/:page(services|about|contact|privacy|portfolio|blog).md",
        headers: [
          {
            key: "Content-Type",
            value: "text/markdown; charset=utf-8",
          },
        ],
      },
      {
        source: "/:locale(en|es)/blog/:slug.md",
        headers: [
          {
            key: "Content-Type",
            value: "text/markdown; charset=utf-8",
          },
        ],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
