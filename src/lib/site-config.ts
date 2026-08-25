function normalizeSiteUrl(url: string): string {
  const trimmed = url.trim();
  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.hostname === "lusoftstudios.com") {
      parsed.hostname = "www.lusoftstudios.com";
    }
    return parsed.origin;
  } catch {
    return "https://www.lusoftstudios.com";
  }
}

export const siteConfig = {
  name: "LuSoft Studios",
  shortName: "LuSoft",
  url: normalizeSiteUrl(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.lusoftstudios.com",
  ),
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "luis@lusoftstudios.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+506 6184 7143",
  phoneHref: process.env.NEXT_PUBLIC_CONTACT_PHONE_HREF ?? "tel:+50661847143",
  location: "Remote · Worldwide",
  areaServed: "Worldwide",
  description:
    "LuSoft Studios is a custom software development company specializing in web applications, mobile apps, cloud infrastructure, and AI automation for startups and enterprises.",
  keywords: [
    "custom software development",
    "web development company",
    "mobile app development",
    "cloud DevOps",
    "AI automation",
    "Next.js development",
    "software studio",
  ],
  social: {
    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL ??
      "https://www.linkedin.com/in/luialpi",
  },
  founder: {
    name: "Luis",
    role: "Founder & Software Engineer",
  },
};

export type Service = {
  id: string;
  icon: "code" | "mobile" | "cloud" | "ai";
};

export const services: Service[] = [
  { id: "web", icon: "code" },
  { id: "mobile", icon: "mobile" },
  { id: "cloud", icon: "cloud" },
  { id: "ai", icon: "ai" },
];

export const values = ["craft", "partnership", "innovation"] as const;
