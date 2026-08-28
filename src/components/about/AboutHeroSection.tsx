"use client";

import { useTranslations } from "next-intl";
import { ScrollReveal } from "@/components/animations/ScrollMotion";
import { AboutHeroScene } from "@/components/about/AboutHeroScene";

export function AboutHeroSection() {
  const t = useTranslations("about");

  return (
    <section className="section-slice section-default overflow-hidden border-b border-card-border pt-8 before:hidden md:pt-10">
      <div className="section-content mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <ScrollReveal>
              <span className="eyebrow">{t("label")}</span>
            </ScrollReveal>
            <ScrollReveal delay={0.08}>
              <h1 className="font-display mt-6 text-4xl font-bold leading-[1.12] tracking-tight sm:text-5xl">
                {t("title")}
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={0.16}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
                {t("entityStatement")}
              </p>
            </ScrollReveal>
          </div>

          <ScrollReveal direction="right" delay={0.12} className="order-first lg:order-none">
            <AboutHeroScene name={t("founderName")} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
