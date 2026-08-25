"use client";

import dynamic from "next/dynamic";

export const ParticleBackground = dynamic(
  () =>
    import("@/components/animations/ParticleField").then(
      (mod) => mod.ParticleField,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
    ),
  },
);
