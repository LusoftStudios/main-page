"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { FOUNDER_PHOTO_PATH } from "@/lib/founder";
import { siteConfig } from "@/lib/site-config";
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

export function AboutHeroScene({ name }: { name: string }) {
  const reducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const interactive = Boolean(finePointer && !reducedMotion);
  const stageRef = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [6, -6]), spring);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-6, 6]), spring);
  const farX = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), spring);
  const farY = useSpring(useTransform(my, [-0.5, 0.5], [-6, 6]), spring);
  const nearX = useSpring(useTransform(mx, [-0.5, 0.5], [-16, 16]), spring);
  const nearY = useSpring(useTransform(my, [-0.5, 0.5], [-12, 12]), spring);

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
      className="relative mx-auto aspect-[4/5] max-h-[420px] w-full max-w-sm lg:max-h-[480px] lg:max-w-none"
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
          className="pointer-events-none absolute -right-2 top-6 md:-right-4"
          style={interactive ? { x: farX, y: farY } : undefined}
          aria-hidden="true"
        >
          <div
            className={cn(
              "h-24 w-24 rounded-full bg-accent-subtle md:h-32 md:w-32",
              float && "hero-float-a",
            )}
          />
        </motion.div>

        <motion.div
          className="pointer-events-none absolute -left-2 bottom-20 md:-left-4"
          style={interactive ? { x: nearX, y: farY } : undefined}
          aria-hidden="true"
        >
          <div
            className={cn(
              "h-16 w-16 rounded-full border-8 border-wood-subtle md:h-20 md:w-20",
              float && "hero-float-b",
            )}
          />
        </motion.div>

        <motion.div
          className="absolute inset-8 flex items-end justify-center md:inset-10"
          style={interactive ? { x: nearX, y: nearY } : undefined}
        >
          <div className="relative w-full max-w-[220px] md:max-w-[260px]">
            <div
              className="absolute -inset-3 rounded-3xl bg-gradient-to-b from-accent/20 to-wood-subtle/40 blur-sm"
              aria-hidden="true"
            />
            <Image
              src={FOUNDER_PHOTO_PATH}
              alt={name}
              width={260}
              height={320}
              priority
              className="relative w-full rounded-2xl object-cover object-top shadow-md"
            />
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute right-4 top-4 md:right-6 md:top-6"
          style={interactive ? { x: farX, y: nearY } : undefined}
          aria-hidden="true"
        >
          <div
            className={cn(
              "rounded-lg border border-card-border bg-card/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-accent shadow-sm backdrop-blur-sm md:text-xs",
              float && "hero-float-c",
            )}
          >
            {siteConfig.location}
          </div>
        </motion.div>

        <motion.div
          className="pointer-events-none absolute bottom-6 left-4 md:bottom-8 md:left-6"
          style={interactive ? { x: nearX, y: farY } : undefined}
          aria-hidden="true"
        >
          <div
            className={cn(
              "rounded-lg border border-card-border bg-surface/90 px-3 py-2 shadow-sm backdrop-blur-sm",
              float && "hero-float-d",
            )}
          >
            <p className="text-[10px] font-semibold uppercase tracking-wider text-accent md:text-xs">
              LuSoft Studios
            </p>
            <p className="mt-0.5 text-xs text-muted">Founder-led</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
