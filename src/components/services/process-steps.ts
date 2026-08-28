export const PROCESS_STEPS = [
  "discovery",
  "design",
  "development",
  "qa",
  "production",
] as const;

export type ProcessStepId = (typeof PROCESS_STEPS)[number];
