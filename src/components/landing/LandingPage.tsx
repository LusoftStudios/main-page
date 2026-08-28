import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FaqSection } from "@/components/seo/FaqSection";
import { GlowCard, Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/animations/Section";
import { organizationSchema, faqSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";
import type { LandingId, LandingRouteKey } from "@/lib/landings";
import { LANDING_ROUTE_BY_ID } from "@/lib/landings";

const BENEFIT_KEYS = ["one", "two", "three", "four"] as const;
const PROCESS_KEYS = ["one", "two", "three", "four", "five"] as const;
const FAQ_KEYS = ["one", "two", "three", "four", "five"] as const;

type LandingPageProps = {
  landingId: LandingId;
  params: Promise<{ locale: string }>;
};

export async function LandingPage({ landingId, params }: LandingPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations(`landings.${landingId}`);
  const tn = await getTranslations("nav");
  const routeKey = LANDING_ROUTE_BY_ID[landingId];

  const faqItems = FAQ_KEYS.map((key) => ({
    question: t(`faq.items.${key}.question`),
    answer: t(`faq.items.${key}.answer`),
  }));

  return (
    <>
      <JsonLd data={[organizationSchema(locale), faqSchema(faqItems)]} />
      <PageHeader label={t("label")} title={t("title")} subtitle={t("subtitle")} />
      <section className="pb-8">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: t("breadcrumb"), path: routeKey },
            ]}
          />
          <Reveal>
            <p className="max-w-3xl text-lg leading-relaxed text-muted">
              {t("intro")}
            </p>
          </Reveal>
        </div>
      </section>

      <Section variant="alt">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              {t("benefitsTitle")}
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {BENEFIT_KEYS.map((key, index) => (
              <Reveal key={key} delay={index * 0.06}>
                <GlowCard className="h-full">
                  <h3 className="font-display text-lg font-semibold">
                    {t(`benefits.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t(`benefits.${key}.description`)}
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section variant="default">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              {t("processTitle")}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{t("processSubtitle")}</p>
          </Reveal>
          <ol className="mt-8 space-y-4">
            {PROCESS_KEYS.map((key, index) => (
              <Reveal key={key} delay={index * 0.05}>
                <li className="glow-border flex gap-4 rounded-2xl bg-card p-5">
                  <span className="font-display shrink-0 text-2xl font-bold text-accent/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display font-semibold">
                      {t(`process.${key}.title`)}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">
                      {t(`process.${key}.description`)}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section variant="alt">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              {t("pricingTitle")}
            </h2>
            <p className="mt-4 leading-relaxed text-muted">{t("pricingBody")}</p>
          </Reveal>
        </div>
      </Section>

      <FaqSection label={t("faq.label")} title={t("faq.title")} items={faqItems} />

      <Section variant="dark">
        <div className="mx-auto max-w-3xl px-4 text-center md:px-6">
          <Reveal>
            <h2 className="font-display text-2xl font-bold md:text-3xl">
              {t("ctaTitle")}
            </h2>
            <p className="mt-4 text-muted-light">{t("ctaText")}</p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary px-6 py-3 text-sm">
                {t("ctaButton")}
              </Link>
              <a
                href={siteConfig.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary px-6 py-3 text-sm"
              >
                {t("ctaWhatsapp")}
              </a>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

export type { LandingRouteKey };
