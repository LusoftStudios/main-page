"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollMotion";
import { TIMELINE_STEPS } from "@/components/about/about-content";

function TimelineIcon({ step, index }: { step: string; index: number }) {
  const icons: Record<string, React.ReactNode> = {
    origin: (
      <path
        d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M13.6 13.6l2.8 2.8M5.6 18.4l2.8-2.8M13.6 10.4l2.8-2.8"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    ),
    approach: (
      <>
        <circle cx="8" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="16" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 12h2" stroke="currentColor" strokeWidth="1.5" />
      </>
    ),
    mission: (
      <path
        d="M4 14l4-8 4 5 4-3 4 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ),
  };

  return (
    <div className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-card text-accent shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        {icons[step] ?? icons.origin}
      </svg>
      <span className="sr-only">{String(index + 1)}</span>
    </div>
  );
}

export function AboutTimeline() {
  const t = useTranslations("about");
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.4"],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="border-b border-card-border bg-surface py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-bold md:text-3xl">
            {t("timelineTitle")}
          </h2>
        </ScrollReveal>

        <div ref={containerRef} className="relative mt-12 md:mt-16">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-0 w-10"
            aria-hidden="true"
          >
            <div className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-card-border" />
            {!reducedMotion && (
              <motion.div
                className="absolute left-1/2 top-0 w-px origin-top -translate-x-1/2 bg-accent"
                style={{ scaleY: lineScale, height: "100%" }}
              />
            )}
          </div>

          <ol className="relative z-[1] space-y-12 md:space-y-16">
            {TIMELINE_STEPS.map((step, index) => (
              <ScrollReveal key={step} delay={index * 0.06}>
                <li className="flex gap-5 md:gap-8">
                  <TimelineIcon step={step} index={index} />
                  <div className="min-w-0 flex-1 pt-0.5">
                    <p className="font-display text-xs font-bold text-accent/50">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-semibold md:text-xl">
                      {t(`timeline.${step}.title`)}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                      {t(`timeline.${step}.description`)}
                    </p>
                  </div>
                </li>
              </ScrollReveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
