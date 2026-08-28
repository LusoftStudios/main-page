import { siteConfig, services } from "@/lib/site-config";
import { getFounderImageUrl } from "@/lib/founder";

type FaqItem = { question: string; answer: string };

type BreadcrumbItem = { name: string; path: string };

export function organizationSchema(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: `${siteConfig.url}/${locale}`,
    logo: `${siteConfig.url}/favicon.svg`,
    image: `${siteConfig.url}/og-image`,
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "CR",
    },
    areaServed: siteConfig.areaServed.map((name) => ({
      "@type": "Country",
      name,
    })),
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
    },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      availableLanguage: ["English", "Spanish"],
    },
    knowsAbout: siteConfig.keywords,
  };
}

export function websiteSchema(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    url: `${siteConfig.url}/${locale}`,
    description: siteConfig.description,
    inLanguage: locale === "es" ? "es-ES" : "en-US",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function serviceSchemas(
  locale: string,
  items: { id: string; name: string; description: string }[],
) {
  return items.map((item) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: item.name,
    description: item.description,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: siteConfig.areaServed,
    url: `${siteConfig.url}/${locale}/services/${item.id}`,
  }));
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(locale: string, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}/${locale}${item.path}`,
    })),
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.founder.name,
    jobTitle: siteConfig.founder.role,
    worksFor: { "@id": `${siteConfig.url}/#organization` },
    sameAs: Object.values(siteConfig.social).filter(Boolean),
    image: getFounderImageUrl(),
    url: siteConfig.social.linkedin || siteConfig.url,
  };
}

export function getServiceSchemaItems(
  t: (key: string) => string,
): { id: string; name: string; description: string }[] {
  return services.map((s) => ({
    id: s.id,
    name: t(`items.${s.id}.title`),
    description: t(`items.${s.id}.description`),
  }));
}

type ArticleSchemaInput = {
  locale: string;
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
};

export function articleSchema(input: ArticleSchemaInput) {
  const url = `${siteConfig.url}/${input.locale}/blog/${input.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    datePublished: input.date,
    dateModified: input.date,
    author: {
      "@type": "Person",
      name: input.author,
      worksFor: { "@id": `${siteConfig.url}/#organization` },
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    inLanguage: input.locale === "es" ? "es-ES" : "en-US",
  };
}

export function blogSchema(locale: string, posts: { title: string; slug: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${siteConfig.name} Blog`,
    url: `${siteConfig.url}/${locale}/blog`,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${siteConfig.url}/${locale}/blog/${post.slug}`,
    })),
  };
}
