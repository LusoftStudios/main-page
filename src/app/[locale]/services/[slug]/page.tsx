import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { generateServiceMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, serviceSchemas } from "@/lib/seo/schema";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { RelatedServices } from "@/components/services/RelatedServices";
import {
  getServiceById,
  isServiceId,
  services,
  type ServiceId,
} from "@/lib/site-config";
import { routing } from "@/i18n/routing";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    services.map((service) => ({ locale, slug: service.id })),
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  if (!isServiceId(slug)) return {};
  return generateServiceMetadata(locale, slug);
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  if (!isServiceId(slug)) notFound();

  const service = getServiceById(slug);
  if (!service) notFound();

  const ti = await getTranslations("services.items");
  const tn = await getTranslations("nav");

  const schemaItem = {
    id: slug,
    name: ti(`${slug}.title`),
    description: ti(`${slug}.description`),
  };

  return (
    <>
      <JsonLd
        data={[organizationSchema(locale), ...serviceSchemas(locale, [schemaItem])]}
      />
      <article className="pt-10 pb-16">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: tn("services"), href: "/services", path: "/services" },
              { label: ti(`${slug}.title`), path: `/services/${slug}` },
            ]}
          />
          <div className="mt-8">
            <ServiceDetail service={service} variant="page" />
          </div>
        </div>
      </article>
      <RelatedServices currentId={slug as ServiceId} />
    </>
  );
}
