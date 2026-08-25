import { getTranslations, setRequestLocale } from "next-intl/server";
import { generatePageMetadata } from "@/lib/seo/metadata";
import { HeroSection } from "@/components/home/HeroSection";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { PortfolioPreview } from "@/components/home/PortfolioPreview";
import { BlogPreview } from "@/components/home/BlogPreview";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { CtaSection } from "@/components/home/CtaSection";
import { FaqSection } from "@/components/seo/FaqSection";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  organizationSchema,
  websiteSchema,
  faqSchema,
} from "@/lib/seo/schema";
import { getFaqItems } from "@/lib/seo/faq";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return generatePageMetadata(locale, "metadata.home", "");
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faq");
  const faqItems = getFaqItems(t);

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(locale),
          websiteSchema(locale),
          faqSchema(faqItems),
        ]}
      />
      <HeroSection />
      <ServicesPreview />
      <PortfolioPreview />
      <BlogPreview locale={locale} />
      <TestimonialsSection />
      <AboutTeaser />
      <FaqSection label={t("label")} title={t("title")} items={faqItems} />
      <CtaSection />
    </>
  );
}
