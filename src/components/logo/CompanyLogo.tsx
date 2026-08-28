"use client";

import { cn } from "@/lib/utils";

type CompanyLogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "light";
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
  variant = "default",
}: CompanyLogoProps) {
  const { icon, text } = sizes[size];
  const isLight = variant === "light";

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="relative flex shrink-0 items-center justify-center"
        style={{ width: icon, height: icon }}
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
            stroke="#4F46E5"
            strokeWidth="1.5"
            fill={isLight ? "#171A22" : "#FFFFFF"}
          />
          <path d="M13 11h8v18h14v8H13L21 29Z" fill="#4F46E5" />
        </svg>
      </div>
      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display font-semibold tracking-tight",
              text,
              isLight ? "text-white" : "text-foreground",
            )}
          >
            LuSoft
          </span>
          <span
            className={cn(
              "text-[10px] uppercase tracking-[0.2em]",
              isLight ? "text-muted-light" : "text-muted",
            )}
          >
            Studios
          </span>
        </div>
      )}
    </div>
  );
}
