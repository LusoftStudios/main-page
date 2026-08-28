"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "@/components/animations/ScrollMotion";

export function AboutCtaSection() {
  const t = useTranslations("about");

  return (
    <section className="section-slice section-dark py-20 md:py-24">
      <div className="section-content mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-white md:text-4xl">
              {t("ctaTitle")}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[#a8a29e]">{t("ctaText")}</p>
            <Link href="/contact" className="btn-primary mt-8 px-8 py-3 text-sm">
              {t("ctaButton")}
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
