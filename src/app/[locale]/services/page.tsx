import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  organizationSchema,
  serviceSchemas,
  getServiceSchemaItems,
} from "@/lib/seo/schema";
import { ServiceCard } from "@/components/services/ServiceCard";
import { ProcessSection } from "@/components/services/ProcessSection";
import { ServiceHashRedirect } from "@/components/services/ServiceHashRedirect";
import { services } from "@/lib/site-config";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generatePageMetadata(locale, "metadata.services", "/services");
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const tn = await getTranslations("nav");
  const serviceItems = getServiceSchemaItems(t);

  return (
    <>
      <ServiceHashRedirect />
      <JsonLd
        data={[
          organizationSchema(locale),
          ...serviceSchemas(locale, serviceItems),
        ]}
      />
      <PageHeader label={t("label")} title={t("title")} subtitle={t("subtitle")} />
      <section className="pb-8">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: tn("services"), path: "/services" },
            ]}
          />
          <p className="mb-12 max-w-3xl text-muted leading-relaxed">
            {t("pageIntro")}
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/contact"
              className="btn-primary px-6 py-3 text-sm"
            >
              {t("contactLink")}
            </Link>
          </div>
        </div>
      </section>
      <ProcessSection />
    </>
  );
}
