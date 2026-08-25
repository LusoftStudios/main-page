"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LangToggle({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (nextLocale: string) => {
    router.replace(pathname, { locale: nextLocale });
  };

  return (
    <div
      className={cn(
        "flex items-center rounded-full border border-card-border bg-surface p-1 text-xs font-medium",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => switchLocale(loc)}
          className={cn(
            "rounded-full px-3 py-1.5 uppercase tracking-wider transition-all duration-200",
            locale === loc
              ? "bg-accent text-white shadow-[0_0_16px_var(--accent-glow)]"
              : "text-muted hover:text-foreground",
          )}
          aria-pressed={locale === loc}
        >
          {loc}
        </button>
      ))}
    </div>
  );
}
