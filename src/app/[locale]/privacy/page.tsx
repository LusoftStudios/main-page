import { getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { Reveal } from "@/components/animations/Reveal";

type Props = {
  params: Promise<{ locale: string }>;
};

const sectionKeys = [
  "collect",
  "use",
  "storage",
  "rights",
  "cookies",
  "contact",
] as const;

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generatePageMetadata(locale, "metadata.privacy", "/privacy");
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("privacy");
  const tn = await getTranslations("nav");

  return (
    <>
      <PageHeader label={t("label")} title={t("title")} />
      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: tn("privacy"), path: "/privacy" },
            ]}
          />
          <Reveal>
            <p className="text-sm text-muted">{t("lastUpdated")}</p>
            <p className="mt-4 leading-relaxed text-muted">{t("intro")}</p>
          </Reveal>
          <div className="mt-10 space-y-8">
            {sectionKeys.map((key, index) => (
              <Reveal key={key} delay={index * 0.05}>
                <article>
                  <h2 className="font-display text-xl font-semibold">
                    {t(`sections.${key}.title`)}
                  </h2>
                  <p className="mt-2 leading-relaxed text-muted">
                    {t(`sections.${key}.body`)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
