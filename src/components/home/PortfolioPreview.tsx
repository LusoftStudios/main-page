import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/animations/Section";
import { ScrollReveal } from "@/components/animations/ScrollMotion";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { getFeaturedProject } from "@/lib/portfolio";

export async function PortfolioPreview() {
  const featured = getFeaturedProject();
  const t = await getTranslations("homePreview");
  const tp = await getTranslations("portfolio");

  return (
    <Section variant="elevated">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <p className="eyebrow">{tp("label")}</p>
          <h2 className="font-display mt-4 text-3xl font-bold md:text-4xl">
            {t("portfolioTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("portfolioSubtitle")}</p>
        </ScrollReveal>

        <ScrollReveal className="mt-12" delay={0.1}>
          <PortfolioCard project={featured} featured />
        </ScrollReveal>

        <ScrollReveal className="mt-10 text-center" delay={0.15}>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-dark"
          >
            {t("viewWork")}
            <span aria-hidden="true">→</span>
          </Link>
        </ScrollReveal>
      </div>
    </Section>
  );
}
