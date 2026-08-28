import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Section } from "@/components/animations/Section";
import { ScrollReveal } from "@/components/animations/ScrollMotion";

export function CtaSection() {
  const t = useTranslations("homePreview");

  return (
    <Section variant="dark" className="py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              {t("ctaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-light">{t("ctaText")}</p>
            <Link
              href="/contact"
              className="btn-primary mt-8 px-8 py-3 text-sm"
            >
              {t("ctaButton")}
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
