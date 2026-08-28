import { getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal, GlowCard } from "@/components/animations/Reveal";
import { organizationSchema } from "@/lib/seo/schema";
import { siteConfig } from "@/lib/site-config";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generatePageMetadata(locale, "metadata.contact", "/contact");
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const tn = await getTranslations("nav");

  return (
    <>
      <JsonLd data={organizationSchema(locale)} />
      <PageHeader
        label={t("label")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: tn("contact"), path: "/contact" },
            ]}
          />
          <div className="grid gap-10 lg:grid-cols-5">
            <Reveal className="lg:col-span-2">
              <div className="space-y-6">
                <GlowCard>
                  <p className="text-xs uppercase tracking-wider text-muted">
                    {t("emailLabel")}
                  </p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-2 block text-lg font-medium transition-colors hover:text-accent"
                  >
                    {siteConfig.email}
                  </a>
                </GlowCard>
                <GlowCard>
                  <p className="text-xs uppercase tracking-wider text-muted">
                    {t("phoneLabel")}
                  </p>
                  <a
                    href={siteConfig.phoneHref}
                    className="mt-2 block text-lg font-medium transition-colors hover:text-accent"
                  >
                    {siteConfig.phone}
                  </a>
                </GlowCard>
                <GlowCard>
                  <p className="text-xs uppercase tracking-wider text-muted">
                    {t("locationLabel")}
                  </p>
                  <p className="mt-2 text-lg font-medium">{t("locationValue")}</p>
                </GlowCard>
                <GlowCard>
                  <p className="text-xs uppercase tracking-wider text-muted">
                    {t("whatsappLabel")}
                  </p>
                  <a
                    href={siteConfig.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 block text-lg font-medium transition-colors hover:text-accent"
                  >
                    WhatsApp
                  </a>
                </GlowCard>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-3" delay={0.1}>
              <GlowCard>
                <ContactForm />
              </GlowCard>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
