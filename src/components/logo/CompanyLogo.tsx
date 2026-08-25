"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type CompanyLogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { icon: 32, text: "text-base" },
  md: { icon: 40, text: "text-lg" },
  lg: { icon: 48, text: "text-xl" },
};

export function CompanyLogo({
  className,
  showWordmark = true,
  size = "md",
}: CompanyLogoProps) {
  const { icon, text } = sizes[size];

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <motion.div
        className="relative flex shrink-0 items-center justify-center"
        style={{ width: icon, height: icon }}
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      >
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="44"
            height="44"
            rx="10"
            stroke="url(#logoGradient)"
            strokeWidth="1.5"
            fill="rgba(26,26,29,0.8)"
          />
          <motion.path
            d="M13 11h8v18h14v8H13L21 29Z"
            fill="url(#logoGradient)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          />
          <circle cx="38" cy="10" r="2" fill="#6366f1" opacity="0.8">
            <animate
              attributeName="opacity"
              values="0.4;1;0.4"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
          <defs>
            <linearGradient
              id="logoGradient"
              x1="8"
              y1="8"
              x2="40"
              y2="40"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#fafafa" />
              <stop offset="0.5" stopColor="#a1a1aa" />
              <stop offset="1" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>
        <div
          className="pointer-events-none absolute inset-0 rounded-[10px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ boxShadow: "0 0 24px var(--accent-glow)" }}
        />
      </motion.div>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className={cn("font-display font-semibold tracking-tight", text)}>
            LuSoft
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
            Studios
          </span>
        </div>
      )}
    </div>
  );
}
