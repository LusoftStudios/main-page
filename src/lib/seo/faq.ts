const FAQ_KEYS = [
  "services",
  "technologies",
  "clients",
  "process",
  "cost",
  "remote",
] as const;

export function getFaqItems(t: (key: string) => string) {
  return FAQ_KEYS.map((key) => ({
    question: t(`items.${key}.question`),
    answer: t(`items.${key}.answer`),
  }));
}

export { FAQ_KEYS };
