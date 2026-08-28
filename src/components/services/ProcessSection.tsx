"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Link } from "@/i18n/navigation";
import { GlowCard, Reveal } from "@/components/animations/Reveal";
import { PROCESS_SCENES } from "@/components/services/process-scenes";
import { PROCESS_STEPS, type ProcessStepId } from "@/components/services/process-steps";
import { cn } from "@/lib/utils";

const STEP_COUNT = PROCESS_STEPS.length;

function StepLayer({
  index,
  scrollYProgress,
  children,
}: {
  index: number;
  scrollYProgress: MotionValue<number>;
  children: (progress: MotionValue<number>) => React.ReactNode;
}) {
  const start = index / STEP_COUNT;
  const end = (index + 1) / STEP_COUNT;
  const fade = 0.035;
  const opacity = useTransform(
    scrollYProgress,
    [Math.max(0, start - fade), start + fade, end - fade, Math.min(1, end + fade)],
    [0, 1, 1, 0],
  );
  const progress = useTransform(scrollYProgress, [start, end], [0, 1]);

  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ opacity }}
    >
      {children(progress)}
    </motion.div>
  );
}

function ProcessCopy({ step }: { step: ProcessStepId }) {
  const t = useTranslations("services");

  return (
    <div>
      <p className="font-display text-2xl font-bold text-accent/35 md:text-5xl">
        {String(PROCESS_STEPS.indexOf(step) + 1).padStart(2, "0")}
      </p>
      <h3 className="font-display mt-1 text-xl font-semibold leading-snug md:mt-3 md:text-3xl">
        {t(`processSteps.${step}.title`)}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted md:mt-4 md:text-base">
        {t(`processSteps.${step}.description`)}
      </p>
      <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs md:mt-6 md:text-sm">
        <div>
          <dt className="font-medium uppercase tracking-wider text-accent">
            {t("processDurationLabel")}
          </dt>
          <dd className="mt-0.5 text-muted">{t(`processSteps.${step}.duration`)}</dd>
        </div>
        <div>
          <dt className="font-medium uppercase tracking-wider text-accent">
            {t("processInvolvementLabel")}
          </dt>
          <dd className="mt-0.5 text-muted">
            {t(`processSteps.${step}.involvement`)}
          </dd>
        </div>
      </dl>
    </div>
  );
}

function ProcessStory() {
  const t = useTranslations("services");
  const containerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const barScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const next = Math.min(STEP_COUNT - 1, Math.floor(latest * STEP_COUNT));
    setActive((prev) => (prev === next ? prev : next));
  });

  const scrollToStep = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const range = el.offsetHeight - window.innerHeight;
    const progress = (index + 0.08) / STEP_COUNT;
    window.scrollTo({ top: el.offsetTop + range * progress, behavior: "smooth" });
  };

  const activeId = PROCESS_STEPS[active];

  return (
    <div ref={containerRef} className="relative h-[540dvh]">
      <div className="sticky top-0 z-10 flex h-dvh flex-col overflow-hidden bg-surface">
        <motion.div
          className="absolute inset-x-0 top-0 z-20 h-0.5 origin-left bg-accent"
          style={{ scaleX: barScale }}
        />

        <div className="mx-auto flex h-full w-full max-w-6xl flex-col px-4 pt-16 pb-24 md:px-6 md:pb-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12 lg:pb-12 lg:pt-20">
          <header className="order-1 shrink-0 lg:hidden">
            <p className="eyebrow">{t("processTitle")}</p>
            <p className="mt-2 text-xs text-muted">
              {String(active + 1).padStart(2, "0")} / {String(STEP_COUNT).padStart(2, "0")}
            </p>
          </header>

          <div className="relative order-2 min-h-0 flex-1 py-3 lg:order-2 lg:h-[min(58vh,30rem)] lg:flex-none lg:py-0">
            {PROCESS_STEPS.map((id, index) => {
              const Scene = PROCESS_SCENES[id];
              return (
                <StepLayer
                  key={id}
                  index={index}
                  scrollYProgress={scrollYProgress}
                >
                  {(progress) => <Scene progress={progress} />}
                </StepLayer>
              );
            })}
          </div>

          <div className="order-3 shrink-0 lg:order-1">
            <div className="hidden lg:block">
              <p className="eyebrow">{t("processTitle")}</p>
              <p className="mt-3 text-sm text-muted">
                {String(active + 1).padStart(2, "0")} / {String(STEP_COUNT).padStart(2, "0")}
              </p>
            </div>
            <div className="relative mt-2 min-h-[10.5rem] sm:min-h-[12rem] lg:mt-4 lg:min-h-[16rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeId}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ProcessCopy step={activeId} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-20 z-20 flex justify-center md:bottom-8">
          <div
            className="flex items-center gap-2 rounded-full border border-card-border bg-card/90 px-3 py-2 backdrop-blur-sm"
            role="tablist"
            aria-label={t("processTitle")}
          >
            {PROCESS_STEPS.map((id, index) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-label={`${String(index + 1).padStart(2, "0")} ${t(`processSteps.${id}.title`)}`}
                onClick={() => scrollToStep(index)}
                className="flex h-8 w-8 items-center justify-center"
              >
                <span
                  className={cn(
                    "h-2 rounded-full transition-all duration-300",
                    active === index ? "w-6 bg-accent" : "w-2 bg-border-strong",
                  )}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function StaticProcessGrid() {
  const t = useTranslations("services");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
      <Reveal>
        <h2 className="font-display text-2xl font-bold md:text-3xl">
          {t("processTitle")}
        </h2>
        <p className="mt-3 max-w-3xl text-muted">{t("processSubtitle")}</p>
      </Reveal>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
        {PROCESS_STEPS.map((step, index) => (
          <Reveal key={step} delay={index * 0.08}>
            <GlowCard className="flex h-full flex-col">
              <span className="font-display text-3xl font-bold text-accent/40">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display mt-2 text-lg font-semibold leading-snug">
                {t(`processSteps.${step}.title`)}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {t(`processSteps.${step}.description`)}
              </p>
              <dl className="mt-4 space-y-2 border-t border-card-border pt-4 text-xs">
                <div>
                  <dt className="font-medium uppercase tracking-wider text-accent">
                    {t("processDurationLabel")}
                  </dt>
                  <dd className="mt-0.5 text-muted">
                    {t(`processSteps.${step}.duration`)}
                  </dd>
                </div>
                <div>
                  <dt className="font-medium uppercase tracking-wider text-accent">
                    {t("processInvolvementLabel")}
                  </dt>
                  <dd className="mt-0.5 text-muted">
                    {t(`processSteps.${step}.involvement`)}
                  </dd>
                </div>
              </dl>
            </GlowCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function ProcessLinks() {
  const t = useTranslations("services");

  const links = [
    { href: "/contact" as const, label: t("contactLink") },
    {
      href: {
        pathname: "/blog/[slug]" as const,
        params: { slug: "client-project-process" },
      },
      label: t("processBlogLink"),
    },
    { href: "/portfolio" as const, label: t("portfolioLink") },
  ];

  return (
    <nav
      aria-label={t("processTitle")}
      className="mx-auto max-w-6xl px-4 py-10 md:px-6"
    >
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {links.map((link, index) => (
          <li key={link.label} className="flex items-center gap-2">
            {index > 0 && (
              <span aria-hidden="true" className="text-card-border">
                /
              </span>
            )}
            <Link
              href={link.href}
              className={cn(
                "transition-colors",
                index === 0
                  ? "font-medium text-accent hover:text-foreground"
                  : "text-muted hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ProcessSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section id="process" className="border-t border-card-border bg-surface">
      {reducedMotion === true ? <StaticProcessGrid /> : <ProcessStory />}
      <ProcessLinks />
    </section>
  );
}
