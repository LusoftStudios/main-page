import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/animations/Reveal";
import { PortfolioCard } from "@/components/portfolio/PortfolioCard";
import { getFeaturedProject } from "@/lib/portfolio";

export async function PortfolioPreview() {
  const featured = getFeaturedProject();
  const t = await getTranslations("homePreview");
  const tp = await getTranslations("portfolio");

  return (
    <section className="border-t border-card-border bg-surface py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            {tp("label")}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
            {t("portfolioTitle")}
          </h2>
          <p className="mt-3 max-w-2xl text-muted">{t("portfolioSubtitle")}</p>
        </Reveal>

        <div className="mt-12">
          <PortfolioCard project={featured} featured />
        </div>

        <Reveal className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-foreground"
          >
            {t("viewWork")}
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
