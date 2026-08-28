export const TIMELINE_STEPS = ["origin", "approach", "mission"] as const;

export type TimelineStepId = (typeof TIMELINE_STEPS)[number];

export const STUDIO_CHIPS = [
  "Next.js",
  "TypeScript",
  "React Native",
  "Cloud",
  "AI",
  "i18n",
] as const;
