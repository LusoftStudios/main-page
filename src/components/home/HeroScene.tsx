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
import { ServiceIcon } from "@/components/services/ServiceIcon";
import { cn } from "@/lib/utils";

const spring = { stiffness: 140, damping: 22, mass: 0.55 };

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

function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="10"
        stroke="#4F46E5"
        strokeWidth="1.5"
        fill="#FFFFFF"
      />
      <path d="M13 11h8v18h14v8H13L21 29Z" fill="#4F46E5" />
    </svg>
  );
}

function BrowserChip({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-lg border border-card-border bg-card/90 p-2.5 shadow-sm backdrop-blur-sm",
        className,
      )}
    >
      <div className="mb-2 flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-wood-subtle" />
        <span className="h-1.5 w-1.5 rounded-full bg-wood-subtle" />
        <span className="h-1.5 w-1.5 rounded-full bg-wood-subtle" />
      </div>
      <div className="h-1 w-16 rounded-full bg-accent/70" />
      <div className="mt-1.5 h-1 w-11 rounded-full bg-wood-subtle" />
    </div>
  );
}

export function HeroScene() {
  const t = useTranslations("hero");
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const interactive = Boolean(finePointer && !reducedMotion);
  const stageRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), spring);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), spring);

  const farX = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), spring);
  const farY = useSpring(useTransform(my, [-0.5, 0.5], [-8, 8]), spring);
  const midX = useSpring(useTransform(mx, [-0.5, 0.5], [-18, 18]), spring);
  const midY = useSpring(useTransform(my, [-0.5, 0.5], [-14, 14]), spring);
  const nearX = useSpring(useTransform(mx, [-0.5, 0.5], [-28, 28]), spring);
  const nearY = useSpring(useTransform(my, [-0.5, 0.5], [-22, 22]), spring);

  const onMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    mx.set((event.clientX - rect.left) / rect.width - 0.5);
    my.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const float = !reducedMotion;

  return (
    <div
      ref={stageRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className="relative mx-auto aspect-[4/5] max-h-[480px] w-full"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="absolute inset-0 rounded-2xl border border-card-border bg-card shadow-lg"
          aria-hidden="true"
        />

        <motion.div
          className="pointer-events-none absolute -right-4 top-6 md:-right-6 md:top-8"
          style={interactive ? { x: farX, y: farY } : undefined}
          aria-hidden="true"
        >
          <div
            className={cn(
              "h-28 w-28 rounded-full bg-accent-subtle md:h-36 md:w-36",
              float && "hero-float-a",
            )}
          />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute -left-3 bottom-16 md:-left-5 md:bottom-20"
          style={interactive ? { x: midX, y: midY } : undefined}
          aria-hidden="true"
        >
          <div
            className={cn(
              "h-20 w-20 rounded-full border-[10px] border-wood-subtle md:h-24 md:w-24",
              float && "hero-float-b",
            )}
          />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute -top-3 left-8 md:left-10"
          style={interactive ? { x: nearX, y: nearY } : undefined}
          aria-hidden="true"
        >
          <div className={cn(float && "hero-float-c")}>
            <LogoMark className="h-12 w-12 drop-shadow-sm md:h-14 md:w-14" />
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute right-2 top-16 md:right-4 md:top-20"
          style={interactive ? { x: nearX, y: midY } : undefined}
          aria-hidden="true"
        >
          <div className={cn(float && "hero-float-d")}>
            <BrowserChip />
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute bottom-8 left-1 md:bottom-10 md:left-0"
          style={interactive ? { x: midX, y: nearY } : undefined}
          aria-hidden="true"
        >
          <div className={cn(float && "hero-float-a")}>
            <ServiceIcon icon="code" className="shadow-sm" />
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute bottom-20 right-0 md:bottom-24 md:-right-2"
          style={interactive ? { x: nearX, y: farY } : undefined}
          aria-hidden="true"
        >
          <div className={cn(float && "hero-float-b")}>
            <ServiceIcon icon="ai" className="shadow-sm" />
          </div>
        </motion.div>

        <motion.div
          className="absolute inset-6 flex flex-col justify-end rounded-xl border border-card-border bg-surface/85 p-6 shadow-sm backdrop-blur-sm md:inset-8 md:p-8"
          style={interactive ? { x: farX, y: farY } : undefined}
        >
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
        </motion.div>
      </motion.div>
    </div>
  );
}
