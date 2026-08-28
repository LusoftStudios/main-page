"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { GlowCard } from "@/components/animations/Reveal";
import { ScrollReveal } from "@/components/animations/ScrollMotion";
import { FounderAvatar } from "@/components/about/FounderAvatar";
import { siteConfig } from "@/lib/site-config";

const spring = { stiffness: 160, damping: 24, mass: 0.5 };

function useFinePointer() {
  const [fine, setFine] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return fine;
}

export function AboutFounderSection() {
  const t = useTranslations("about");
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const interactive = Boolean(finePointer && !reducedMotion);
  const cardRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), spring);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-4, 4]), spring);

  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <ScrollReveal>
          <motion.div
            ref={cardRef}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={{
              rotateX: interactive ? rotateX : 0,
              rotateY: interactive ? rotateY : 0,
              transformStyle: "preserve-3d",
              perspective: 1000,
            }}
          >
            <GlowCard className="overflow-hidden">
              <div className="grid items-center gap-8 lg:grid-cols-[auto_1fr] lg:gap-12">
                <div className="relative mx-auto w-fit lg:mx-0">
                  <div
                    className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-accent/15 to-wood-subtle/50"
                    aria-hidden="true"
                  />
                  <FounderAvatar
                    name={t("founderName")}
                    size={160}
                    className="relative h-32 w-32 shrink-0 shadow-md lg:h-40 lg:w-40"
                  />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-accent">
                    {t("founderTitle")}
                  </p>
                  <h2 className="font-display mt-2 text-2xl font-semibold md:text-3xl">
                    {t("founderName")} — {t("founderRole")}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                    {t("founderBio")}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted md:hidden">
                    {t("story")}
                  </p>
                  {siteConfig.social.linkedin && (
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex text-sm font-medium text-accent transition-colors hover:text-foreground"
                    >
                      {t("founderLinkedIn")}
                    </a>
                  )}
                </div>
              </div>
            </GlowCard>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  );
}
