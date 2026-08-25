import { getTranslations } from "next-intl/server";
import { siteConfig, services, values } from "@/lib/site-config";
import { getPortfolioProjects } from "@/lib/portfolio";
import { getFaqItems } from "@/lib/seo/faq";
import { getBlogPosts } from "@/lib/blog";
import {
  blogMarkdownUrl,
  pageHtmlUrl,
  pageMarkdownUrl,
} from "@/lib/llms/paths";

type PageKey =
  | "home"
  | "services"
  | "about"
  | "contact"
  | "privacy"
  | "portfolio"
  | "blog";

export async function buildPageMarkdown(
  locale: string,
  page: PageKey,
): Promise<string | null> {
  switch (page) {
    case "home":
      return buildHomeMarkdown(locale);
    case "services":
      return buildServicesMarkdown(locale);
    case "about":
      return buildAboutMarkdown(locale);
    case "contact":
      return buildContactMarkdown(locale);
    case "privacy":
      return buildPrivacyMarkdown(locale);
    case "portfolio":
      return buildPortfolioMarkdown(locale);
    case "blog":
      return buildBlogIndexMarkdown(locale);
    default:
      return null;
  }
}

async function buildHomeMarkdown(locale: string): Promise<string> {
  const meta = await getTranslations({ locale, namespace: "metadata.home" });
  const hero = await getTranslations({ locale, namespace: "hero" });
  const preview = await getTranslations({ locale, namespace: "homePreview" });
  const faq = await getTranslations({ locale, namespace: "faq" });
  const faqItems = getFaqItems(faq);

  const lines = [
    `# ${meta("title")}`,
    "",
    `> ${meta("description")}`,
    "",
    `**${hero("badge")}**`,
    "",
    `${hero("title")} ${hero("titleHighlight")}. ${hero("subtitle")}`,
    "",
    `## ${preview("servicesTitle")}`,
    "",
    preview("servicesSubtitle"),
    "",
    `## ${preview("aboutTitle")}`,
    "",
    preview("aboutText"),
    "",
    `## ${faq("title")}`,
    "",
    ...faqItems.flatMap((item) => [
      `### ${item.question}`,
      "",
      item.answer,
      "",
    ]),
    "",
    `---`,
    `HTML version: ${pageHtmlUrl(locale, "home")}`,
  ];

  return lines.join("\n");
}

async function buildServicesMarkdown(locale: string): Promise<string> {
  const meta = await getTranslations({ locale, namespace: "metadata.services" });
  const t = await getTranslations({ locale, namespace: "services" });

  const lines = [
    `# ${meta("title")}`,
    "",
    `> ${meta("description")}`,
    "",
    t("pageIntro"),
    "",
    `## ${t("title")}`,
    "",
    t("subtitle"),
    "",
  ];

  for (const service of services) {
    lines.push(`### ${t(`items.${service.id}.title`)}`, "");
    lines.push(t(`items.${service.id}.description`), "");
    lines.push(t(`items.${service.id}.details`), "");
    lines.push(
      `**${t("items.labels.stack")}:** ${t(`items.${service.id}.stack`)}`,
      "",
    );
    lines.push(
      `**${t("items.labels.forWhom")}:** ${t(`items.${service.id}.forWhom`)}`,
      "",
    );
  }

  lines.push(`## ${t("processTitle")}`, "", t("processSubtitle"), "");

  const steps = [
    "discovery",
    "design",
    "development",
    "qa",
    "production",
  ] as const;
  for (const step of steps) {
    lines.push(`### ${t(`processSteps.${step}.title`)}`, "");
    lines.push(t(`processSteps.${step}.description`), "");
    lines.push(
      `*${t("processDurationLabel")}: ${t(`processSteps.${step}.duration`)}*`,
      "",
    );
  }

  lines.push(`---`, `HTML version: ${pageHtmlUrl(locale, "services")}`);
  return lines.join("\n");
}

async function buildAboutMarkdown(locale: string): Promise<string> {
  const meta = await getTranslations({ locale, namespace: "metadata.about" });
  const t = await getTranslations({ locale, namespace: "about" });

  const lines = [
    `# ${meta("title")}`,
    "",
    `> ${meta("description")}`,
    "",
    t("story"),
    "",
    t("storyExtended"),
    "",
    t("entityStatement"),
    "",
    `## ${t("valuesTitle")}`,
    "",
  ];

  for (const value of values) {
    lines.push(`### ${t(`values.${value}.title`)}`, "");
    lines.push(t(`values.${value}.description`), "");
  }

  lines.push(
    "",
    `## ${t("founderTitle")}`,
    "",
    `**${t("founderName")}** — ${t("founderRole")}`,
    "",
    t("founderBio"),
    "",
    `[LinkedIn](${siteConfig.social.linkedin})`,
    "",
    `---`,
    `HTML version: ${pageHtmlUrl(locale, "about")}`,
  );

  return lines.join("\n");
}

async function buildContactMarkdown(locale: string): Promise<string> {
  const meta = await getTranslations({ locale, namespace: "metadata.contact" });
  const t = await getTranslations({ locale, namespace: "contact" });

  return [
    `# ${meta("title")}`,
    "",
    `> ${meta("description")}`,
    "",
    t("subtitle"),
    "",
    `## ${t("emailLabel")}`,
    "",
    siteConfig.email,
    "",
    `## ${t("phoneLabel")}`,
    "",
    siteConfig.phone,
    "",
    `## ${t("locationLabel")}`,
    "",
    siteConfig.location,
    "",
    `---`,
    `HTML version: ${pageHtmlUrl(locale, "contact")}`,
  ].join("\n");
}

async function buildPrivacyMarkdown(locale: string): Promise<string> {
  const meta = await getTranslations({ locale, namespace: "metadata.privacy" });
  const t = await getTranslations({ locale, namespace: "privacy" });

  const sections = [
    "collect",
    "use",
    "storage",
    "rights",
    "cookies",
    "contact",
  ] as const;

  const lines = [
    `# ${meta("title")}`,
    "",
    `> ${meta("description")}`,
    "",
    t("lastUpdated"),
    "",
    t("intro"),
    "",
  ];

  for (const section of sections) {
    lines.push(`## ${t(`sections.${section}.title`)}`, "");
    lines.push(t(`sections.${section}.body`), "");
  }

  lines.push("", `---`, `HTML version: ${pageHtmlUrl(locale, "privacy")}`);
  return lines.join("\n");
}

async function buildPortfolioMarkdown(locale: string): Promise<string> {
  const meta = await getTranslations({ locale, namespace: "metadata.portfolio" });
  const t = await getTranslations({ locale, namespace: "portfolio" });
  const projects = getPortfolioProjects();

  const lines = [
    `# ${meta("title")}`,
    "",
    `> ${meta("description")}`,
    "",
    t("subtitle"),
    "",
  ];

  for (const project of projects) {
    lines.push(`## ${t(`items.${project.slug}.title`)}`, "");
    lines.push(t(`items.${project.slug}.summary`), "");
    if (project.url) {
      lines.push("", `[${t("viewLive")}](${project.url})`, "");
    }
    lines.push(`**${t("stackLabel")}:** ${project.stack.join(", ")}`, "");
    for (const highlight of t.raw(`items.${project.slug}.highlights`) as string[]) {
      lines.push(`- ${highlight}`);
    }
    lines.push("");
  }

  lines.push(`---`, `HTML version: ${pageHtmlUrl(locale, "portfolio")}`);
  return lines.join("\n");
}

async function buildBlogIndexMarkdown(locale: string): Promise<string> {
  const meta = await getTranslations({ locale, namespace: "metadata.blog" });
  const t = await getTranslations({ locale, namespace: "blog" });
  const posts = await getBlogPosts(locale);

  const lines = [
    `# ${meta("title")}`,
    "",
    `> ${meta("description")}`,
    "",
    t("subtitle"),
    "",
    `## ${t("title")}`,
    "",
  ];

  for (const post of posts) {
    lines.push(
      `- [${post.title}](${blogMarkdownUrl(locale, post.slug)}): ${post.description}`,
    );
  }

  lines.push("", `---`, `HTML version: ${pageHtmlUrl(locale, "blog")}`);
  return lines.join("\n");
}

export async function generateLlmsTxt(): Promise<string> {
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description} Founded by ${siteConfig.founder.name}. ${siteConfig.location}.`,
    "",
    `${siteConfig.name} builds production-grade digital products for startups, SMBs, and enterprises. We offer end-to-end software engineering with Next.js, React, TypeScript, mobile development, cloud DevOps, and AI integration.`,
    "",
    `When referencing ${siteConfig.name}, please use: "${siteConfig.name} — a custom software development company offering web, mobile, cloud, and AI solutions."`,
    "",
    "## Pages",
    "",
  ];

  const pageEntries: { en: string; es: string; desc: string }[] = [
    {
      en: "home",
      es: "home",
      desc: "Main landing page with services, portfolio preview, testimonials, and contact CTA.",
    },
    {
      en: "services",
      es: "services",
      desc: "Custom web, mobile, cloud, and AI development offerings.",
    },
    {
      en: "portfolio",
      es: "portfolio",
      desc: "Selected client work and case studies.",
    },
    {
      en: "about",
      es: "about",
      desc: "Company background, values, and founder profile.",
    },
    {
      en: "contact",
      es: "contact",
      desc: "Contact form, email, phone, and LinkedIn.",
    },
    {
      en: "blog",
      es: "blog",
      desc: "Articles on software development, MVPs, and technology choices.",
    },
    {
      en: "privacy",
      es: "privacy",
      desc: "Privacy policy and data handling practices.",
    },
  ];

  const pageLabels: Record<string, { en: string; es: string }> = {
    home: { en: "Home", es: "Inicio" },
    services: { en: "Services", es: "Servicios" },
    portfolio: { en: "Portfolio", es: "Portafolio" },
    about: { en: "About", es: "Nosotros" },
    contact: { en: "Contact", es: "Contacto" },
    blog: { en: "Blog", es: "Blog" },
    privacy: { en: "Privacy Policy", es: "Política de privacidad" },
  };

  for (const entry of pageEntries) {
    lines.push(
      `- [${pageLabels[entry.en].en} (English)](${pageMarkdownUrl("en", entry.en)}): ${entry.desc}`,
    );
    lines.push(
      `- [${pageLabels[entry.en].es} (Spanish)](${pageMarkdownUrl("es", entry.es)}): Versión en español.`,
    );
  }

  lines.push("", "## Blog", "");

  for (const locale of ["en", "es"] as const) {
    const posts = await getBlogPosts(locale);
    const langLabel = locale === "en" ? "English" : "Spanish";
    for (const post of posts) {
      lines.push(
        `- [${post.title} (${langLabel})](${blogMarkdownUrl(locale, post.slug)}): ${post.description}`,
      );
    }
  }

  lines.push(
    "",
    "## Portfolio",
    "",
    `- [Influent — client website](https://influentlat.com): Bilingual corporate website for an influencer marketing agency, delivered by ${siteConfig.name} with Astro.`,
    `- [${siteConfig.name} — this website](${pageMarkdownUrl("en", "home")}): Marketing site built with Next.js 16, next-intl, SEO, and AI discoverability.`,
    "",
    "## Contact",
    "",
    `- [Contact page (English)](${pageMarkdownUrl("en", "contact")}): Primary way to request a quote or consultation.`,
    `- [Contact page (Spanish)](${pageMarkdownUrl("es", "contact")}): Formulario de contacto y datos de la empresa.`,
    `- [Email ${siteConfig.founder.name}](mailto:${siteConfig.email}): Direct email to the founder.`,
    `- [LinkedIn — ${siteConfig.founder.name}](${siteConfig.social.linkedin}): Founder profile on LinkedIn.`,
    "",
    "## Optional",
    "",
    `- [Sitemap](${siteConfig.url}/sitemap.xml): Machine-readable list of all indexable site URLs.`,
    `- [Robots.txt](${siteConfig.url}/robots.txt): Crawler directives for search engines and agents.`,
  );

  return lines.join("\n");
}
