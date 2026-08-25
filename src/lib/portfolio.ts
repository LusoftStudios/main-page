export type PortfolioProject = {
  slug: string;
  client: string;
  url?: string;
  industry: string;
  stack: string[];
  featured: boolean;
  thumbnail: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "influent",
    client: "Influent",
    url: "https://influentlat.com",
    industry: "Influencer marketing",
    stack: ["Astro", "TypeScript", "Responsive UI", "i18n"],
    featured: true,
    thumbnail: "/portfolio/influent.svg",
  },
  {
    slug: "lusoft",
    client: "LuSoft Studios",
    industry: "Software development",
    stack: ["Next.js", "TypeScript", "next-intl", "Tailwind CSS", "Framer Motion"],
    featured: false,
    thumbnail: "/portfolio/lusoft.svg",
  },
];

export function getFeaturedProject(): PortfolioProject {
  return portfolioProjects.find((p) => p.featured) ?? portfolioProjects[0];
}

export function getPortfolioProjects(): PortfolioProject[] {
  return portfolioProjects;
}
