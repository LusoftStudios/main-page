"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ScrollReveal } from "@/components/animations/ScrollMotion";
import { HeroScene } from "@/components/home/HeroScene";

export function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section className="section-slice section-default overflow-hidden pt-8 before:hidden md:pt-10">
      <div className="section-content mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <ScrollReveal>
              <span className="eyebrow">{t("badge")}</span>
            </ScrollReveal>

            <ScrollReveal delay={0.08}>
              <h1 className="font-display mt-6 max-w-xl text-4xl font-bold leading-[1.12] tracking-tight text-foreground sm:text-5xl md:text-6xl">
                {t("title")}{" "}
                <span className="text-accent-word">{t("titleHighlight")}</span>
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.16}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted md:text-xl">
                {t("subtitle")}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.24}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary px-6 py-3 text-sm">
                  {t("ctaSecondary")}
                </Link>
                <Link href="/services" className="btn-secondary px-6 py-3 text-sm">
                  {t("ctaPrimary")}
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal
            direction="right"
            delay={0.12}
            className="relative mx-auto w-full max-w-md lg:max-w-none"
          >
            <HeroScene />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
