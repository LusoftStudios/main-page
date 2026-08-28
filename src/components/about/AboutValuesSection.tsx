"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { animate, motion, useInView, useMotionValue, useReducedMotion } from "framer-motion";
import { GlowCard } from "@/components/animations/Reveal";
import { ScrollReveal } from "@/components/animations/ScrollMotion";
import { ValueIcon } from "@/components/about/value-icons";
import { values } from "@/lib/site-config";

function ValueCard({ valueKey, index }: { valueKey: (typeof values)[number]; index: number }) {
  const t = useTranslations("about");
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const progress = useMotionValue(reducedMotion ? 1 : 0);

  useEffect(() => {
    if (!inView || reducedMotion) return;
    const controls = animate(progress, 1, {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, reducedMotion, progress]);

  return (
    <motion.div
      ref={ref}
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <GlowCard className="h-full transition-shadow hover:shadow-md">
        <div className="mb-5 flex h-12 items-center">
          <ValueIcon valueKey={valueKey} progress={progress} />
        </div>
        <h3 className="font-display text-lg font-semibold">
          {t(`values.${valueKey}.title`)}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          {t(`values.${valueKey}.description`)}
        </p>
      </GlowCard>
    </motion.div>
  );
}

export function AboutValuesSection() {
  const t = useTranslations("about");

  return (
    <section className="border-t border-card-border bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            {t("valuesTitle")}
          </h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map((key, index) => (
            <ValueCard key={key} valueKey={key} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
