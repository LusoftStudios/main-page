"use client";

import { motion, type MotionValue, useTransform } from "framer-motion";
import type { values } from "@/lib/site-config";

type ValueKey = (typeof values)[number];

type SceneProps = {
  progress: MotionValue<number>;
};

function CraftIcon({ progress }: SceneProps) {
  const l1 = useTransform(progress, [0.1, 0.5], [0, 1]);
  const l2 = useTransform(progress, [0.25, 0.65], [0, 1]);
  const l3 = useTransform(progress, [0.4, 0.8], [0, 1]);

  return (
    <svg viewBox="0 0 80 48" className="h-12 w-20" aria-hidden="true">
      <motion.rect x="8" y="12" width="64" height="6" rx="3" fill="#ddd6e8" style={{ scaleX: l1, transformOrigin: "0% 50%", transformBox: "fill-box" }} />
      <motion.rect x="8" y="24" width="48" height="6" rx="3" fill="#9a8575" style={{ scaleX: l2, transformOrigin: "0% 50%", transformBox: "fill-box" }} />
      <motion.rect x="8" y="36" width="56" height="6" rx="3" fill="#553c9a" style={{ scaleX: l3, transformOrigin: "0% 50%", transformBox: "fill-box" }} />
    </svg>
  );
}

function PartnershipIcon({ progress }: SceneProps) {
  const line = useTransform(progress, [0.2, 0.7], [0, 1]);
  const n1 = useTransform(progress, [0, 0.35], [0, 1]);
  const n2 = useTransform(progress, [0.35, 0.7], [0, 1]);

  return (
    <svg viewBox="0 0 80 48" className="h-12 w-20" aria-hidden="true">
      <motion.circle cx="20" cy="24" r="10" fill="#ddd6e8" style={{ opacity: n1 }} />
      <motion.circle cx="60" cy="24" r="10" fill="#553c9a" style={{ opacity: n2 }} />
      <motion.path
        d="M30 24h20"
        stroke="#9a8575"
        strokeWidth="2"
        strokeLinecap="round"
        style={{ pathLength: line }}
      />
    </svg>
  );
}

function InnovationIcon({ progress }: SceneProps) {
  const ring = useTransform(progress, [0.15, 0.55], [0.7, 1]);
  const core = useTransform(progress, [0.4, 0.75], [0, 1]);

  return (
    <svg viewBox="0 0 80 48" className="h-12 w-20" aria-hidden="true">
      <motion.circle
        cx="40"
        cy="24"
        r="16"
        fill="none"
        stroke="#ddd6e8"
        strokeWidth="3"
        style={{ scale: ring, transformOrigin: "50% 50%", transformBox: "fill-box" }}
      />
      <motion.circle cx="40" cy="24" r="6" fill="#553c9a" style={{ opacity: core }} />
    </svg>
  );
}

const VALUE_ICONS: Record<ValueKey, React.ComponentType<SceneProps>> = {
  craft: CraftIcon,
  partnership: PartnershipIcon,
  innovation: InnovationIcon,
};

export function ValueIcon({
  valueKey,
  progress,
}: {
  valueKey: ValueKey;
  progress: MotionValue<number>;
}) {
  const Icon = VALUE_ICONS[valueKey];
  return <Icon progress={progress} />;
}
