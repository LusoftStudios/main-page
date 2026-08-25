"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { Link } from "@/i18n/navigation";
import { ParticleBackground } from "@/components/animations/ParticleBackground";

export function HeroSection() {
  const t = useTranslations("hero");
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden pt-28">
      <ParticleBackground />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 md:px-6">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-accent">
            {t("badge")}
          </span>
        </motion.div>

        <motion.h1
          className="font-display mt-6 max-w-4xl text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {t("title")}{" "}
          <span className="text-gradient">{t("titleHighlight")}</span>
        </motion.h1>

        <motion.p
          className="mt-6 max-w-2xl text-lg text-muted md:text-xl"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          className="mt-10 flex flex-wrap gap-4"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <Link
            href="/services"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-shadow hover:shadow-[0_0_32px_var(--accent-glow)]"
          >
            {t("ctaPrimary")}
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-card-border bg-card/50 px-6 py-3 text-sm font-semibold transition-colors hover:border-accent/50 hover:text-accent"
          >
            {t("ctaSecondary")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
