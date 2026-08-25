"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { Parallax, ScrollReveal } from "@/components/animations/ScrollMotion";

export function HeroSection() {
  const t = useTranslations("hero");
  const reducedMotion = useReducedMotion();

  return (
    <section className="section-slice section-default overflow-hidden pt-28 before:hidden">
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
                <Link href="/services" className="btn-primary px-6 py-3 text-sm">
                  {t("ctaPrimary")}
                </Link>
                <Link href="/contact" className="btn-secondary px-6 py-3 text-sm">
                  {t("ctaSecondary")}
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <Parallax speed={0.12} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <ScrollReveal direction="right" delay={0.12}>
              <div className="relative aspect-[4/5] max-h-[480px] w-full">
                <div
                  className="absolute inset-0 rounded-2xl border border-card-border bg-card shadow-lg"
                  aria-hidden="true"
                />
                <motion.div
                  className="absolute -right-4 top-8 h-32 w-32 rounded-full bg-accent-subtle md:-right-6 md:h-40 md:w-40"
                  animate={reducedMotion ? undefined : { y: [0, -10, 0] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  aria-hidden="true"
                />
                <motion.div
                  className="absolute bottom-12 left-0 h-24 w-24 rounded-full bg-wood-subtle md:-left-4 md:h-28 md:w-28"
                  animate={reducedMotion ? undefined : { y: [0, 12, 0] }}
                  transition={{
                    duration: 7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  }}
                  aria-hidden="true"
                />
                <div className="absolute inset-6 flex flex-col justify-end rounded-xl border border-card-border bg-surface/80 p-6 backdrop-blur-sm md:inset-8 md:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    LuSoft Studios
                  </p>
                  <p className="font-display mt-2 text-xl font-semibold leading-snug md:text-2xl">
                    {t("panelTitle")}
                  </p>
                  <div className="mt-6 space-y-3 border-t border-card-border pt-5">
                    {(["web", "cloud", "ai"] as const).map((key) => (
                      <p
                        key={key}
                        className="flex items-center gap-2 text-sm text-muted"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {t(`panelItems.${key}`)}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </Parallax>
        </div>
      </div>
    </section>
  );
}
