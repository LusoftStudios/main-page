import { getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { AboutHeroSection } from "@/components/about/AboutHeroSection";
import { AboutTimeline } from "@/components/about/AboutTimeline";
import { AboutFounderSection } from "@/components/about/AboutFounderSection";
import { AboutValuesSection } from "@/components/about/AboutValuesSection";
import { AboutStudioTeaser } from "@/components/about/AboutStudioTeaser";
import { AboutCtaSection } from "@/components/about/AboutCtaSection";
import { organizationSchema, personSchema } from "@/lib/seo/schema";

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
  const tn = await getTranslations("nav");

  return (
    <>
      <JsonLd data={[organizationSchema(locale), personSchema()]} />
      <div className="border-b border-card-border bg-card">
        <div className="mx-auto max-w-6xl px-4 pt-8 md:px-6 md:pt-10">
          <Breadcrumbs
            locale={locale}
            items={[
              { label: tn("home"), href: "/", path: "" },
              { label: tn("about"), path: "/about" },
            ]}
          />
        </div>
      </div>
      <AboutHeroSection />
      <AboutTimeline />
      <AboutFounderSection />
      <AboutValuesSection />
      <AboutStudioTeaser />
      <AboutCtaSection />
    </>
  );
}
