"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/animations/Reveal";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  label: string;
  title: string;
  items: FaqItem[];
};

export function FaqSection({ label, title, items }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="border-t border-card-border bg-surface py-24">
      <div className="mx-auto max-w-3xl px-4 md:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-wider text-accent">
            {label}
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold md:text-4xl">
            {title}
          </h2>
        </Reveal>

        <div className="mt-10 space-y-3">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <Reveal key={item.question} delay={index * 0.05}>
                <div className="overflow-hidden rounded-xl border border-card-border bg-card">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-medium">{item.question}</span>
                    <span
                      className="shrink-0 text-accent transition-transform duration-200"
                      style={{ transform: isOpen ? "rotate(45deg)" : "none" }}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="border-t border-card-border px-5 py-4 text-sm leading-relaxed text-muted">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
