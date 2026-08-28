"use client";

import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollMotion";
import { STUDIO_CHIPS } from "@/components/about/about-content";
import { cn } from "@/lib/utils";

const chipOffsets = [
  { className: "left-[8%] top-[12%]", delay: 0, float: "hero-float-a" },
  { className: "right-[6%] top-[18%]", delay: 0.4, float: "hero-float-b" },
  { className: "left-[18%] bottom-[22%]", delay: 0.8, float: "hero-float-c" },
  { className: "right-[14%] bottom-[28%]", delay: 1.2, float: "hero-float-d" },
  { className: "left-[42%] top-[8%]", delay: 0.6, float: "hero-float-b" },
  { className: "right-[38%] bottom-[12%]", delay: 1, float: "hero-float-a" },
];

export function AboutStudioTeaser() {
  const t = useTranslations("about");
  const reducedMotion = useReducedMotion();

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <div className="enterprise-card relative min-h-[280px] overflow-hidden p-8 md:min-h-[320px] md:p-12">
            <div className="relative z-10 mx-auto max-w-lg text-center">
              <h2 className="font-display text-xl font-semibold md:text-2xl">
                {t("teamTitle")}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {t("teamPlaceholder")}
              </p>
            </div>

            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {STUDIO_CHIPS.map((chip, index) => {
                const offset = chipOffsets[index % chipOffsets.length];
                return (
                  <motion.span
                    key={chip}
                    initial={reducedMotion ? false : { opacity: 0, scale: 0.9 }}
                    whileInView={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: offset.delay }}
                    className={cn(
                      "absolute rounded-full border border-card-border bg-card/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-accent-dark shadow-sm backdrop-blur-sm md:text-xs",
                      offset.className,
                      !reducedMotion && offset.float,
                    )}
                  >
                    {chip}
                  </motion.span>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
