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
  whatsappHref:
    process.env.NEXT_PUBLIC_WHATSAPP_HREF ??
    "https://wa.me/50661847143?text=Hola%2C%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20servicios.",
  location: "Costa Rica",
  locationDetail: "Remote · Latin America",
  areaServed: ["Costa Rica", "Latin America", "Worldwide"],
  description:
    "LuSoft Studios is a custom software development company based in Costa Rica, specializing in web applications, mobile apps, cloud infrastructure, AI automation, and social media management for startups and enterprises.",
  keywords: [
    "custom software development",
    "web development company",
    "mobile app development",
    "cloud DevOps",
    "AI automation",
    "social media management",
    "Next.js development",
    "software studio",
    "Costa Rica",
    "crear pagina web",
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
  icon: "code" | "mobile" | "cloud" | "ai" | "social";
};

export const services: Service[] = [
  { id: "web", icon: "code" },
  { id: "mobile", icon: "mobile" },
  { id: "cloud", icon: "cloud" },
  { id: "ai", icon: "ai" },
  { id: "social", icon: "social" },
];

export type ServiceId = (typeof services)[number]["id"];

export function isServiceId(id: string): id is ServiceId {
  return services.some((service) => service.id === id);
}

export function getServiceById(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}

export const values = ["craft", "partnership", "innovation"] as const;
