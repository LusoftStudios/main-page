import { getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { FounderAvatar } from "@/components/about/FounderAvatar";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
  GlowCard,
} from "@/components/animations/Reveal";
import {
  organizationSchema,
  personSchema,
} from "@/lib/seo/schema";
import { siteConfig, values } from "@/lib/site-config";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generatePageMetadata(locale, "metadata.about", "/about");
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tn = await getTranslations("nav");

  return (
    <>
      <JsonLd data={[organizationSchema(locale), personSchema()]} />
      <PageHeader label={t("label")} title={t("title")} />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: tn("about"), path: "/about" },
            ]}
          />

          <Reveal>
            <p className="max-w-3xl text-lg font-medium leading-relaxed">
              {t("entityStatement")}
            </p>
          </Reveal>

          <Reveal className="mt-8">
            <div className="max-w-3xl space-y-4 text-muted leading-relaxed">
              <p>{t("story")}</p>
              <p>{t("storyExtended")}</p>
            </div>
          </Reveal>

          <Reveal className="mt-12">
            <GlowCard>
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                <FounderAvatar name={t("founderName")} size={96} className="shrink-0" />
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-accent">
                    {t("founderTitle")}
                  </p>
                  <h2 className="font-display mt-2 text-xl font-semibold">
                    {t("founderName")} — {t("founderRole")}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {t("founderBio")}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-4">
                    {siteConfig.social.linkedin && (
                      <a
                        href={siteConfig.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-accent transition-colors hover:text-foreground"
                      >
                        {t("founderLinkedIn")} →
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </GlowCard>
          </Reveal>

          <Reveal className="mt-16">
            <h2 className="font-display text-2xl font-bold">{t("valuesTitle")}</h2>
          </Reveal>

          <StaggerContainer className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((key) => (
              <StaggerItem key={key}>
                <GlowCard>
                  <h3 className="font-display text-lg font-semibold">
                    {t(`values.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {t(`values.${key}.description`)}
                  </p>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal className="mt-16">
            <GlowCard className="text-center">
              <h2 className="font-display text-xl font-semibold">{t("teamTitle")}</h2>
              <p className="mx-auto mt-3 max-w-lg text-sm text-muted">
                {t("teamPlaceholder")}
              </p>
            </GlowCard>
          </Reveal>
        </div>
      </section>
    </>
  );
}
