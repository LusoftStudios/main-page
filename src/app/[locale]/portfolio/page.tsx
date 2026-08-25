import { getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { getPortfolioProjects } from "@/lib/portfolio";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generatePageMetadata(locale, "metadata.portfolio", "/portfolio");
}

export default async function PortfolioPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("portfolio");
  const tn = await getTranslations("nav");
  const projects = getPortfolioProjects();

  const breadcrumbItems = [
    { label: tn("home"), href: "/", path: "" },
    { label: tn("portfolio"), path: "/portfolio" },
  ];

  return (
    <>
      <PageHeader label={t("label")} title={t("title")} subtitle={t("subtitle")} />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Breadcrumbs locale={locale} items={breadcrumbItems} />

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <PortfolioCard
                key={project.slug}
                project={project}
                featured={project.featured}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
